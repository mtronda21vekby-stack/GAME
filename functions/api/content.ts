import { json, methodNotAllowed } from "../_lib/http";
import { unavailable } from "./_lib/admin-content";
import { contentDb, contentTable, type AdminStorageEnv } from "./_lib/admin-storage";

type BlockRow = { id: string; kind: string; title: string | null; data: string | null; updatedAt: number };

export const onRequest: PagesFunction<AdminStorageEnv> = async ({ request, env }) => {
  if (request.method !== "GET") return methodNotAllowed();
  const db = contentDb(env);
  if (!db) return unavailable();
  try {
    const q = await db.prepare(
      `SELECT id, kind, title, data, updated_at AS updatedAt FROM ${contentTable(env)} WHERE status='published' ORDER BY updated_at DESC`
    ).all<BlockRow>();
    if (!q.success || !Array.isArray(q.results)) return unavailable();
    const blocks = q.results.map(row => ({ ...row, data: row.data ? JSON.parse(row.data) : null }));
    return json({ blocks }, { headers: { "cache-control": "public, max-age=15, s-maxage=60" } });
  } catch {
    return unavailable();
  }
};
