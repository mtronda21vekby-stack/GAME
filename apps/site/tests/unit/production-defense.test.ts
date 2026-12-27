import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequestPost as logout } from "../../../../functions/api/admin/logout";
import { onRequestGet as stats } from "../../../../functions/api/admin/stats";
import { onRequestPost as save } from "../../../../functions/api/admin/snapshots";
import { loginRetryAfter } from "../../../../functions/api/_lib/admin-login";
import { adminLogin, adminLogout } from "../../src/lib/adminSession";

const origin = "https://unit.test";
const address = "192.0.2.15";
const start = 1_800_000_000_000;
function fixture() {
  const env = { BC_ADMIN_SECRET: crypto.randomUUID(), BC_ADMIN_PASSWORD: crypto.randomUUID() };
  const body = { password: env.BC_ADMIN_PASSWORD };
  function post(path: string, data: unknown, headers = {}) {
    return new Request(origin + "/api/admin/" + path, {
      method: "POST", headers: { origin, "content-type": "application/json", "cf-connecting-ip": address, ...headers },
      body: JSON.stringify(data),
    });
  }
  const signIn = (headers = {}, data: unknown = body) => login({ env, request: post("login", data, headers) });
  return { env, signIn, post };
}
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("admin session boundaries", () => {
  it("rejects browser sign-in and sign-out across origins, including sibling origins", async () => {
    const { env, signIn, post } = fixture();
    for (const headers of [
      { origin: "https://other.test" }, { origin: "null" }, { origin: "" },
      { "sec-fetch-site": "cross-site" }, { "sec-fetch-site": "same-site" },
    ]) {
      const out = await logout({ env, request: post("logout", {}, headers) });
      for (const response of [await signIn(headers), out]) {
        expect(response.status).toBe(403);
        expect(response.headers.get("set-cookie")).toBeNull();
        expect(response.headers.get("cache-control")).toContain("no-store");
      }
    }
    const legacy = await signIn({ origin: "null", "sec-fetch-site": "same-origin" });
    expect(legacy.status).toBe(200);
    expect(legacy.headers.get("cache-control")).toContain("no-store");
    const out = await logout({ env, request: post("logout", {}) });
    expect(out.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(out.headers.get("cache-control")).toContain("no-store");
  });

  it("bounds login bodies even without Content-Length, and requires JSON and a string credential", async () => {
    const { env, signIn } = fixture();
    expect((await signIn({ "content-type": "text/plain" })).status).toBe(415);
    expect((await signIn({ "content-length": "8200" })).status).toBe(413);
    expect((await signIn({}, { password: "Ш".repeat(4100) })).status).toBe(413);
    expect((await signIn({}, { password: [env.BC_ADMIN_PASSWORD] })).status).toBe(400);
    expect((await signIn()).status).toBe(200);
  });

  it("keeps legacy statistics private even when the session is malformed, disabled or expired", async () => {
    const { env, signIn } = fixture();
    const cookie = (await signIn()).headers.get("set-cookie")!.split(";")[0];
    const get = (value = cookie, overrides = {}) => stats({
      env: { ...env, ...overrides },
      request: new Request(origin + "/api/admin/stats", { headers: { cookie: value } }),
    });
    const valid = await get();
    expect(valid.status).toBe(200);
    expect(valid.headers.get("cache-control")).toContain("no-store");
    expect((await get("")).status).toBe(401);
    expect((await get("bc_admin=invalid.data.!")).status).toBe(401);
    expect((await get(cookie, { BC_ADMIN_PASSWORD: "" })).status).toBe(503);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 86_401_000);
    expect((await get()).status).toBe(401);
  });

  it("never issues an admin session after the configured request budget is reached", async () => {
    const clock = vi.spyOn(Date, "now").mockReturnValue(start + 9000);
    const { env, signIn, post } = fixture();
    const req = post("login", {});
    for (let i = 0; i < 10; i++) expect(await loginRetryAfter(req, env, env.BC_ADMIN_SECRET)).toBe(0);
    const limited = await signIn({ "x-forwarded-for": "203.0.113.23" });
    expect(limited.status).toBe(429);
    expect(limited.headers.get("retry-after")).toBe("291");
    expect(limited.headers.get("set-cookie")).toBeNull();
    expect((await signIn({ "cf-connecting-ip": "192.0.2.16" })).status).toBe(200);
    clock.mockReturnValue(start + 300_000);
    expect((await signIn()).status).toBe(200);
  });

  it("uses a shared limit reported by D1 and rejects locally after a bounded outage", async () => {
    const { env, post } = fixture();
    const request = post("login", {});
    const prepare = vi.fn(() => ({ bind: () => ({}) }));
    const batch = vi.fn(async () => [{ results: [{ attempts: 11 }] }, { results: [] }]);
    const shared = { ...env, LEADERBOARD_DB: { prepare, batch }, BC_ADMIN_STORAGE: "d1" };
    expect(await loginRetryAfter(request, shared, env.BC_ADMIN_SECRET)).toBeGreaterThan(0);
    expect(await loginRetryAfter(request, shared, env.BC_ADMIN_SECRET)).toBeGreaterThan(0);
    expect(batch).toHaveBeenCalledTimes(1);
    const offline = { ...shared, LEADERBOARD_DB: { prepare, batch: async () => { throw Error("offline"); } } };
    const secret = crypto.randomUUID();
    for (let i = 0; i < 10; i++) expect(await loginRetryAfter(request, offline, secret)).toBe(0);
    expect(await loginRetryAfter(request, offline, secret)).toBeGreaterThan(0);
    vi.useFakeTimers();
    const slow = { ...shared, LEADERBOARD_DB: { prepare, batch: () => new Promise(() => {}) } };
    const result = loginRetryAfter(request, slow, crypto.randomUUID());
    await vi.waitFor(() => expect(vi.getTimerCount()).toBeGreaterThan(0));
    await vi.advanceTimersByTimeAsync(2000);
    expect(await result).toBe(0);
  });

  it("rejects snapshots that the editor could never restore, before any write", async () => {
    const { env, signIn, post } = fixture();
    const cookie = (await signIn()).headers.get("set-cookie")!.split(";")[0];
    const put = vi.fn();
    const send = (blocks: unknown[], headers = {}) => save({
      env: { ...env, BC_KV: { put } },
      request: post("snapshots", { kind: "content_snapshot_v1", at: Date.now(), blocks }, { cookie, ...headers }),
    });
    const block = { id: "existing", kind: "cards", data: {} };
    for (const rows of [[null], [block, block], [{ id: "blank", kind: "cards" }], [{ ...block, title: 99 }]]) {
      expect((await send(rows)).status).toBe(400);
    }
    expect((await send([], { "content-length": "27000000" })).status).toBe(413);
    expect(put).not.toHaveBeenCalled();
    expect((await send([])).status).toBe(200);
  });
});

