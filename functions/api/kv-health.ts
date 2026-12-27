import { denyAccess, mime, reply, unavailable } from "./_lib/admin-content";
import type { Env } from "./_lib/auth";

export const onRequest: PagesFunction<Env & { BC_METRICS_KV?: KVNamespace }> = async ({ env, request }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  if (request.method !== "POST") return reply({ ok: false }, 405);
  if (mime(request) !== "application/json") return reply({ ok: false }, 415);
  const kv = env.BC_METRICS_KV;
  if (!kv) return unavailable();
  const key = "__kv_health__:" + crypto.randomUUID();
  const value = String(Date.now());
  try {
    await kv.put(key, value, { expirationTtl: 60 });
    const got = await kv.get(key);
    return got === value ? reply({ ok: true }) : unavailable();
  } catch {
    return unavailable();
  }
};
