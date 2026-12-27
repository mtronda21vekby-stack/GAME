import { gameMedia, uploadSecret } from "../_lib/admin-media";
import { hmacSha256Base64Url, safeFileName } from "../../_lib/crypto";
import { denyAccess, mediaExtensions, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";

export const onRequest: PagesFunction<ContentEnv> = async ({ request, env }) => {
  if (request.method !== "POST") return reply({ error: "Method Not Allowed" }, 405);
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const store = !env.MEDIA && gameMedia(env);
  const secret = await uploadSecret(env);
  if ((!env.MEDIA && !store) || !secret) return unavailable();
  if (mime(request) !== "application/json") return reply({ error: "Expected JSON" }, 415);

  const body = await request.json<{ filename?: unknown; contentType?: unknown }>().catch(() => null);
  if (typeof body?.filename !== "string" || !body.filename.trim()) return reply({ error: "Filename required" }, 400);
  const ct = typeof body.contentType === "string" ? body.contentType.trim().toLowerCase() : "";
  const extension = mediaExtensions.get(ct);
  if (!extension) return reply({ error: "Unsupported media" }, 415);

  // The Pages catch-all media handler converts its path parameter directly
  // to String. Use one unambiguous path segment for both Pages and R2.
  const name = safeFileName(body.filename.replace(/\.[^.]*$/, "")).replace(/\./g, "_") || "media";
  const key = store ? `bc1-${crypto.randomUUID()}.${extension}` : `${crypto.randomUUID()}-${name}.${extension}`;
  const exp = String(Date.now() + 10 * 60 * 1000);
  const sig = await hmacSha256Base64Url(secret, `${key}:${exp}:${ct}`);
  const query = new URLSearchParams({ key, exp, ct, sig });
  return reply({ uploadUrl: `/api/admin/upload?${query}`, publicUrl: `/media/${key}` });
};
