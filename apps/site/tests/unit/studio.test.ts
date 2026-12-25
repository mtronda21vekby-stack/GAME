import { describe, it, expect } from "vitest";
import { editions, matchProjects, publicUrl } from "../../src/studio/model";
import { exposureAt } from "../../src/studio/transfer";
import { getSiteRouteMetadata, isExternalAppPath, normalizePath } from "../../src/routes/routeMetadata";

describe("Studio", () => {
  it("keeps the editor off the index and templates out of the SPA", () => {
    expect(getSiteRouteMetadata(normalizePath("/sites/?project=forma"))?.metadata.title).toContain("Сайты");
    expect(getSiteRouteMetadata("/admin/sites")?.metadata.noIndex).toBe(true);
    for (const item of editions) expect(isExternalAppPath(item.url)).toBe(item.kind === "template");
  });
  it("filters the real collection by work type and localized text", () => {
    expect(matchProjects(editions, "template", "атЕлье").map((w) => w.id)).toEqual(["forma"]);
    expect(matchProjects(editions, "template", "").length).toBe(2);
    expect(matchProjects(editions, "site", "Phase").length).toBe(0);
  });
  it.each([
    "javascript:alert(1)",
    "http://example.com",
    "//example.com",
    "https://u:p@example.com",
    "https://127.0.0.1",
    "https://localhost",
    "https://user.local/"
  ])("rejects %s", (input) => {
    expect(publicUrl(input)).toBe("");
  });
  it("keeps the public address including path and hash", () => {
    const url = "https://blackcrown.work/sites/?project=forma#main";
    expect(publicUrl(url)).toBe(url);
  });
  it("hands the front print to HTML before uncovering the stack", () => {
    for (let i = 0; i <= 1000; i++) {
      const state = exposureAt(i / 1000);
      if (state.stack > 0) expect(state.html).toBe(1);
      if (state.metal < 1) expect(state.print).toBe(1);
      expect(state.html + state.metal).toBeGreaterThanOrEqual(1);
    }
  });
});
