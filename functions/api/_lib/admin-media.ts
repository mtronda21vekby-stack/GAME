import { hmacSha256Base64Url } from "../../_lib/crypto";
import { getAdminSecret } from "./auth";
import { gameStorage } from "./blackcrown-supabase-bridge";
import { mediaExtensions, reply, unavailable, type ContentEnv } from "./admin-content";

const bucket = "blackcrown-site-media-v1";
const limit = 50 * 1024 * 1024;
const publicName = /^bc1-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.[a-z0-9]+$/;

export function gameMedia(env: ContentEnv) {
  if (env.BC_ADMIN_MEDIA !== "game-storage") return null;
  return gameStorage(env);
}
type Store = NonNullable<ReturnType<typeof gameMedia>>;

// R2 keeps its existing independent secret. For GAME derive a separate,
// purpose-bound server signing key. Every PUT also requires the admin cookie.
export async function uploadSecret(env: ContentEnv) {
  if (env.UPLOAD_SECRET?.trim()) return env.UPLOAD_SECRET;
  if (!env.MEDIA && gameMedia(env) && getAdminSecret(env)) {
    return hmacSha256Base64Url(getAdminSecret(env), "BLACKCROWN/storage/issue-upload/v1");
  }
  return null;
}

async function call(store: Store, path: string, options: RequestInit = {}) {
  // The site's 2026-07-02 Workers runtime rejects redirect: "error" before I/O.
  // Never follow a redirect with server credentials, including the apikey header.
  const response = await fetch(store.url + path, {
    ...options, redirect: "manual",
    headers: { ...options.headers, ...store.headers },
  });
  if (response.status >= 300 && response.status < 400) {
    await response.body?.cancel();
    throw Error("Storage redirect refused");
  }
  return response;
}

export async function bucketReady(store: Store) {
  const res = await call(store, "/bucket/" + bucket);
  if (!res.ok) return false;
  const item = await res.json<{ id: string; public: boolean }>();
  return item.id === bucket && item.public === false;
}

// Protected setup only. No public route, read or health check creates a bucket.
export async function prepareMedia(env: ContentEnv) {
  if (env.MEDIA || env.BC_ADMIN_MEDIA !== "game-storage") return;
  const store = gameMedia(env);
  if (!store) throw Error("Storage configuration unavailable");
  const response = await call(store, "/bucket");
  if (!response.ok) throw Error("Storage unavailable");
  const items = await response.json<{ id: string; public: boolean }[]>();
  if (!Array.isArray(items)) throw Error("Invalid storage response");
  const current = items.find(item => item.id === bucket);
  if (current) {
    if (current.public !== false) throw Error("Expected private storage");
    return;
  }
  const created = await call(store, "/bucket", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: bucket, name: bucket, public: false, file_size_limit: limit,
      allowed_mime_types: [...mediaExtensions.keys()],
    }),
  });
  // Concurrent first logins can both observe an empty list.
  if (!created.ok && created.status !== 409 && created.status !== 400) throw Error("Storage unavailable");
  if (!(await bucketReady(store))) throw Error("Storage not confirmed");
}

export async function storeMedia(store: Store, request: Request, key: string, ct: string) {
  if (!publicName.test(key) || !key.endsWith("." + mediaExtensions.get(ct)))
    return reply({ error: "Invalid media" }, 400);
  const length = Number(request.headers.get("Content-Length"));
  if (length > limit) return reply({ error: "File too large" }, 413);
  if (request.headers.get("Content-Length") === "0") return reply({ error: "Empty" }, 400);
  const res = await call(store, "/object/" + bucket + "/" + key, {
    method: "POST", headers: { "Content-Type": ct, "x-upsert": "false" }, body: request.body,
  });
  if (res.status === 413) return reply({ error: "File too large" }, 413);
  if (!res.ok) return unavailable();
  const uploaded = await res.json<{ Key?: string }>();
  if (uploaded.Key !== bucket + "/" + key) return unavailable();
  return reply({ ok: true, key, publicUrl: "/media/" + key });
}

export async function readMedia(env: ContentEnv, key: string, request: Request) {
  if (!publicName.test(key)) return null;
  const store = gameMedia(env);
  if (!store) return null;
  const range = request.headers.get("Range");
  const headers = range && /^bytes=\d*-\d*$/.test(range) ? { Range: range } : undefined;
  const response = await call(store, "/object/authenticated/" + bucket + "/" + key, {
    method: request.method, headers,
  });
  if ([400, 404].includes(response.status)) return new Response(null, { status: 404 });
  if (response.status === 416) return new Response(null, { status: 416 });
  if (![200, 206].includes(response.status)) return unavailable();
  const ct = response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (!ct || !mediaExtensions.has(ct) || !key.endsWith("." + mediaExtensions.get(ct))) return unavailable();
  const out = new Headers({
    "Cache-Control": "public, max-age=31536000, immutable",
    "Content-Type": ct, "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
  });
  for (const name of ["content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    const value = response.headers.get(name);
    if (value !== null) out.set(name, value);
  }
  return new Response(request.method === "HEAD" ? null : response.body, { status: response.status, headers: out });
}
