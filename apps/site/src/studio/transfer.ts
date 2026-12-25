// One reversible scroll coordinate for the physical sheet and the HTML controls.
export function interval(value: number, a: number, b: number) {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function exposureAt(travel: number) {
  return {
    metal: 1 - interval(travel, 0.79, 0.93),
    shape: interval(travel, 0.02, 0.72),
    print: interval(travel, 0.16, 0.77),
    lab: 1 - interval(travel, 0.11, 0.32),
    title: interval(travel, 0.32, 0.615),
    stack: interval(travel, 0.825, 1),
    html: interval(travel, 0.7, 0.822)
  };
}
