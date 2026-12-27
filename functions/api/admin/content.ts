import { denyAccess, mime, reply, unavailable, type ContentEnv } from "../_lib/admin-content";

type BlockRow = { id: string; kind: string; title?: string | null; data?: unknown };
type StoredBlock = Omit<BlockRow, "data"> & { data: string | null; updatedAt: number };

function isBlock(value: unknown): value is BlockRow {
  if (!value || typeof value !== "object") return false;
  const { id, kind, title } = value as Partial<BlockRow>;
  return typeof id === "string" && !!id.trim() && typeof kind === "string" && !!kind.trim()
    && (title == null || typeof title === "string");
}

export const onRequest: PagesFunction<ContentEnv> = async ({ request, env }) => {
  if (request.method !== "GET" && request.method !== "POST") return reply({ error: "Method Not Allowed" }, 405);
  const denied = await denyAccess(request, env);
  if (denied) return denied;
  const db = env.DB;
  if (!db) return unavailable();

  if (request.method === "GET") {
    try {
      const result = await db.prepare(
        "SELECT id, kind, title, data, updated_at AS updatedAt FROM blocks ORDER BY updated_at DESC"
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
    // Publish only the supplied rows. Omitted blocks are never deleted.
    const now = Date.now();
    const statement = db.prepare(
      "INSERT INTO blocks (id, kind, title, data, status, updated_at) VALUES (?1, ?2, ?3, ?4, 'published', ?5) " +
        "ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, title=excluded.title, data=excluded.data, status='published', updated_at=excluded.updated_at"
    );
    const batch = blocks.map((b) => statement.bind(b.id, b.kind, b.title ?? null, JSON.stringify(b.data === undefined ? {} : b.data), now));
    const results = await db.batch(batch);
    if (results.length !== blocks.length || results.some((result) => !result.success)) return unavailable();
    return reply({ ok: true });
  } catch {
    return unavailable();
  }
};
