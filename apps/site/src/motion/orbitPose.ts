/** Bounded, dimensionless controls. x spans a half turn on either side. */
export type OrbitPose = { x: number; y: number; z: number };
export const homeOrbit = (): OrbitPose => ({ x: 0, y: 0, z: 0 });
export const clampAxis = (v: number) => Math.min(1, Math.max(-1, v));
export function turnTravel(metres: number) {
  // Leave a few mm for hand tremor. Preserve precision near the front;
  // ease into the rear view at the limit of a comfortable arm movement.
  const u = Math.min(1, Math.max(0, (Math.abs(metres) - .005) / .225));
  return Math.sign(metres) * u * (.58 + u * (1.84 - 1.42*u));
}
