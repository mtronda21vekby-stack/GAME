import { getMetricsKV } from "../_lib/auth";
import { denyAccess, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";

const prefix = "s:";
const retention = 30 * 24 * 60 * 60;

async function listIds(kv: KVNamespace): Promise<string[]> {
  const ids: string[] = [];
  let cursor: string | undefined = undefined;

  for (let i = 0; i < 25; i++) {
    const res = await kv.list({ prefix, cursor, limit: 1000 });
    for (const k of res.keys || []) {
      const name = k.name;
      if (name.startsWith(prefix)) ids.push(name.slice(prefix.length));
    }
    if (res.list_complete || !res.cursor) break;
    cursor = res.cursor;
  }

  // newest first if ids are time-based
  ids.sort().reverse();
  return ids.slice(0, 200);
}

export const onRequestGet: PagesFunction<ContentEnv> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const kv = getMetricsKV(env);
  if (!kv) return reply({ ok: false, reason: "kv_off" }, 503);

  const id = new URL(request.url).searchParams.get("id")?.trim();
  try {
    if (!id) return reply({ ok: true, ids: await listIds(kv) });
    const raw = await kv.get(prefix + id);
    if (raw === null || raw === undefined) return reply({ ok: false, id }, 404);
    // Keep the read contract for copies stored before this release.
    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      payload = raw;
    }
    return reply({ ok: true, id, payload });
  } catch {
    return unavailable();
  }
};

export const onRequestPost: PagesFunction<ContentEnv> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const kv = getMetricsKV(env);
  if (!kv) return reply({ ok: false, reason: "kv_off" }, 503);
  if (mime(request) !== "application/json") return reply({ error: "Expected JSON" }, 415);

  const payload = await request.json<{ kind?: string; at?: number; blocks?: unknown }>().catch(() => null);
  if (payload?.kind !== "content_snapshot_v1" || !Number.isFinite(payload.at) || !Array.isArray(payload.blocks)) {
    return reply({ error: "Invalid snapshot" }, 400);
  }

  const id = Date.now().toString(16) + "_" + crypto.randomUUID();
  try {
    await kv.put(prefix + id, JSON.stringify(payload), { expirationTtl: retention });
    return reply({ ok: true, id });
  } catch {
    return unavailable();
  }
};
