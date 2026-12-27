import { describe, expect, it, vi } from "vitest";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequest as insights } from "../../../../functions/api/admin/insights";

const origin = "https://blackcrown.test";
const base = origin + "/api/admin/insights";
const marker = "session-0123456789";

async function fixture() {
  const rows = new Map([
    ["o:site:" + marker, "1"],
    ["u:" + new Date().toISOString().slice(0, 10) + ":site:" + marker, "1"],
  ]);
  const kv = {
    list: vi.fn(({ prefix }) => ({
      keys: [...rows.keys()].filter(key => key.startsWith(prefix)).map(name => ({ name })),
      list_complete: true,
    })),
    put: vi.fn((key: string, value: string) => rows.set(key, value)),
    get: (key: string) => rows.get(key),
  };
  const env = { BC_ADMIN_SECRET: crypto.randomUUID(), BC_ADMIN_PASSWORD: "local-test", BC_KV: kv, BC_METRICS_KV: kv };
  const session = await login({
    env,
    request: new Request(origin + "/api/admin/login", {
      method: "POST", body: JSON.stringify({ password: env.BC_ADMIN_PASSWORD }),
    }),
  });
  const cookie = session.headers.get("set-cookie")!.split(";")[0];
  function call(action = "", view = "live", headers = {}, overrides = {}) {
    return insights({
      env: { ...env, ...overrides },
      request: new Request(base + "?view=" + view, {
        method: action ? "POST" : "GET",
        body: action ? JSON.stringify({ action }) : undefined,
        headers: { cookie, origin, "content-type": "application/json", ...headers },
      }),
    });
  }
  return { call, kv };
}

describe("admin insights", () => {
  it("refuses missing or invalid credentials, foreign writes and arbitrary events before storage access", async () => {
    const { call, kv } = await fixture();
    expect((await call("", "live", { cookie: "" })).status).toBe(401);
    expect((await call("", "reports", { cookie: "bc_admin=a.b.c" })).status).toBe(401);
    expect((await call("", "reports", { origin: "https://other.test" })).status).toBe(403);
    expect((await call("health", "live", { origin: "https://other.test" })).status).toBe(403);
    expect((await call("arbitrary")).status).toBe(400);
    expect((await call("admin_test", "live", { "content-type": "text/plain" })).status).toBe(415);
    expect(kv.list).not.toHaveBeenCalled();
    expect(kv.put).not.toHaveBeenCalled();
  });
  it("loads counts with no diagnostic writes, and masks IDs on the server", async () => {
    const { call, kv } = await fixture();
    const live = await call();
    expect(live.headers.get("cache-control")).toContain("no-store");
    expect(await live.json()).toMatchObject({ online: 1, uniqueUtcDay: 1, kv: true });
    expect(kv.list).toHaveBeenCalledTimes(2);
    const report = await (await call("", "reports")).json();
    expect(report.sessions.site).toEqual(["sess…6789"]);
    expect(report.stats.uniqueDay.site).toBe(1);
    expect(JSON.stringify(report)).not.toContain(marker);
    expect(kv.put).not.toHaveBeenCalled();
  });
  it("distinguishes missing metric and diagnostic bindings from zero values", async () => {
    const { call } = await fixture();
    const offline = await call("", "reports", {}, { BC_KV: undefined });
    expect(await offline.json()).toMatchObject({ kv: false, healthAvailable: true, online: null });
    expect((await call("admin_ping_lobby", "live", {}, { BC_KV: undefined })).status).toBe(503);
    expect((await call("health", "live", {}, { BC_METRICS_KV: undefined })).status).toBe(503);
  });
  it("runs each requested test exactly once using the real handlers", async () => {
    const { call, kv } = await fixture();
    for (const action of ["health", "admin_test", "admin_tool_click", "admin_ping_lobby"]) {
      expect((await call(action)).status).toBe(200);
    }
    expect(kv.put).toHaveBeenCalledTimes(4);
    const { events24h } = await (await call("", "reports")).json();
    expect(events24h.byApp.lobby).toEqual({ admin_test: 1, admin_ping_lobby: 1 });
    expect(events24h.byApp.site).toEqual({ admin_tool_click: 1 });
  });
});
