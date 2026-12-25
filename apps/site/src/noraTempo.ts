/**
 * Shorten the approach and the change of hands. Keep the authored timing
 * through the wind-up cue, impact, recoil, glass simulation and handoff.
 * All values are seconds on the player's story clock, not animation frames.
 */
export function noraLeadIn(cursor: number, dt: number, first: number, second: number) {
  if (cursor >= second || dt <= 0) return 0;
  const opening = cursor < first;
  const start = opening ? 0 : first + 0.4;
  const end = (opening ? first : second) - 0.62;
  if (cursor <= start || cursor >= end) return 0;
  const edge = Math.min(1, (cursor - start) / 0.19, (end - cursor) / 0.29);
  const rate = (opening ? 0.48 : 0.32) * edge * edge * (3 - 2 * edge);
  return Math.min(dt * rate, end - cursor);
}
