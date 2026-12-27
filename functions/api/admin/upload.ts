import { gameMedia, uploadSecret, storeMedia } from "../_lib/admin-media";
import { hmacSha256Base64Url, timingSafeEqual } from "../../_lib/crypto";
import { denyAccess, mediaExtensions, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";

export const onRequest: PagesFunction<ContentEnv> = async ({ request, env }) => {
  if (request.method !== "PUT") return reply({ error: "Method Not Allowed" }, 405);
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const store = !env.MEDIA && gameMedia(env);
  const secret = await uploadSecret(env);
  if ((!env.MEDIA && !store) || !secret) return unavailable();

  const params = new URL(request.url).searchParams;
  const key = params.get("key");
  const exp = params.get("exp");
  const ct = params.get("ct");
  const sig = params.get("sig");
  if (!key || !exp || !ct || !sig || !request.body || !/^[\w-]+\.[a-z0-9]+$/.test(key)) {
    return reply({ error: "Invalid upload" }, 400);
  }
  if (!Number.isSafeInteger(Number(exp)) || Date.now() >= Number(exp)) return reply({ error: "Expired" }, 400);
  if (!mediaExtensions.has(ct) || mime(request) !== ct) return reply({ error: "Unsupported media" }, 415);
  const expected = await hmacSha256Base64Url(secret, `${key}:${exp}:${ct}`);
  if (!timingSafeEqual(expected, sig)) return reply({ error: "Unauthorized" }, 401);

  try {
    if (store) return await storeMedia(store, request, key, ct);
    if (!env.MEDIA) return unavailable();
    const stored = await env.MEDIA.put(key, request.body, { httpMetadata: { contentType: ct } });
    if (!stored) return unavailable();
    return reply({ ok: true, key, publicUrl: `/media/${key}` });
  } catch {
    return unavailable();
  }
};