const sqlite = process.getBuiltinModule?.("node:sqlite");
it.skipIf(!sqlite)("uses real SQLite to initialize, count, expire and unlink per-window pseudonyms", async () => {
  const { env, post } = fixture();
  const sql = new sqlite.DatabaseSync(":memory:");
  function prepare(query: string, values: unknown[] = []) {
    return {
      bind: (...args: unknown[]) => prepare(query, args),
      run: () => sql.prepare(query).run(...values),
      execute: () => ({ success: true, results: sql.prepare(query).all(...values) }),
    };
  }
  const db = { prepare, batch: (rows: ReturnType<typeof prepare>[]) => rows.map(row => row.execute()) };
  const config = { ...env, LEADERBOARD_DB: db, BC_ADMIN_STORAGE: "d1" };
  const attempt = () => loginRetryAfter(post("login", {}), config, env.BC_ADMIN_SECRET);
  const clock = vi.spyOn(Date, "now").mockReturnValue(start);
  try {
    expect(await attempt()).toBe(0);
    const key = () => sql.prepare("SELECT client FROM bc_admin_login_windows").get().client;
    const original = key();
    expect(original).not.toContain(address);
    sql.exec("UPDATE bc_admin_login_windows SET attempts=10");
    expect(await attempt()).toBe(300);
    clock.mockReturnValue(start + 300_000);
    expect(await attempt()).toBe(0);
    expect(key()).not.toBe(original);
    expect(sql.prepare("SELECT attempts FROM bc_admin_login_windows").all()).toEqual([{ attempts: 1 }]);
  } finally {
    sql.close();
  }
});

describe("browser session client", () => {
  it("keeps credentials on-origin and shows the wait without triggering password rejection motion", async () => {
    const send = vi.fn(async () => Response.json({ ok: false }, { status: 429, headers: { "retry-after": "42" } }));
    vi.stubGlobal("fetch", send);
    const answer = await adminLogin("fixture");
    expect(answer).toEqual({ ok: false, message: expect.stringContaining("42") });
    expect(await adminLogout()).toBe(false);
    for (const [, options] of send.mock.calls) {
      expect(options).toMatchObject({
        mode: "same-origin", referrerPolicy: "origin", credentials: "same-origin", redirect: "error", cache: "no-store",
      });
    }
  });
  it("requires a JSON confirmation and never accepts a landing page as proof", async () => {
    vi.stubGlobal("fetch", async () => new Response("<html>"));
    expect((await adminLogin("fixture")).ok).toBe(false);
    expect(await adminLogout()).toBe(false);
    vi.stubGlobal("fetch", async () => Response.json({ ok: true }));
    expect((await adminLogin("fixture")).ok).toBe(true);
    expect(await adminLogout()).toBe(true);
  });
  it("stops waiting when the transport hangs", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", (_url: string, { signal }: RequestInit) => new Promise((_resolve, reject) => {
      signal!.addEventListener("abort", () => reject(new Error("aborted")));
    }));
    const pending = [adminLogin("fixture"), adminLogout()];
    await vi.advanceTimersByTimeAsync(12000);
    const [answer, loggedOut] = await Promise.all(pending);
    expect(answer).toEqual({ ok: false, message: expect.stringContaining("вовремя") });
    expect(loggedOut).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });
});
