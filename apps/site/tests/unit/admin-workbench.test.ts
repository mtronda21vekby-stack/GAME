import { afterEach, describe, expect, it, vi } from "vitest";
import { checkPublished, mediaDraft, restoredDrafts } from "../../src/admin/Workbench";

const block = { id: "project", title: "Проект", kind: "cards", data: { items: [] }, updatedAt: 50 };
const signal = () => new AbortController().signal;

afterEach(() => vi.unstubAllGlobals());

describe("admin workbench", () => {
  it("creates independent, unpublished drafts from signed media results", () => {
    const file = { name: "Зал 01.webp", type: "image/webp" };
    const href = "/media/f35a2-image.webp";
    const draft = mediaDraft(file, href);
    expect(draft.id).not.toEqual(mediaDraft(file, href).id);
    expect(draft).toMatchObject({ title: "Зал 01", expectedUpdatedAt: null, kind: "cards" });
    expect(JSON.parse(draft.json)).toEqual({ items: [{ title: "Зал 01", href, contentType: file.type }] });
    for (const path of ["//other.test/file.png", "/media/../admin", "/api/admin/upload?key=123"]) {
      expect(() => mediaDraft(file, path)).toThrow();
    }
    expect(() => mediaDraft({ ...file, type: "text/html" }, href)).toThrow();
  });

  it("stages only changed snapshot blocks using the current version and preserves unrelated records", () => {
    const changed = { ...block, data: { items: ["old"] }, updatedAt: 5 };
    const same = { ...block, id: "same" };
    const legacy = { id: "restored", title: null, kind: "cards", data: null };
    const copy = { kind: "content_snapshot_v1" as const, at: 10, blocks: [changed, legacy, same] };
    const live = [block, { ...same, updatedAt: 61 }, { ...block, id: "other" }];
    const staged = restoredDrafts(copy, live);
    expect(staged.map(d => [d.id, d.expectedUpdatedAt])).toEqual([["project", 50], ["restored", null]]);
    expect(JSON.parse(staged[0].json)).toEqual(changed.data);
    expect(staged[1].json).toEqual("null");
    expect(changed.updatedAt).toBe(5);
    expect(live[0].data.items).toEqual([]);
    expect(live).toHaveLength(3);
  });

  it("checks the public API without credentials or transmitting private data", async () => {
    const request = vi.fn()
      .mockResolvedValueOnce(Response.json({ blocks: [block] }))
      .mockResolvedValueOnce(Response.json({ blocks: [{ ...block, title: "Другая версия" }] }))
      .mockResolvedValueOnce(Response.json({ blocks: [] }))
      .mockResolvedValueOnce(Response.json({ blocks: [block] }));
    vi.stubGlobal("fetch", request);
    expect(await checkPublished(block, signal())).toContain("совпадает с публичной");
    expect(await checkPublished(block, signal())).toContain("отличается");
    expect(await checkPublished(block, signal())).toContain("пока нет");
    expect(await checkPublished(undefined, signal())).toContain("блоков · 1");
    for (const [url, init] of request.mock.calls) {
      expect(url).toBe("/api/content");
      expect(init).toMatchObject({ credentials: "omit", redirect: "error", referrerPolicy: "no-referrer" });
      expect(init.body).toBeUndefined();
    }
  });

  it("never mistakes an unavailable public service, HTML or malformed data for an empty feed", async () => {
    const request = vi.fn()
      .mockResolvedValueOnce(new Response("No database", { status: 503 }))
      .mockResolvedValueOnce(new Response("<html>Landing page</html>"))
      .mockResolvedValueOnce(Response.json({ ok: false, blocks: [] }))
      .mockResolvedValueOnce(Response.json({ blocks: [block, block] }))
      .mockRejectedValueOnce(new TypeError("offline"));
    vi.stubGlobal("fetch", request);
    for (let i = 0; i < 5; i++) expect(await checkPublished(block, signal())).toContain("недоступен");
  });
});
