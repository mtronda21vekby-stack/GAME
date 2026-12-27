import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost as ping } from "../../../../functions/api/metrics/ping";
import { onRequestPost as event } from "../../../../functions/api/metrics/event";
import { onRequestPost as unique } from "../../../../functions/api/metrics/unique";
import { onRequestPost as heartbeat } from "../../../../functions/api/metrics/heartbeat";
import { onRequestGet as totals } from "../../../../functions/api/admin/metrics";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import {
  checkTelemetry, prepareTelemetry, probeTelemetry, readTelemetry, recordAdminEvent, telemetryDb,
} from "../../../../functions/api/_lib/admin-telemetry";

const origin = "https://blackcrown.test";
const visitor = "v_" + "a".repeat(32);
const input = { area: "site", clientId: visitor, ttl: 90 };
const hit = { app: "site", name: "site_window_error", n: 2 };
const start = Date.parse("2026-12-27T12:30:00Z");

function post(handler: typeof ping, env: unknown, data: unknown, headers = {}) {
  const request = new Request(origin + "/api/metrics/" + (handler === event ? "event" : "ping"), {
    method: "POST",
    headers: { origin, "content-type": "application/json", "cf-connecting-ip": "192.0.2.8", ...headers },
    body: JSON.stringify(data),
  });
  return handler({ request, env });
}

afterEach(() => vi.restoreAllMocks());

describe("telemetry contract", () => {
  it("requires explicit D1 opt-in, respects KV priority and never downgrades on KV failure", async () => {
    const db = { prepare: vi.fn() };
    expect(telemetryDb({ LEADERBOARD_DB: db })).toBeNull();
    expect(telemetryDb({ BC_ADMIN_STORAGE: "d1", DB: db })).toBeNull();
    const env = { BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: db };
    expect(telemetryDb(env)).toBe(db);
    const KV = { put: vi.fn(), get: () => null };
    expect(telemetryDb({ ...env, KV })).toBeNull();
    expect(await (await post(ping, { ...env, KV }, input)).json()).toMatchObject({ ok: true, kv: true });
    expect(KV.put).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(KV.put.mock.calls)).not.toContain(visitor);
    KV.put.mockRejectedValue(Error("private database name"));
    const failure = await post(ping, { ...env, KV }, input);
    expect(failure.status).toBe(503);
    expect(await failure.text()).not.toContain("private");
    expect(db.prepare).not.toHaveBeenCalled();
  });

  it("validates public writes and rejects forged admin events before touching storage", async () => {
    const db = { prepare: vi.fn() };
    const env = { BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: db };
    expect((await post(ping, env, input, { origin: "https://other.test" })).status).toBe(403);
    expect((await post(ping, env, input, { "sec-fetch-site": "cross-site" })).status).toBe(403);
    expect((await post(ping, env, input, { "content-type": "text/plain" })).status).toBe(415);
    for (const data of [{ area: "site" }, { ...input, area: "other" }, { ...input, ttl: 600 },
      { ...input, clientId: "192.0.2.8" }, { ...input, clientId: "a".repeat(5000) }]) {
      expect((await post(ping, env, data)).status).toBe(400);
    }
    for (const data of [{ ...hit, n: 9999 }, { ...hit, n: 0.5 }, { ...hit, name: "admin_tool_click" },
      { ...hit, name: "__proto__" }, { ...hit, name: "arbitrary" }]) {
      expect((await post(event, env, data)).status).toBe(400);
    }
    await expect(recordAdminEvent(db, "site", "admin_test")).rejects.toThrow();
    expect(db.prepare).not.toHaveBeenCalled();
  });

  it("does not retry ambiguous writes, create tables on read, leak errors or allow anonymous totals", async () => {
    const prepare = vi.fn((sql: string) => ({ sql, bind: () => ({ sql }) }));
    const batch = vi.fn(async () => { throw Error("database timed out"); });
    const env = {
      BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: { prepare, batch },
      BC_ADMIN_PASSWORD: crypto.randomUUID(), BC_ADMIN_SECRET: crypto.randomUUID(),
    };
    expect((await totals({ env, request: new Request(origin) })).status).toBe(401);
    expect(prepare).not.toHaveBeenCalled();
    const res = await post(event, env, hit);
    expect(res.status).toBe(503);
    expect(await res.text()).not.toContain("database");
    expect(batch).toHaveBeenCalledTimes(1);
    expect(await checkTelemetry(env.LEADERBOARD_DB)).toBe(false);
    expect(await probeTelemetry(env.LEADERBOARD_DB)).toBe(false);
    expect(prepare.mock.calls.some(([sql]) => sql.includes("CREATE TABLE"))).toBe(false);
  });
});

