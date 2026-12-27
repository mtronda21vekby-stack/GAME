import { getMetricsKV } from "../_lib/auth";
import { denyAccess, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";
import { copiesDb, type AdminStorageEnv } from "../_lib/admin-storage";

const prefix = "s:";
const retention = 30 * 24 * 60 * 60;

// Keep the server's write contract in sync with the editor's recovery path.
// Previous copies remain readable even when their payload uses an old format.
function restorable(blocks: unknown) {
  return Array.isArray(blocks) && blocks.every(block =>
    block && typeof block.id === "string" && block.id.trim() &&
    typeof block.kind === "string" && block.kind.trim() &&
    (block.title == null || typeof block.title === "string") && "data" in block
  ) && new Set(blocks.map(block => block.id)).size === blocks.length;
}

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

export const onRequestGet: PagesFunction<ContentEnv & AdminStorageEnv> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const kv = getMetricsKV(env);
  const db = copiesDb(env);
  if (!kv && !db) return reply({ ok: false, reason: "kv_off" }, 503);

  const id = new URL(request.url).searchParams.get("id")?.trim();
  try {
    if (!id) {
      if (kv) return reply({ ok: true, ids: await listIds(kv) });
      const result = await db!.prepare(
        "SELECT id FROM bc_content_snapshots WHERE expires_at > ?1 ORDER BY created_at DESC, id DESC LIMIT 200"
      ).bind(Date.now()).all<{ id: string }>();
      if (!result.success || !Array.isArray(result.results)) return unavailable();
      return reply({ ok: true, ids: result.results.map(row => row.id) });
    }
    const raw = kv ? await kv.get(prefix + id) : (await db!.prepare(
      "SELECT payload FROM bc_content_snapshots WHERE id = ?1 AND expires_at > ?2"
    ).bind(id, Date.now()).first<{ payload: string }>())?.payload;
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

export const onRequestPost: PagesFunction<ContentEnv & AdminStorageEnv> = async ({ request, env }) => {
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const kv = getMetricsKV(env);
  const db = copiesDb(env);
  if (!kv && !db) return reply({ ok: false, reason: "kv_off" }, 503);
  if (mime(request) !== "application/json") return reply({ error: "Expected JSON" }, 415);

  // Leave space for the id, timestamps and row header under D1's 2 MB limit.
  const limit = kv ? 25 * 1024 * 1024 : 2_000_000 - 256;
  if (Number(request.headers.get("Content-Length")) > limit) return reply({ error: "Snapshot too large" }, 413);
  const payload = await request.json<{ kind?: string; at?: number; blocks?: unknown }>().catch(() => null);
  if (payload?.kind !== "content_snapshot_v1" || !Number.isFinite(payload.at) || !restorable(payload.blocks)) {
    return reply({ error: "Invalid snapshot" }, 400);
  }

  const now = Date.now();
  const id = now.toString(16) + "_" + crypto.randomUUID();
  try {
    const serialized = JSON.stringify(payload);
    if (new TextEncoder().encode(serialized).length > limit) return reply({ error: "Snapshot too large" }, 413);
    if (kv) {
      await kv.put(prefix + id, serialized, { expirationTtl: retention });
    } else if (db) {
      // Expired copies are immediately invisible to reads. Reclaim their
      // storage on the next write, atomically with the new snapshot.
      const results = await db.batch([
        db.prepare("DELETE FROM bc_content_snapshots WHERE expires_at <= ?1").bind(now),
        db.prepare(
          "INSERT INTO bc_content_snapshots (id, payload, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)"
        ).bind(id, serialized, now, now + retention * 1000),
      ]);
      if (results.length !== 2 || results.some(r => !r.success) || results[1].meta.changes !== 1) {
        return unavailable();
      }
    }
    return reply({ ok: true, id });
  } catch {
    return unavailable();
  }
};
