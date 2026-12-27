import { expect, it } from "vitest";
import { drawingScale, measureInterval, spatialBudget } from "../../src/components/spatial/spatialQuality";

it("respects overscan and bounds high-DPI buffers without changing layout", () => {
  expect(drawingScale(390, 844, true, false, 0)).toBe(1);
  expect(drawingScale(1363, 936, false, false, 0)).toBe(1.5);
  for (const [w, h] of [[390, 1100], [1363, 936], [5120, 2880]]) {
    let previous = Infinity;
    for (const tier of [0, 1, 2, 3] as const) {
      const scale = drawingScale(w, h, false, false, tier);
      expect(w * h * scale ** 2).toBeLessThanOrEqual(3_200_001);
      expect(scale).toBeLessThanOrEqual(previous);
      previous = scale;
    }
  }
  expect(drawingScale(1280, 720, false, true, 0)).toBe(1);
});

it("ignores intentional idle pacing, not persistent stalls, and recovers gradually", () => {
  const budget = spatialBudget();
  let now = 0;
  function frames(dt:number, n:number, resting = false) {
    for(let i=0;i<n;i++){
      now+=dt;
      if(measureInterval(resting,dt)) budget.sample(dt,now);
    }
  }
  frames(33.3,100,true);
  frames(16,40); frames(98,1); frames(16,65);
  expect(budget.level).toBe(0);
  frames(140,12,true);
  expect(budget.level).toBe(2);
  budget.suspend(true,now); frames(900,20);
  budget.suspend(false,now);
  frames(16,160);
  expect(budget.level).toBe(2);
  frames(16,125);
  expect(budget.level).toBe(1);
  frames(16,450);
  expect(budget.level).toBe(0);
});
