import { getMetricsKV } from "./auth";
import { database, init, type StudioEnv } from "./studio";

export type AdminStorageEnv = StudioEnv & { BC_ADMIN_STORAGE?: string };

function fallback(env: AdminStorageEnv) {
  return env.BC_ADMIN_STORAGE === "d1" ? env.LEADERBOARD_DB : undefined;
}

// Select by binding, never by the outcome of a read. A transient outage
// must not silently switch an editor to an empty set of records.
export function contentDb(env: AdminStorageEnv): D1Database | undefined {
  return env.DB ?? fallback(env);
}

// Only these two identifiers can reach SQL. Neither comes from a request.
export function contentTable(env: AdminStorageEnv) {
  return env.DB ? "blocks" : "bc_content_blocks";
}

export function copiesDb(env: AdminStorageEnv): D1Database | undefined {
  return getMetricsKV(env) ? undefined : fallback(env);
}

// Called only from an authenticated setup POST. Never seed demo content,
// modify an existing row or run DDL during a public or admin read.
export async function prepareStorage(env: AdminStorageEnv): Promise<void> {
  const db = fallback(env);
  if (!db) return;
  const tables: string[] = [];
  if (!env.DB) {
    tables.push(`CREATE TABLE IF NOT EXISTS bc_content_blocks (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT, data TEXT,
      status TEXT NOT NULL DEFAULT 'published', updated_at INTEGER NOT NULL
    )`);
  }
  const snapshots = copiesDb(env);
  if (snapshots) {
    tables.push(`CREATE TABLE IF NOT EXISTS bc_content_snapshots (
      id TEXT PRIMARY KEY, payload TEXT NOT NULL,
      created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL
    )`);
  }
  if (tables.length) {
    const results = await db.batch(tables.map(sql => db.prepare(sql)));
    if (results.length !== tables.length || results.some(r => !r.success)) throw Error("Storage setup failed");
  }
  if (snapshots) {
    const results = await snapshots.batch([
      snapshots.prepare("CREATE INDEX IF NOT EXISTS bc_content_snapshots_expiry ON bc_content_snapshots(expires_at)"),
      snapshots.prepare("CREATE INDEX IF NOT EXISTS bc_content_snapshots_recent ON bc_content_snapshots(created_at DESC, id DESC)"),
    ]);
    if (results.length !== 2 || results.some(r => !r.success)) throw Error("Snapshot indexes unavailable");
  }
  if (database(env) === db) await init(db);
}
