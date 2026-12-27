import { afterEach, describe, expect, it, vi } from "vitest";
import { flightTime, pullTime, recoil, ringPath, shotSize } from "../../src/admin/AccessField";
import { adminLogin } from "../../src/lib/adminSession";

describe("BLACKCROWN access motion", () => {
  it("starts at the current depth, springs back once and settles", () => {
    expect(recoil(17, 0)).toBe(17);
    expect(recoil(17, pullTime)).toBe(40);
    expect(recoil(17, pullTime + 190)).toBe(-11);
    expect(recoil(17, pullTime + 510)).toBe(0);
  });

  it("slows the original flight and caps the number of particles", () => {
    expect(shotSize(0)).toBe(0);
    expect(shotSize(12)).toBe(12);
    expect(shotSize(5000)).toBe(24);
    expect(flightTime(0)).toBe(700);
    expect(flightTime(shotSize(5000) - 1)).toBe(1068);
  });

  it.each([252, 322, 341])("keeps the confirmation ring round at %i px", (width) => {
    const points = ringPath(25, 1, width).slice(1).split("L");
    for (const point of points) {
      const [x, y] = point.split(" ").map(Number);
      expect(Math.hypot(((x - 160) * width) / 320, y - 34)).toBeCloseTo(31, 1);
    }
  });
});

describe("admin sign-in verdict", () => {
  afterEach(() => vi.unstubAllGlobals());
  it.each([
    [401, "bad_password", true],
    [401, "unknown", false],
    [403, "bad_password", false],
    [503, "not_configured", false],
  ] as const)("only ejects for an explicit rejection (%s, %s)", async (status, reason, reject) => {
    vi.stubGlobal("fetch", async () => Response.json({ ok: false, reason }, { status }));
    const result = await adminLogin("fixture");
    expect(result.ok).toBe(false);
    expect(!result.ok && !!result.badPassword).toBe(reject);
  });
  it("never ejects on a network failure", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("offline");
    });
    const result = await adminLogin("fixture");
    expect(result.ok).toBe(false);
    expect(result).not.toHaveProperty("badPassword");
  });
});
