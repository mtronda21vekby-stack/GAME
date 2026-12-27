import { RuntimeBudget, type RuntimeBudgetLevel } from "../../experience/quality/QualityManager";

// A 5-frame floor rejects a single long compile. Recovery requires six clean
// windows after the cooldown. Preserve the selected tier across idle/visibility.
export function spatialBudget() {
  return new RuntimeBudget({
    warmupMs: 260, windowMs: 640, minimumSamples: 5, pressureWindows: 2,
    recoveryWindows: 6, cooldownMs: 2800, severeP50Ms: 66
  });
}

// The renderer deliberately skips idle RAFs. Only intervals well outside
// that schedule indicate a stalled GPU. Don't infer recovery from idle.
export function measureInterval(resting: boolean, elapsed: number) {
  return !resting || elapsed > 55;
}

// Bound *total* samples on large/retina monitors, including Safari's overscan.
// Cap the internal buffer only. All layout, projection and picking remain in CSS px.
const phone = [1, .9, .8, .7];
const desktop = [1.5, 1.08, .88, .74];
const pixels = [3_200_000, 2_000_000, 1_350_000, 950_000];

export function drawingScale(width: number, height: number, compact: boolean, limited: boolean, level: RuntimeBudgetLevel) {
  const cap = Math.min(limited ? 1 : Infinity, (compact ? phone : desktop)[level]);
  const budget = Math.min(compact ? 1_100_000 : Infinity, limited ? 1_200_000 : Infinity, pixels[level]);
  return Math.min(cap, Math.sqrt(budget / Math.max(1, width * height)));
}
