import { describe, expect, it, vi } from "vitest";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequest as insights } from "../../../../functions/api/admin/insights";

const origin = "https://blackcrown.test";
const path = origin + "/api/admin/insights?view=connections";

async function fixture() {
  const prepare = vi.fn((sql: string) => {
    if (!sql.startsWith("SELECT ")) throw new Error("Expected SELECT");
    return {
      first: vi.fn(async () => ({ initialized: 1 })),
      all: vi.fn(async () => ({ success: true, results: [] })),
    };
  });
  const list = vi.fn(async ({ prefix, limit }: { prefix: string; limit: number }) => ({
    keys: [{ name: prefix + "private-key-" + limit }],
  }));
  const put = vi.fn();
  const head = vi.fn(async () => null);
  const env = {
    BC_ADMIN_PASSWORD: "test-only",
    BC_ADMIN_SECRET: crypto.randomUUID(),
    UPLOAD_SECRET: crypto.randomUUID(),
    DB: { prepare },
    MEDIA: { head, put },
    KV: { list, put },
  };
  const session = await login({
    env,
    request: new Request(origin + "/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: env.BC_ADMIN_PASSWORD }),
    }),
  });
  const cookie = session.headers.get("set-cookie")!.split(";")[0];
  function read(overrides = {}, headers = {}) {
    return insights({
      env: { ...env, ...overrides },
      request: new Request(path, { headers: { cookie, origin, ...headers } }),
    });
  }
  return { read, env, prepare, list, put, head };
}

describe("read-only admin connection checks", () => {
  it("requires the same session and same-origin request before reading any storage", async () => {
    const { read, prepare, list, head } = await fixture();
    expect((await read({}, { cookie: "" })).status).toBe(401);
    expect((await read({}, { origin: "https://other.test" })).status).toBe(403);
    expect((await read({}, { "sec-fetch-site": "cross-site" })).status).toBe(403);
    expect(prepare).not.toHaveBeenCalled();
    expect(list).not.toHaveBeenCalled();
    expect(head).not.toHaveBeenCalled();
  });

  it("checks both schemas, object metadata and two narrow listings, without exposing provider data", async () => {
    const { read, prepare, list, put, head } = await fixture();
    const response = await read();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(await response.json()).toEqual({
      ok: true,
      connections: {
        content: "readable",
        studio: "readable",
        media: "readable",
        copies: "readable",
        metrics: "readable",
      },
    });
    expect(prepare).toHaveBeenCalledWith(expect.stringContaining("FROM blocks LIMIT 0"));
    expect(prepare).toHaveBeenCalledWith(expect.stringContaining("FROM bc_studio_projects LIMIT 0"));
    expect(list).toHaveBeenCalledWith({ prefix: "s:", limit: 1 });
    expect(list).toHaveBeenCalledWith({ prefix: "o:", limit: 1 });
    expect(head).toHaveBeenCalledTimes(1);
    expect(put).not.toHaveBeenCalled();
  });

  it("identifies the built-in catalogue, missing bindings and incomplete uploads", async () => {
    const { read, head } = await fixture();
    const first = vi.fn(async () => null);
    const uninitialized = await read({
      DB: undefined,
      LEADERBOARD_DB: { prepare: () => ({ first }) },
      KV: undefined,
      UPLOAD_SECRET: "  ",
    });
    expect((await uninitialized.json()).connections).toEqual({
      content: "missing",
      studio: "bundled",
      media: "unsigned",
      copies: "missing",
      metrics: "missing",
    });
    expect(head).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledTimes(1);
    const absent = await read({ MEDIA: undefined, DB: undefined });
    expect((await absent.json()).connections).toMatchObject({ studio: "missing", media: "missing" });
  });

  it("isolates provider failures from working services and never returns exception details", async () => {
    const { read, env, put } = await fixture();
    const broken = () => { throw Error("private name"); };
    const res = await read({
      DB: { prepare: broken },
      STUDIO_DB: env.DB,
      MEDIA: { head: broken },
      BC_KV: { list: ({ prefix }: { prefix: string }) => prefix === "s:" ? broken() : { keys: [] } },
    });
    expect(await res.json()).toEqual({
      ok: true,
      connections: {
        content: "unavailable",
        studio: "readable",
        media: "unavailable",
        copies: "unavailable",
        metrics: "readable",
      },
    });
    expect(put).not.toHaveBeenCalled();
  });
});
