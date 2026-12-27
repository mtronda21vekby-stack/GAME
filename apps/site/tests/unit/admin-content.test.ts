import { afterEach, describe, expect, it, vi } from "vitest";
import { signAdminSession } from "../../../../functions/_lib/auth";
import { createUserSessionToken } from "../../../../functions/api/_lib/user-session";
import { onRequestPost as login } from "../../../../functions/api/admin/login";
import { onRequestGet as session } from "../../../../functions/api/admin/session";
import { onRequestPost as logout } from "../../../../functions/api/admin/logout";
import { onRequest as content } from "../../../../functions/api/admin/content";
import { onRequestGet as snapshots, onRequestPost as snapshot } from "../../../../functions/api/admin/snapshots";
import { onRequest as uploadUrl } from "../../../../functions/api/admin/upload-url";
import { onRequest as upload } from "../../../../functions/api/admin/upload";
import { onRequest as serve } from "../../../../functions/media/[[path]]";

const origin = "https://blackcrown.test";
const block = { id: "test", kind: "cards", title: "Тест", data: { items: [] } };
const meta = { filename: "пример.png", contentType: "image/png" };

function fixture() {
  type Row = { id: string; kind: string; title: string | null; data: string; updatedAt: number };
  const rows = new Map<string, Row>();
  const objects = new Map<string, { body: ArrayBuffer; httpEtag: string; writeHttpMetadata(h: Headers): void }>();
  const entries = new Map<string, string>();
  const env = {
    BC_ADMIN_PASSWORD: "local-test-password",
    BC_ADMIN_SECRET: crypto.randomUUID(),
    UPLOAD_SECRET: crypto.randomUUID(),
    DB: {
      prepare: vi.fn((sql: string) => ({
        all: () => ({ success: true, results: [...rows.values()] }),
        bind: (id: string, kind: string, title: string, data: string, updatedAt: number, expected?: number) => {
          const row = { id, kind, title, data, updatedAt };
          return {
            row,
            run() {
              const old = rows.get(id);
              const insert = sql.includes("ON CONFLICT(id) DO NOTHING");
              const update = sql.includes("WHERE id=?1 AND updated_at=?6");
              if (!insert && !update) throw Error("Missing atomic condition");
              const matches = insert ? !old : old && old.updatedAt === expected;
              if (matches) rows.set(id, row);
              return { success: true, meta: { changes: matches ? 1 : 0 } };
            },
          };
        },
      })),
      batch: vi.fn((batch: { row: Row }[]) => batch.map(({ row }) => {
        rows.set(row.id, row);
        return { success: true };
      })),
    },
    MEDIA: {
      put: vi.fn(async (key: string, stream: ReadableStream, opts: { httpMetadata: { contentType: string } }) => {
        objects.set(key, {
          body: await new Response(stream).arrayBuffer(),
          httpEtag: '"test"',
          writeHttpMetadata: (h) => h.set("Content-Type", opts.httpMetadata.contentType),
        });
        return objects.get(key);
      }),
      get: (key: string) => objects.get(key),
    },
    BC_KV: {
      put: (key: string, value: string) => entries.set(key, value),
      get: (key: string) => entries.get(key),
      list: () => ({ keys: [...entries.keys()].map((name) => ({ name })) }),
    },
  };
  let cookie = "";
  function call(handler: typeof content, path: string, method = "GET", body?: unknown,
                headers: Record<string, string> = {}, overrides: Record<string, unknown> = {}) {
    const request = new Request(new URL(path, origin), {
      method,
      headers: { cookie, origin, "content-type": method === "PUT" ? meta.contentType : "application/json", ...headers },
      body: body instanceof Uint8Array ? body : JSON.stringify(body),
    });
    return handler({ request, env: { ...env, ...overrides }, params: { path: path.split("/").slice(2) } });
  }
  async function signIn() {
    const response = await call(login, "/api/admin/login", "POST", { password: env.BC_ADMIN_PASSWORD });
    expect(response.status).toBe(200);
    const value = response.headers.get("set-cookie")!;
    expect(value).toMatch(/HttpOnly; SameSite=Lax; Secure/);
    cookie = value.split(";")[0];
    return cookie;
  }
  return { env, call, signIn };
}

