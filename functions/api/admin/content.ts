import { denyAccess, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";
import { contentDb, contentTable, type AdminStorageEnv } from "../_lib/admin-storage";

type BlockRow = { id: string; kind: string; title?: string | null; data?: unknown };
type Publication = BlockRow & { expectedUpdatedAt?: number | null };
type StoredBlock = Omit<BlockRow, "data"> & { data: string | null; updatedAt: number };

function isBlock(value: unknown): value is Publication {
  if (!value || typeof value !== "object") return false;
  const { id, kind, title, expectedUpdatedAt: version } = value as Partial<Publication>;
  return typeof id === "string" && !!id.trim() && typeof kind === "string" && !!kind.trim()
    && (title == null || typeof title === "string")
    && (version == null || (Number.isSafeInteger(version) && version >= 0 && version < Number.MAX_SAFE_INTEGER));
}

export const onRequest: PagesFunction<ContentEnv & AdminStorageEnv> = async ({ request, env }) => {
  if (request.method !== "GET" && request.method !== "POST") return reply({ error: "Method Not Allowed" }, 405);
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const db = contentDb(env);
  if (!db) return unavailable();
  const table = contentTable(env);

  if (request.method === "GET") {
    try {
      const result = await db.prepare(
        `SELECT id, kind, title, data, updated_at AS updatedAt FROM ${table} ORDER BY updated_at DESC`
      ).all<StoredBlock>();
      if (!result.success || !Array.isArray(result.results)) return unavailable();
      const blocks = result.results.map((row) => ({ ...row, data: row.data ? JSON.parse(row.data) : null }));
      return reply({ blocks });
    } catch {
      return unavailable();
    }
  }

  if (mime(request) !== "application/json") return reply({ error: "Expected JSON" }, 415);
  const body = await request.json<{ blocks?: unknown }>().catch(() => null);
  const blocks = body?.blocks;
  if (!Array.isArray(blocks) || !blocks.length || !blocks.every(isBlock)
      || new Set(blocks.map((block) => block.id)).size !== blocks.length) {
    return reply({ error: "Invalid blocks" }, 400);
  }

  try {
    // The editor publishes a single revision. Check it inside the write, without
    // a read/write gap or a batch that could partially succeed on a conflict.
    const now = Date.now();
    const guarded = blocks.find((block) => block.expectedUpdatedAt !== undefined);
    if (guarded?.expectedUpdatedAt !== undefined) {
      if (blocks.length !== 1) return reply({ error: "Expected one versioned block" }, 400);
      const { id, kind, title, data } = guarded;
      const version = guarded.expectedUpdatedAt;
      const serialized = JSON.stringify(data === undefined ? {} : data);
      const updatedAt = version === null ? now : Math.max(now, version + 1);
      const statement = version === null
        ? db.prepare(
          `INSERT INTO ${table} (id, kind, title, data, status, updated_at) VALUES (?1, ?2, ?3, ?4, 'published', ?5) ` +
          "ON CONFLICT(id) DO NOTHING"
        ).bind(id, kind, title ?? null, serialized, updatedAt)
        : db.prepare(
          `UPDATE ${table} SET kind=?2, title=?3, data=?4, status='published', updated_at=?5 ` +
          "WHERE id=?1 AND updated_at=?6"
        ).bind(id, kind, title ?? null, serialized, updatedAt, version);
      const result = await statement.run();
      if (!result.success) return unavailable();
      if (result.meta.changes === 0) return reply({ error: "Block changed" }, 409);
      if (result.meta.changes !== 1) return unavailable();
      return reply({ ok: true, updatedAt });
    }
    // Preserve the original bulk API. Even legacy updates in the same
    // millisecond must invalidate the version held by an open editor.
    const statement = db.prepare(
      `INSERT INTO ${table} (id, kind, title, data, status, updated_at) VALUES (?1, ?2, ?3, ?4, 'published', ?5) ` +
        `ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, title=excluded.title, data=excluded.data, status='published', updated_at=MAX(${table}.updated_at+1, excluded.updated_at)`
    );
    const batch = blocks.map((b) => statement.bind(b.id, b.kind, b.title ?? null, JSON.stringify(b.data === undefined ? {} : b.data), now));
    const results = await db.batch(batch);
    if (results.length !== blocks.length || results.some((result) => !result.success)) return unavailable();
    return reply({ ok: true });
  } catch {
    return unavailable();
  }
};
