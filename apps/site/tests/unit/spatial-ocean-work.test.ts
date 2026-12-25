import { describe, expect, it, vi } from "vitest";
import { WaveField, seaRelief } from "../../src/components/spatial/WaveField";

describe("ocean work per frame", () => {
  it("does not queue a texture upload twice for the same simulation step", () => {
    const water = new WaveField();
    water.displace(6, -41, 1.2, 0.6);
    water.advance(0);
    const uploaded = water.texture.version;
    water.advance(1 / 120);
    expect(water.texture.version).toBe(uploaded);
    water.displace(5, -42, 1, 0.4);
    water.advance(0);
    expect(water.texture.version).toBe(uploaded + 1);
    water.advance(1 / 120);
    expect(water.texture.version).toBe(uploaded + 2);
    water.texture.dispose();
  });

  it("matches a full-domain stencil through taps, overlapping wakes, edges and reset", () => {
    const local = new WaveField(), full = new WaveField();
    const pixels = local.texture.image.data as Uint8Array;
    const reference = full.texture.image.data;
    for (let frame = 0; frame < 140; frame++) {
      if (frame === 82) {
        local.clear();
        full.clear();
      }
      if (frame % 13 === 0 || frame === 82) {
        const x = frame < 82 ? 6 + frame / 32 : -13.5;
        const z = frame < 82 ? -42 : -67;
        // Zero-force stamps extend only the reference footprint to all cells.
        full.displace(6, -41, 50, 0);
        for (const field of [local, full]) field.displace(x, z, 1.38, 0.66);
      }
      const dt = frame % 7 === 0 ? 1 / 24 : 1 / 120;
      local.advance(dt);
      full.advance(dt);
      if (frame % 11 === 0 || frame === 82) {
        expect(pixels.every((v, i) => v === reference[i])).toBe(true);
      }
    }
    local.texture.dispose();
    full.texture.dispose();
  });

  it("keeps separate texture owners when the same sea is revisited", () => {
    const first = seaRelief(), next = seaRelief();
    const pixels = first.image.data as Uint8Array;
    expect(pixels === next.image.data).toBe(false);
    expect(pixels.every((v, i) => v === next.image.data[i])).toBe(true);
    first.dispose();
    next.dispose();
  });

  it.each(["complete", "interrupt"])("cancels or reuses a partial tile and keeps all bytes (%s)", async mode => {
    vi.resetModules();
    const fresh = await import("../../src/components/spatial/WaveField");
    const queue = new Map<number, FrameRequestCallback>();
    let frame = 0, now = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      queue.set(++frame, cb);
      return frame;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => queue.delete(id));
    const clock = vi.spyOn(performance, "now").mockImplementation(() => ++now);
    const runFrame = () => {
      const callback = queue.get(frame)!;
      queue.delete(frame);
      callback(now);
    };
    try {
      const abort = new AbortController();
      fresh.warmSeaRelief(abort.signal);
      runFrame();
      expect(queue.size).toBe(1);
      abort.abort();
      expect(queue.size).toBe(0);
      fresh.warmSeaRelief(abort.signal);
      expect(queue.size).toBe(0);
      const signal = new AbortController().signal;
      fresh.warmSeaRelief(signal);
      fresh.warmSeaRelief(signal);
      expect(queue.size).toBe(1);
      runFrame();
      if (mode === "complete") {
        while (queue.size && frame < 500) runFrame();
        expect(queue.size).toBe(0);
      }
      const warmed = fresh.seaRelief(), immediate = seaRelief();
      expect(queue.size).toBe(0);
      const pixels = warmed.image.data as Uint8Array;
      expect(pixels.every((v, i) => v === immediate.image.data[i])).toBe(true);
      warmed.dispose();
      immediate.dispose();
    } finally {
      clock.mockRestore();
      vi.unstubAllGlobals();
    }
  });
});
