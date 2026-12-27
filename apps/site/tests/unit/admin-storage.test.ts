import { afterEach, describe, expect, it, vi } from "vitest";
import { contentDb, contentTable, copiesDb, prepareStorage } from "../../../../functions/api/_lib/admin-storage";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequest as content } from "../../../../functions/api/admin/content";
import { onRequest as feed } from "../../../../functions/api/content";
import { onRequestGet as snapshots, onRequestPost as save } from "../../../../functions/api/admin/snapshots";

const origin = "https://blackcrown.test";
const block = { id: "home", kind: "cards", title: "Музей", data: { items: [1] } };
const copy = { kind: "content_snapshot_v1", at: 1, blocks: [block] };

async function fixture(db: unknown) {
  const env = {
    BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: db,
    BC_ADMIN_PASSWORD: crypto.randomUUID(), BC_ADMIN_SECRET: crypto.randomUUID(),
  };
  const response = await login({
    env,
    request: new Request(origin + "/api/admin/login", {
      method: "POST", body: JSON.stringify({ password: env.BC_ADMIN_PASSWORD }),
    }),
  });
  expect(response.status).toBe(200);
  const cookie = response.headers.get("set-cookie")!.split(";")[0];
  function call(handler: typeof content, body?: unknown, query = "", headers = {}) {
    const request = new Request(origin + "/api/" + query, {
      method: body === undefined ? "GET" : "POST",
      headers: { origin, cookie: handler === feed ? "" : cookie, "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
    return handler({ request, env });
  }
  return { env, call };
}

afterEach(() => vi.restoreAllMocks());

describe("binding selection", () => {
  it("uses the shared D1 database only with explicit opt-in and never replaces native storage", async () => {
    const game = { prepare: vi.fn(), batch: vi.fn() };
    for (const env of [{}, { LEADERBOARD_DB: game }, { BC_ADMIN_STORAGE: "d1" },
      { LEADERBOARD_DB: game, BC_ADMIN_STORAGE: "off" }]) {
      expect(contentDb(env)).toBeUndefined();
      expect(copiesDb(env)).toBeUndefined();
      await prepareStorage(env);
    }
    const env = { BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: game };
    expect(contentDb(env)).toBe(game);
    expect(copiesDb(env)).toBe(game);
    expect(contentTable(env)).toBe("bc_content_blocks");
    const native = { ...env, DB: { prepare: vi.fn() }, KV: { get: vi.fn() } };
    expect(contentDb(native)).toBe(native.DB);
    expect(contentTable(native)).toBe("blocks");
    expect(copiesDb(native)).toBeUndefined();
    await prepareStorage(native);
    expect(native.DB.prepare).not.toHaveBeenCalled();
    expect(game.prepare).not.toHaveBeenCalled();
    expect(game.batch).not.toHaveBeenCalled();
  });

  it("keeps unauthorised requests away from D1 and does not run setup on reads", async () => {
    const prepare = vi.fn(() => { throw Error("missing table"); });
    const { call } = await fixture({ prepare });
    for (const handler of [content, snapshots]) {
      expect((await call(handler, undefined, "", { cookie: "" })).status).toBe(401);
    }
    expect((await call(save, copy, "", { origin: "https://other.test" })).status).toBe(403);
    expect(prepare).not.toHaveBeenCalled();
    for (const handler of [content, snapshots, feed]) {
      const response = await call(handler);
      expect(response.status).toBe(503);
      expect(response.headers.get("cache-control")).toContain("no-store");
    }
    expect(prepare).toHaveBeenCalledTimes(3);
    for (const [sql] of prepare.mock.calls) expect(sql).toMatch(/^SELECT /);
  });

  it("does not claim success when a D1 batch fails", async () => {
    const db = {
      prepare: () => ({ bind: () => ({}) }),
      batch: () => [{ success: false }, { success: true, meta: { changes: 1 } }],
    };
    const { call, env } = await fixture(db);
    await expect(prepareStorage(env)).rejects.toThrow();
    expect((await call(save, copy)).status).toBe(503);
  });
});

// Node 20 CI runs the contract tests above. On newer runtimes also execute
// the actual statements with SQLite rather than matching queries by text.
const sqlite = process.getBuiltinModule?.("node:sqlite");

function sqliteFixture() {
  const sql = new sqlite.DatabaseSync(":memory:");
  function prepare(query: string, values: unknown[] = []) {
    const stmt = sql.prepare(query);
    return {
      bind: (...args: unknown[]) => prepare(query, args),
      all: () => ({ success: true, results: stmt.all(...values) }),
      first: () => stmt.get(...values) ?? null,
      run: () => ({ success: true, meta: stmt.run(...values) }),
    };
  }
  function batch(entries: ReturnType<typeof prepare>[]) {
    sql.exec("BEGIN");
    try {
      const results = entries.map(e => e.run());
      sql.exec("COMMIT");
      return results;
    } catch (error) {
      sql.exec("ROLLBACK");
      throw error;
    }
  }
  return { sql, db: { prepare, batch } };
}

describe.skipIf(!sqlite)("D1-compatible SQLite statements", () => {
  it("initializes twice without modifying game rows or studio overrides and keeps publication atomic", async () => {
    const { sql, db } = sqliteFixture();
    try {
      const { env, call } = await fixture(db);
      sql.exec("CREATE TABLE leaderboard (score INTEGER); INSERT INTO leaderboard VALUES (10)");
      await prepareStorage(env);
      sql.exec(`INSERT INTO bc_studio_projects (id,title,summary,kind,year,url,published,revision,changed)
        VALUES ('forma','Forma','existing','site',2026,'/',0,4,1)`);
      const publish = (version: number | null) =>
        call(content, { blocks: [{ ...block, expectedUpdatedAt: version }] });
      const { updatedAt } = await (await publish(null)).json();
      expect(updatedAt).toBeGreaterThan(0);
      await prepareStorage(env);
      expect(sql.prepare("SELECT score FROM leaderboard").get()).toMatchObject({ score: 10 });
      expect(sql.prepare("SELECT published,revision FROM bc_studio_projects").all())
        .toEqual([{ published: 0, revision: 4 }]);
      expect((await publish(null)).status).toBe(409);
      expect((await publish(updatedAt)).status).toBe(200);
      expect((await publish(updatedAt)).status).toBe(409);
      const changed = { ...block, title: "Сайт" };
      expect((await call(content, { blocks: [changed, { ...block, id: "draft" }] })).status).toBe(200);
      sql.exec("UPDATE bc_content_blocks SET status='draft' WHERE id='draft'");
      expect((await (await call(content)).json()).blocks).toHaveLength(2);
      expect((await (await call(feed)).json()).blocks).toEqual([{ ...changed, updatedAt: expect.any(Number) }]);
    } finally {
      sql.close();
    }
  });

  it("lists at most 200 copies and excludes expired copies until the next write cleans them up", async () => {
    const { sql, db } = sqliteFixture();
    try {
      const { env, call } = await fixture(db);
      await prepareStorage(env);
      const { id } = await (await call(save, copy)).json();
      expect(id).toBeTruthy();
      const detail = () => call(snapshots, undefined, "?id=" + id);
      expect(await (await detail()).json()).toEqual({ ok: true, id, payload: copy });
      const lifetime = sql.prepare("SELECT expires_at-created_at AS ms FROM bc_content_snapshots").get();
      expect(lifetime.ms).toBe(30 * 24 * 60 * 60 * 1000);
      sql.exec("UPDATE bc_content_snapshots SET expires_at=1");
      expect((await detail()).status).toBe(404);
      expect(await (await call(snapshots)).json()).toEqual({ ok: true, ids: [] });
      expect(sql.prepare("SELECT id FROM bc_content_snapshots").get()).toEqual({ id });
      const saved = await (await call(save, copy)).json();
      expect(sql.prepare("SELECT id FROM bc_content_snapshots").all()).toEqual([{ id: saved.id }]);
      const insert = sql.prepare("INSERT INTO bc_content_snapshots VALUES (?,?,?,?)");
      for (let i = 0; i < 203; i++) insert.run(String(i), "{}", i, Date.now() + 60000);
      const { ids } = await (await call(snapshots)).json();
      expect(ids).toHaveLength(200);
      expect(ids.slice(0, 3)).toEqual([saved.id, "202", "201"]);
    } finally {
      sql.close();
    }
  });
});
