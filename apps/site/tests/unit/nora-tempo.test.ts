import { describe, expect, it } from "vitest";
import { noraLeadIn } from "../../src/noraTempo";

const first = 2.48;
const second = 5.06;
const extra = (t: number, dt = 1 / 60) => noraLeadIn(t, dt, first, second);

describe("Nora's two strikes", () => {
  it("leaves sound cues, impact, glass and gaze at the original speed", () => {
    for (const beat of [first, second]) {
      for (const offset of [-0.57, -0.526, -0.18, -0.155, 0, 0.12, 0.38]) {
        expect(extra(beat + offset)).toBe(0);
      }
    }
    for (let t = second; t < 12; t += 0.023) expect(extra(t)).toBe(0);
    expect(extra(1, 0)).toBe(0);
  });

  it.each([24, 30, 60, 90, 120])("shortens both approaches consistently at %i Hz", (hz) => {
    const dt = 1 / hz;
    let cursor = 0;
    const hits: number[] = [];
    for (let frame = 1; frame <= 6 * hz; frame++) {
      const previous = cursor;
      cursor += dt + extra(cursor, dt);
      for (const beat of [first, second]) {
        if (previous < beat && cursor >= beat) hits.push(frame / hz);
      }
    }
    expect(hits).toHaveLength(2);
    expect(hits[0]).toBeGreaterThanOrEqual(1.93);
    expect(hits[0]).toBeLessThan(2.02);
    expect(hits[1]).toBeGreaterThanOrEqual(4.18);
    expect(hits[1]).toBeLessThan(4.28);
  });
});
