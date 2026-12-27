import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequest as insights } from "../../../../functions/api/admin/insights";
import { onRequest as ticket } from "../../../../functions/api/admin/upload-url";
import { onRequest as upload } from "../../../../functions/api/admin/upload";
import { onRequestGet as sessions } from "../../../../functions/api/metrics/online-list";
import { onRequestGet as stats } from "../../../../functions/api/metrics/stats";
import { onRequest as health } from "../../../../functions/api/kv-health";
import { onRequest as media } from "../../../../functions/media/[[path]]";
import { onRequestPost as ping } from "../../../../functions/api/metrics/ping";

const origin = "https://blackcrown.test";
const bucket = "blackcrown-site-media-v1";
const storage = "https://wqriwhciqvrbhkkiuhxb.supabase.co/storage/v1";
const mime = "image/png";
const asset = { filename: "photo.png", contentType: mime };
const sqlite = process.getBuiltinModule?.("node:sqlite");

async function setup(db?: unknown) {
  const env = {
    BC_ADMIN_STORAGE: "d1",
    BC_ADMIN_MEDIA: "game-storage",
    LEADERBOARD_DB: db,
    BC_ADMIN_SECRET: crypto.randomUUID(),
    BC_ADMIN_PASSWORD: crypto.randomUUID(),
    SUPABASE_SERVICE_ROLE_KEY: "sb_secret_" + crypto.randomUUID(),
  };
  const session = await login({
    env,
    request: new Request(origin + "/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: env.BC_ADMIN_PASSWORD }),
    }),
  });
  const cookie = session.headers.get("set-cookie")!.split(";")[0];
  const call = (handler: typeof ticket, path: string, data?: object, extra = {}, overrides = {}) => {
    const binary = data instanceof Uint8Array;
    return handler({
      request: new Request(origin + path, {
        method: binary ? "PUT" : data ? "POST" : "GET",
        body: binary ? data : JSON.stringify(data),
        headers: { cookie, origin, "content-type": binary ? mime : "application/json", ...extra },
      }),
      env: { ...env, ...overrides },
      params: { path: path.split("/").slice(2) },
    });
  };
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  return { call, env, request };
}

afterEach(() => vi.unstubAllGlobals());
const base = "/api/admin/insights";
const prepare = { action: "prepare" };

