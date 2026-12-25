import { afterEach, describe, expect, it, vi } from "vitest";
import { PerspectiveCamera, Vector3 } from "three";
import { rotatedProgress, SceneFrame, sceneBounds } from "../../src/components/spatial/SceneFrame";

afterEach(() => vi.unstubAllGlobals());

describe("phone scene framing", () => {
  it("keeps the same ocean position on rotation and leaves ordinary page scroll alone", () => {
    const portrait = { projects: [.4], exit: .7, lab: .82 };
    const landscape = { projects: [.3], exit: .5, lab: .65 };
    expect(rotatedProgress(.4, portrait, landscape)).toBeCloseTo(.3);
    expect(rotatedProgress(.4, landscape, portrait)).toBeCloseTo(.55);
    expect(rotatedProgress(.9, landscape, portrait)).toBeUndefined();
    expect(rotatedProgress(0, landscape, portrait)).toBeUndefined();
  });

  it("covers the browser, the expanded address bar and the installed app", () => {
    for (const [small, large, screen, above, below] of [
      [714, 754, 874, 62, 98], // Safari, iPhone 16 Pro
      [650, 777, 874, 70, 82], // sheet browser
      [328, 402, 402, 54, 0], // landscape with controls at the top
      [874, 874, 874, 0, 0], // launched from the home screen
    ]) {
      const frame = sceneBounds(small, large, screen);
      expect(frame.top).toBeGreaterThanOrEqual(above);
      expect(frame.height - frame.top).toBeGreaterThanOrEqual(Math.max(large, small + below));
    }
    expect(sceneBounds(328, 402, 874)).toEqual({ top: 0, height: 402 });
    expect(sceneBounds(714, 754, 0)).toEqual({ top: 0, height: 754 });
  });

  it("keeps the original CSS coordinates and restores even an off-axis camera", () => {
    vi.stubGlobal("screen", { width: 402, height: 874 });
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("CSS", { supports: () => true });
    const stage = {
      style: { setProperty: vi.fn(), removeProperty: vi.fn() },
      toggleAttribute: vi.fn(), removeAttribute: vi.fn(),
    };
    const host = { clientWidth: 402, clientHeight: 714, parentElement: { clientHeight: 754 } };
    const frame = new SceneFrame();
    const fit = (reduced: boolean) => frame.resize(stage as unknown as HTMLElement, host as HTMLElement, 4605, reduced);
    fit(false);
    expect(stage.toggleAttribute).toHaveBeenCalledWith("data-edge-flow", true);
    const camera = new PerspectiveCamera(46, 402 / 714, .1, 100);
    camera.setViewOffset(430, 810, 17, 85, 402, 714);
    const p = camera.projectionMatrix.clone(), inverse = camera.projectionMatrixInverse.clone();
    const point = new Vector3(.1, -.32, -2), original = point.clone().project(camera);
    const top = sceneBounds(714, 754, 874).top;
    frame.begin(camera);
    const expanded = point.clone().project(camera);
    expect(expanded.x).toBeCloseTo(original.x, 9);
    expect((1 - expanded.y) * frame.height / 2 - top).toBeCloseTo((1 - original.y) * 714 / 2, 9);
    expect(expanded.unproject(camera).distanceTo(point)).toBeLessThan(1e-8);
    frame.end(camera);
    expect(camera.projectionMatrix.equals(p)).toBe(true);
    expect(camera.projectionMatrixInverse.equals(inverse)).toBe(true);
    fit(true);
    expect(stage.toggleAttribute).toHaveBeenLastCalledWith("data-edge-flow", false);
    expect(frame.height).toEqual(754);
    frame.dispose(stage as unknown as HTMLElement);
    expect(stage.removeAttribute).toHaveBeenCalledWith("data-edge-flow");
  });
});