// CI runs Node 20. When SQLite is available locally also exercise the same
// statements in a transactional, in-memory database without a Cloudflare account.
const sqlite = process.getBuiltinModule?.("node:sqlite");
function database() {
  const sql = new sqlite.DatabaseSync(":memory:");
  function prepare(query: string, args: unknown[] = []) {
    return { query, args, bind: (...values: unknown[]) => prepare(query, values) };
  }
  const batch = vi.fn((statements: ReturnType<typeof prepare>[]) => {
    sql.exec("BEGIN");
    try {
      const rows = statements.map(({ query, args }) => {
        const stmt = sql.prepare(query);
        if (query.startsWith("SELECT")) return { success: true, results: stmt.all(...args) };
        return { success: true, results: [], meta: stmt.run(...args) };
      });
      sql.exec("COMMIT");
      return rows;
    } catch (error) {
      sql.exec("ROLLBACK");
      throw error;
    }
  });
  const db = { prepare, batch };
  return { db, sql, env: { BC_ADMIN_STORAGE: "d1", LEADERBOARD_DB: db } };
}

describe.skipIf(!sqlite)("D1 telemetry on SQLite", () => {
  it("initializes once on first visit, expires online before unique and separates anonymous UTC days", async () => {
    const { db, env, sql } = database();
    const clock = vi.spyOn(Date, "now").mockReturnValue(start);
    try {
      expect(await checkTelemetry(db)).toBe(false);
      expect(await (await post(ping, env, input)).json()).toMatchObject({
        ok: true, provider: "D1", kv: false, uniqueNew: true,
      });
      expect(await checkTelemetry(db)).toBe(true);
      expect(await (await post(ping, env, input)).json()).toMatchObject({ uniqueNew: false });
      const person = { app: "lobby", user: visitor };
      await post(heartbeat, env, person);
      expect(await readTelemetry(db, false)).toEqual({ online: 2, uniqueUtcDay: 1 });
      expect(await (await post(unique, env, person)).json()).toMatchObject({ isNew: true });
      const report = await readTelemetry(db, true);
      expect(report).toMatchObject({ online: 2, uniqueUtcDay: 2, stats: { online: { site: 1, lobby: 1, game: 0 } } });
      expect(report.sessions.site[0]).toMatch(/^[a-f0-9]{4}…[a-f0-9]{4}$/);
      expect(report.sessions.site).not.toEqual(report.sessions.lobby);
      const rows = () => sql.prepare("SELECT * FROM bc_admin_presence").all();
      const saved = rows();
      expect(saved).toHaveLength(2);
      expect(JSON.stringify(saved)).not.toContain(visitor);
      expect(JSON.stringify(saved)).not.toContain("192.0.2.8");
      expect(await probeTelemetry(db)).toBe(true);
      expect(rows()).toEqual(saved);
      clock.mockReturnValue(start + 90_000);
      expect(await readTelemetry(db, false)).toEqual({ online: 0, uniqueUtcDay: 2 });
      clock.mockReturnValue(start + 12 * 3600_000);
      expect(await readTelemetry(db, false)).toEqual({ online: 0, uniqueUtcDay: 0 });
      await post(ping, env, input);
      const fresh = rows();
      expect(fresh).toHaveLength(1);
      expect(fresh[0].visitor).not.toBe(saved[0].visitor);
      const migrations = db.batch.mock.calls.filter(([stmts]) => stmts[0].query.startsWith("CREATE"));
      expect(migrations).toHaveLength(1);
    } finally {
      sql.close();
    }
  });

  it("records first event, aggregates atomic upserts and retires old hours", async () => {
    const { db, env, sql } = database();
    const clock = vi.spyOn(Date, "now").mockReturnValue(start);
    try {
      expect((await post(event, env, hit)).status).toBe(200);
      await post(event, env, hit);
      await prepareTelemetry(db);
      await recordAdminEvent(db, "lobby", "admin_test");
      clock.mockReturnValue(start + 23 * 3600_000);
      await post(event, env, hit);
      expect((await readTelemetry(db, true)).events24h.total).toEqual({ admin_test: 1, site_window_error: 6 });
      clock.mockReturnValue(start + 24 * 3600_000);
      expect((await readTelemetry(db, true)).events24h.total).toEqual({ site_window_error: 2 });
      await post(ping, env, input);
      expect(sql.prepare("SELECT COUNT(*) AS n FROM bc_admin_events").get().n).toBe(1);
      const creds = { ...env, BC_ADMIN_PASSWORD: crypto.randomUUID(), BC_ADMIN_SECRET: crypto.randomUUID() };
      const auth = await login({ env: creds, request: new Request(origin, {
        method: "POST", body: JSON.stringify({ password: creds.BC_ADMIN_PASSWORD }),
      }) });
      const cookie = auth.headers.get("set-cookie")!.split(";")[0];
      const stats = await totals({ env: creds, request: new Request(origin, { headers: { cookie } }) });
      expect(await stats.json()).toMatchObject({ ok: true, provider: "D1", kv: false, online: 1, uniqueUtcDay: 1 });
    } finally {
      sql.close();
    }
  });
});