describe("actual admin service selection", () => {
  it("refuses untrusted setup, diagnostic writes and session listings before storage access", async () => {
    const db = { prepare: vi.fn() };
    const { call, request } = await setup(db);
    expect((await call(insights, base, prepare, { cookie: "" })).status).toBe(401);
    expect((await call(insights, base, prepare, { origin: "https://other.test" })).status).toBe(403);
    expect((await call(insights, base + "?view=prepare")).status).toBe(400);
    for (const handler of [health, sessions, stats])
      expect((await call(handler, "/api/example", undefined, { cookie: "" })).status).toBe(401);
    expect((await call(health, "/api/kv-health")).status).toBe(405);
    expect(db.prepare).not.toHaveBeenCalled();
    expect(request).not.toHaveBeenCalled();
  });

  it("prepares a private GAME bucket once, refuses an unrelated project and reports upstream failures", async () => {
    const { call, request } = await setup();
    const item = { id: bucket, public: false };
    request
      .mockResolvedValueOnce(Response.json([]))
      .mockResolvedValueOnce(Response.json({ name: bucket }))
      .mockResolvedValueOnce(Response.json(item))
      .mockResolvedValueOnce(Response.json([item]));
    for (let i = 0; i < 2; i++)
      expect(await (await call(insights, base, prepare)).json()).toMatchObject({ prepared: true });
    const writes = request.mock.calls.filter(([, options]) => options.method === "POST");
    expect(writes.length).toBe(1);
    expect(writes[0][0]).toBe(storage + "/bucket");
    expect(JSON.parse(writes[0][1].body)).toMatchObject({ id: bucket, public: false });
    expect(
      (await call(ticket, "/api/admin/upload-url", asset, {}, { SUPABASE_URL: "https://other.supabase.co" }))
        .status,
    ).toBe(503);
    expect(request).toHaveBeenCalledTimes(4);
    request.mockResolvedValueOnce(Response.json([{ id: bucket, public: true }]));
    expect(await (await call(insights, base, prepare)).json()).toMatchObject({ prepared: false });
    request.mockResolvedValueOnce(new Response("private details", { status: 500 }));
    const result = await (await call(insights, base + "?view=connections")).json();
    expect(result.connections.media).toBe("unavailable");
    expect(JSON.stringify(result)).not.toContain("private details");
  });

  it("fails setup if GAME media was selected but the project binding is invalid", async () => {
    const { call, request } = await setup();
    const result = await call(insights, base, prepare, {}, { SUPABASE_URL: "https://other.supabase.co" });
    expect(await result.json()).toMatchObject({ prepared: false });
    expect(request).not.toHaveBeenCalled();
  });

  it("rejects storage redirects on Pages without following or publishing the destination", async () => {
    const { call, request } = await setup();
    const destination = "https://other.test/untrusted";
    request.mockImplementation(async () => Response.redirect(destination, 307));
    const result = await call(insights, base, prepare);
    expect(await result.json()).toMatchObject({ prepared: false });
    const { uploadUrl, publicUrl } = await (await call(ticket, "/api/admin/upload-url", asset)).json();
    const write = await call(upload, uploadUrl, new Uint8Array([137, 80, 78, 71]));
    const read = await call(media, publicUrl, undefined, { cookie: "" });
    for (const response of [write, read]) {
      expect(response.status).toBe(503);
      expect(response.headers.get("Location")).toBeNull();
      expect(await response.text()).not.toContain(destination);
    }
    expect(request).toHaveBeenCalledTimes(3);
    for (const [url, options] of request.mock.calls) {
      expect(url.startsWith(storage + "/")).toBe(true);
      // Workers with compatibility_date 2026-07-02 reject "error" before any I/O.
      expect(options.redirect).toBe("manual");
    }
  });

  it("streams only signed uploads and valid public object paths, including byte ranges", async () => {
    const { call, env, request } = await setup();
    const signed = await call(ticket, "/api/admin/upload-url", asset);
    const { uploadUrl, publicUrl } = await signed.json();
    const key = publicUrl.slice(7);
    expect(key).toMatch(/^bc1-[a-f0-9-]{36}\.png$/);
    expect(uploadUrl).not.toContain(env.BC_ADMIN_SECRET);
    expect(uploadUrl).not.toContain(env.SUPABASE_SERVICE_ROLE_KEY);
    const bytes = new Uint8Array([137, 80, 78, 71]);
    expect((await call(upload, uploadUrl, bytes, { cookie: "" })).status).toBe(401);
    expect((await call(upload, uploadUrl + "X", bytes)).status).toBe(401);
    expect((await call(upload, uploadUrl, bytes, { "content-length": "53000000" })).status).toBe(413);
    expect((await call(media, "/media/private.json", undefined, { cookie: "" })).status).toBe(404);
    expect(request).not.toHaveBeenCalled();
    request.mockResolvedValueOnce(Response.json({ Key: bucket + "/" + key }));
    expect(await (await call(upload, uploadUrl, bytes)).json()).toMatchObject({ ok: true, publicUrl });
    const [url, init] = request.mock.calls[0];
    expect(url).toBe(storage + "/object/" + bucket + "/" + key);
    expect(init.headers).toMatchObject({ apikey: env.SUPABASE_SERVICE_ROLE_KEY, "x-upsert": "false" });
    expect(init.headers.authorization).toBeUndefined();
    request.mockResolvedValueOnce(
      new Response(bytes, {
        status: 206,
        headers: {
          "content-type": mime,
          "content-range": "bytes 0-3/6",
          "x-private": "discard",
        },
      }),
    );
    const read = await call(media, publicUrl, undefined, { cookie: "", range: "bytes=0-3" });
    expect(read.status).toBe(206);
    expect(read.headers.get("content-range")).toBe("bytes 0-3/6");
    expect(read.headers.get("x-private")).toBeNull();
    expect(new Uint8Array(await read.arrayBuffer())).toEqual(bytes);
    expect(request.mock.calls[1][1].headers.Range).toBe("bytes=0-3");
    request.mockResolvedValueOnce(new Response("<html>", { headers: { "Content-Type": "text/html" } }));
    expect((await call(media, publicUrl)).status).toBe(503);
  });

  it.skipIf(!sqlite)(
    "initializes the signed workspace and reads all five services, visits and real counts",
    async () => {
      const sql = new sqlite.DatabaseSync(":memory:");
      const prepareSQL = (query: string, values: unknown[] = []) => ({
        bind: (...args: unknown[]) => prepareSQL(query, args),
        first: () => sql.prepare(query).get(...values) ?? null,
        run: () => ({ success: true, meta: sql.prepare(query).run(...values), results: [] }),
        all: () => ({ success: true, results: sql.prepare(query).all(...values), meta: { changes: 0 } }),
        query,
      });
      const db = {
        prepare: prepareSQL,
        batch: (rows: ReturnType<typeof prepareSQL>[]) =>
          rows.map((q) => (q.query.startsWith("SELECT") ? q.all() : q.run())),
      };
      try {
        const { call, request } = await setup(db);
        const info = { id: bucket, public: false };
        request.mockResolvedValueOnce(Response.json([info])).mockResolvedValueOnce(Response.json(info));
        expect(await (await call(insights, base, prepare)).json()).toMatchObject({ prepared: true });
        const status = await (await call(insights, base + "?view=connections")).json();
        expect(status.providers).toMatchObject({ media: "Supabase", metrics: "D1", copies: "D1" });
        expect(Object.values(status.connections)).toEqual(Array(5).fill("readable"));
        expect((await call(insights, base, { action: "health" })).status).toBe(200);
        expect((await call(insights, base, { action: "admin_tool_click" })).status).toBe(200);
        expect(
          (await call(ping, "/api/metrics/ping", { area: "site", clientId: "v_" + "b".repeat(32) })).status,
        ).toBe(200);
        const report = await (await call(insights, base + "?view=reports")).json();
        expect(report).toMatchObject({
          online: 1,
          uniqueUtcDay: 1,
          provider: "D1",
          events24h: { total: { admin_tool_click: 1 } },
        });
        expect(report.sessions.site[0]).toMatch(/^[a-f0-9]{4}…[a-f0-9]{4}$/);
      } finally {
        sql.close();
      }
    },
  );
});
