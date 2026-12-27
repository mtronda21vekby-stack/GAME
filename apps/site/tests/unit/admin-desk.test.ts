import { describe, it, expect } from "vitest";
import { refraction } from "../../src/admin/Optics";
import { editions } from "../../src/studio/model";
import {
  cycle,
  projectImage,
  dialValue,
  isProject,
  portions,
  filters,
  includesProject,
} from "../../src/admin/model";

describe("admin room interaction model", () => {
  it("bends the light at the bevel, stays flat at the seam and never reverses a ray", () => {
    const values = Array.from({ length: 101 }, (_, i) => refraction(i / 100));
    expect(values[0]).toBeGreaterThan(0.5);
    expect(values.at(-1)).toBe(0);
    expect(values.every((n, i) => Number.isFinite(n) && n >= 0 && (!i || n <= values[i - 1]))).toBe(true);
    expect(refraction(-0.05)).toBe(values[0]);
    expect(refraction(1.01)).toBe(0);
  });
  it("shows correct counts for actual editions and handles an empty source", () => {
    expect(editions.every(isProject)).toBe(true);
    expect(portions(editions, 0)).toEqual({ count: 2, total: 3, percent: 67 });
    expect(portions(editions, 1).percent).toBe(33);
    expect(portions(editions, 2).percent).toBe(100);
    expect(portions([], 0).percent).toBeNull();
  });
  it("opens exactly the projects counted by each gauge, including unpublished sites", () => {
    const catalog = editions.map((item, i) => ({ ...item, published: i !== 0 }));
    expect(catalog.filter((p) => includesProject(p, "all"))).toHaveLength(3);
    expect(catalog.filter((p) => includesProject(p, "published")).map((p) => p.id)).toEqual([
      "forma",
      "phase",
    ]);
    filters.forEach((filter, i) => {
      expect(catalog.filter((p) => includesProject(p, filter))).toHaveLength(portions(catalog, i).count);
    });
    expect(catalog.filter((p) => includesProject(p, "site"))[0].published).toBe(false);
  });
  it("tracks the reference 19→72 dial, clamps both ends and reverses without a jump", () => {
    const ticks = Array.from({ length: 101 }, (_, i) => dialValue(19, 72, i / 100));
    expect(ticks[0]).toBe(19);
    expect(ticks.at(-1)).toBe(72);
    expect(ticks.every((n, i) => !i || n > ticks[i - 1])).toBe(true);
    expect(dialValue(ticks[42], 2, 0)).toBe(ticks[42]);
    expect(dialValue(72, 19, 1.2)).toBe(19);
    expect(dialValue(19, 72, -0.1)).toBe(19);
  });
  it("uses local cover variants only and tolerates missing portrait artwork", () => {
    expect(editions.every((p) => projectImage(p.phone) && projectImage(p.cover))).toBe(true);
    for (const path of [
      undefined,
      123,
      "//host.invalid/phone",
      "https://host.invalid/cover",
      "/admin",
      "/api/logout",
    ])
      expect(projectImage(path)).toBe(false);
    expect(isProject({ ...editions[0], phone: undefined })).toBe(true);
  });
  it("wraps the project selector and rejects bad project destinations", () => {
    expect(cycle(-1, 3)).toBe(2);
    expect(cycle(3, 3)).toBe(0);
    expect(cycle(4, 0)).toBe(0);
    expect(isProject({ ...editions[1], url: "javascript:void(0)" })).toBe(false);
    expect(isProject({ ...editions[1], cover: "//host.invalid/poster.jpg" })).toBe(false);
  });
});