afterEach(() => vi.restoreAllMocks());

describe("admin content and media with the real login cookie", () => {
  it("checks login readiness before accepting a cookie, without exposing the missing setting", async () => {
    const { call, signIn } = fixture();
    const path = "/api/admin/session";
    const locked = await call(session, path);
    expect(locked.status).toBe(401);
    expect(locked.headers.get("cache-control")).toContain("no-store");
    expect((await call(session, path, "GET", undefined, { cookie: "bc_admin=a.b.!" })).status).toBe(401);
    await signIn();
    for (const overrides of [{ BC_ADMIN_PASSWORD: " " }, { BC_ADMIN_SECRET: "" }]) {
      const unavailable = await call(session, path, "GET", undefined, {}, overrides);
      expect(unavailable.status).toBe(503);
      expect(unavailable.headers.get("cache-control")).toContain("no-store");
      expect(await unavailable.json()).toEqual({ ok: false, reason: "not_configured" });
    }
    expect((await call(session, path)).status).toBe(200);
  });

  it("reads and publishes blocks, saves and retrieves a snapshot, then clears the session", async () => {
    const { signIn, call } = fixture();
    await signIn();
    expect(await (await call(session, "/api/admin/session")).json()).toEqual({ ok: true });
    const saved = await call(content, "/api/admin/content", "POST", { blocks: [block] });
    expect(await saved.json()).toEqual({ ok: true });
    const result = await call(content, "/api/admin/content");
    expect(result.headers.get("cache-control")).toBe("no-store");
    const { blocks } = await result.json();
    expect(blocks).toEqual([{ ...block, updatedAt: expect.any(Number) }]);
    const changed = await call(content, "/api/admin/content", "POST", { blocks: [{ ...block, data: null }] });
    expect(changed.status).toBe(200);
    expect((await (await call(content, "/api/admin/content")).json()).blocks[0].data).toBeNull();
    const payload = { kind: "content_snapshot_v1", at: Date.now(), blocks };
    const { id } = await (await call(snapshot, "/api/admin/snapshots", "POST", payload)).json();
    expect(id).toBeTruthy();
    expect(await (await call(snapshots, "/api/admin/snapshots")).json()).toEqual({ ok: true, ids: [id] });
    const read = await call(snapshots, "/api/admin/snapshots?id=" + id);
    expect(await read.json()).toEqual({ ok: true, id, payload });
    const out = await call(logout, "/api/admin/logout", "POST");
    const cleared = out.headers.get("set-cookie")!;
    expect(cleared).toContain("Max-Age=0");
    expect((await call(content, "/api/admin/content", "GET", undefined, { cookie: cleared.split(";")[0] })).status).toBe(401);
  });

  it("guards creation and updates atomically, including two editors saving in the same millisecond", async () => {
    const { signIn, call, env } = fixture();
    await signIn();
    const now = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(now);
    const path = "/api/admin/content";
    const publish = (title: string, expectedUpdatedAt: number | null) =>
      call(content, path, "POST", { blocks: [{ ...block, title, expectedUpdatedAt }] });
    expect((await publish("Gone", now)).status).toBe(409);
    expect(await (await publish("Original", null)).json()).toEqual({ ok: true, updatedAt: now });
    expect((await publish("Duplicate", null)).status).toBe(409);
    const responses = await Promise.all([publish("First", now), publish("Second", now)]);
    expect(responses.map(r => r.status).sort()).toEqual([200, 409]);
    const winner = responses.findIndex(r => r.ok);
    expect(await responses[winner].json()).toEqual({ ok: true, updatedAt: now + 1 });
    expect(env.DB.batch).not.toHaveBeenCalled();
    expect(env.DB.prepare).toHaveBeenCalledTimes(5);
    const saved = await (await call(content, path)).json();
    expect(saved.blocks).toEqual([{ ...block, title: ["First", "Second"][winner], updatedAt: now + 1 }]);
    expect(await (await publish("Next", now + 1)).json()).toEqual({ ok: true, updatedAt: now + 2 });
  });

  it("rejects invalid versions and mixed versioned batches before any read or write", async () => {
    const { signIn, call, env } = fixture();
    await signIn();
    const path = "/api/admin/content";
    for (const expectedUpdatedAt of ["7", true, -1, 1.5, Number.MAX_SAFE_INTEGER, {}]) {
      const res = await call(content, path, "POST", { blocks: [{ ...block, expectedUpdatedAt }] });
      expect(res.status).toBe(400);
    }
    const blocks = [block, { ...block, id: "other", expectedUpdatedAt: null }];
    expect((await call(content, path, "POST", { blocks })).status).toBe(400);
    expect(env.DB.prepare).not.toHaveBeenCalled();
    expect(env.DB.batch).not.toHaveBeenCalled();
    expect((await call(content, path, "POST", { blocks: [block, { ...block, id: "other" }] })).status).toBe(200);
    expect((await (await call(content, path)).json()).blocks).toHaveLength(2);
  });

  it("keeps snapshots private and distinguishes an empty namespace from an unavailable one", async () => {
    const { signIn, call, env } = fixture();
    const path = "/api/admin/snapshots";
    const data = { kind: "content_snapshot_v1", at: Date.now(), blocks: [block] };
    expect((await call(snapshots, path)).status).toBe(401);
    expect((await call(snapshot, path, "POST", data)).status).toBe(401);
    await signIn();
    const put = vi.spyOn(env.BC_KV, "put");
    const empty = await call(snapshots, path);
    expect(empty.headers.get("cache-control")).toBe("no-store");
    expect(await empty.json()).toEqual({ ok: true, ids: [] });
    expect((await call(snapshots, path + "?id=missing")).status).toBe(404);
    for (const overrides of [{ BC_KV: undefined }, { BC_ADMIN_PASSWORD: "" }, { BC_ADMIN_SECRET: "" }]) {
      const res = await call(snapshots, path, "GET", undefined, {}, overrides);
      expect(res.status).toBe(503);
      expect(res.headers.get("cache-control")).toBe("no-store");
      expect((await call(snapshot, path, "POST", data, {}, overrides)).status).toBe(503);
    }
    expect((await call(snapshot, path, "POST", data, { origin: "https://other.test" })).status).toBe(403);
    expect((await call(snapshot, path, "POST", data, { "content-type": "text/plain" })).status).toBe(415);
    expect((await call(snapshot, path, "POST", null)).status).toBe(400);
    expect(put).not.toHaveBeenCalled();
    const res = await call(snapshot, path, "POST", data);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const { id } = await res.json();
    expect(put).toHaveBeenCalledWith("s:" + id, JSON.stringify(data), { expirationTtl: 2592000 });
    const read = await call(snapshots, path + "?id=" + id);
    expect(read.headers.get("cache-control")).toBe("no-store");
    expect(await read.json()).toEqual({ ok: true, id, payload: data });
    vi.spyOn(env.BC_KV, "list").mockImplementation(() => { throw Error("offline"); });
    put.mockImplementation(() => { throw Error("offline"); });
    expect((await call(snapshots, path)).status).toBe(503);
    expect((await call(snapshot, path, "POST", data)).status).toBe(503);
  });

  it("requires the signature and a matching session and media type before storing a retrievable object", async () => {
    const { signIn, call, env } = fixture();
    await signIn();
    const ticket = await call(uploadUrl, "/api/admin/upload-url", "POST", meta);
    expect(ticket.headers.get("cache-control")).toBe("no-store");
    const { uploadUrl: path, publicUrl } = await ticket.json();
    expect(publicUrl).toMatch(/^\/media\/[\w-]+\.png$/);
    const bytes = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="), c => c.charCodeAt(0));
    expect((await call(upload, path, "PUT", bytes, { cookie: "" })).status).toBe(401);
    expect((await call(upload, path, "PUT", bytes, { "content-type": "image/jpeg" })).status).toBe(415);
    expect((await call(upload, path + "X", "PUT", bytes)).status).toBe(401);
    expect((await call(upload, path, "PUT", bytes, {}, { UPLOAD_SECRET: "" })).status).toBe(503);
    expect(env.MEDIA.put).not.toHaveBeenCalled();
    const put = await call(upload, path, "PUT", bytes);
    expect(await put.json()).toMatchObject({ ok: true, publicUrl });
    const stored = await call(serve, publicUrl);
    expect(stored.headers.get("content-type")).toBe(meta.contentType);
    expect(new Uint8Array(await stored.arrayBuffer())).toEqual(bytes);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 601000);
    expect((await call(upload, path, "PUT", bytes)).status).toBe(400);
    expect(env.MEDIA.put).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid, legacy, user, foreign and expired credentials before storage access", async () => {
    const { env, signIn, call } = fixture();
    expect((await call(login, "/api/admin/login", "POST", { password: "wrong" })).status).toBe(401);
    const cookie = await signIn();
    const legacy = await signAdminSession(env.BC_ADMIN_SECRET, 60000);
    const user = await createUserSessionToken(env, "admin");
    for (const invalid of ["", "bc_admin=a.b.!", cookie + "X", "bc_admin=" + legacy, "bc_admin=" + user]) {
      expect((await call(content, "/api/admin/content", "GET", undefined, { cookie: invalid })).status).toBe(401);
      expect((await call(uploadUrl, "/api/admin/upload-url", "POST", meta, { cookie: invalid })).status).toBe(401);
    }
    expect((await call(content, "/api/admin/content", "GET", undefined, {}, { BC_ADMIN_SECRET: "another" })).status).toBe(401);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 86400001);
    expect((await call(content, "/api/admin/content")).status).toBe(401);
    expect(env.DB.prepare).not.toHaveBeenCalled();
  });

  it("rejects cross-origin writes, active documents, invalid payloads and missing bindings", async () => {
    const { env, signIn, call } = fixture();
    await signIn();
    const origins: Record<string, string>[] = [{ origin: "" }, { origin: "https://other.test" }, { "sec-fetch-site": "cross-site" }];
    for (const headers of origins) {
      expect((await call(content, "/api/admin/content", "POST", { blocks: [block] }, headers)).status).toBe(403);
      expect((await call(uploadUrl, "/api/admin/upload-url", "POST", meta, headers)).status).toBe(403);
      expect((await call(upload, "/api/admin/upload", "PUT", new Uint8Array([1]), headers)).status).toBe(403);
    }
    for (const contentType of ["image/svg+xml", "text/html", "application/octet-stream"]) {
      expect((await call(uploadUrl, "/api/admin/upload-url", "POST", { ...meta, contentType })).status).toBe(415);
    }
    for (const contentType of ["video/quicktime", "audio/mpeg"]) {
      expect((await call(uploadUrl, "/api/admin/upload-url", "POST", { ...meta, contentType })).status).toBe(200);
    }
    for (const blocks of [[], [null], [block, block], [{ id: "test" }]]) {
      expect((await call(content, "/api/admin/content", "POST", { blocks })).status).toBe(400);
    }
    for (const overrides of [{ DB: undefined }, { BC_ADMIN_SECRET: "" }, { BC_ADMIN_PASSWORD: "" }]) {
      expect((await call(content, "/api/admin/content", "GET", undefined, {}, overrides)).status).toBe(503);
    }
    for (const overrides of [{ MEDIA: undefined }, { UPLOAD_SECRET: " " }]) {
      expect((await call(uploadUrl, "/api/admin/upload-url", "POST", meta, {}, overrides)).status).toBe(503);
    }
    expect(env.DB.batch).not.toHaveBeenCalled();
    expect(env.MEDIA.put).not.toHaveBeenCalled();
  });
});
