import { type Env, getMetricsKV } from "../_lib/auth";
import { denyAccess, reply, unavailable } from "../_lib/admin-content";
import { readTelemetry, telemetryDb } from "../_lib/admin-telemetry";

async function countKeys(kv: KVNamespace, prefix: string): Promise<number> {
  // Cloudflare KV list is paginated; we’ll iterate safely
  let cursor: string | undefined = undefined;
  let total = 0;

  for (let i = 0; i < 25; i++) {
    const res = await kv.list({ prefix, cursor, limit: 1000 });
    total += res.keys?.length || 0;
    cursor = res.cursor;
    if (!cursor) break;
  }
  return total;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const kv = getMetricsKV(env);
  const db = telemetryDb(env);
  const dayUtc = new Date().toISOString().slice(0, 10);
  try {
    if (db) return reply({ ok: true, kv: false, provider: "D1", dayUtc, ...await readTelemetry(db, false) });
    if (!kv) return reply({ ok: true, kv: false, online: null, uniqueUtcDay: null });
    const [online, uniqueUtcDay] = await Promise.all([countKeys(kv, "o:"), countKeys(kv, `u:${dayUtc}:`)]);
    return reply({ ok: true, kv: true, online, uniqueUtcDay, dayUtc });
  } catch {
    return unavailable();
  }
};
