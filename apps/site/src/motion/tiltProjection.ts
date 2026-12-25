/** Local screen axes of the device in the browser's Z, X', Y'' frame.
 * Keeping a reference normal avoids Euler wrap and vertical-handset flips.
 * This is the viewer's ray into the tilted display, not a compass bearing. */
export type Orientation = { alpha: number | null; beta: number; gamma: number };
export type ViewOffset = { x: number; y: number };
const rad = Math.PI / 180;

export function projectTilt(origin: Orientation, pose: Orientation, screenAngle: number): ViewOffset {
  const b0 = origin.beta * rad, g0 = origin.gamma * rad;
  const yaw = origin.alpha === null || pose.alpha === null ? 0 : (origin.alpha - pose.alpha) * rad;
  const b = pose.beta * rad, g = pose.gamma * rad;
  const ux = Math.sin(g0), uy = -Math.sin(b0) * Math.cos(g0), uz = Math.cos(b0) * Math.cos(g0);
  // Transform the calibrated viewing direction into current phone space.
  const x = ux * Math.cos(yaw) - uy * Math.sin(yaw);
  const y = ux * Math.sin(yaw) + uy * Math.cos(yaw);
  const z = uz * Math.cos(b) - y * Math.sin(b);
  const dx = x * Math.cos(g) - z * Math.sin(g);
  const dy = y * Math.cos(b) + uz * Math.sin(b);
  const a = screenAngle * rad;
  const right = dx * Math.cos(a) - dy * Math.sin(a);
  const down = -dx * Math.sin(a) - dy * Math.cos(a);
  const radius = Math.hypot(right, down);
  // About 0.7 degrees of dead travel. Roll off gently before the edge.
  if (radius < .012) return { x: 0, y: 0 };
  const gain = Math.tanh((radius - .012) * 5.1) / radius;
  return { x: right * gain, y: down * gain };
}

/** Some WebKit hosts report an angle relative to a landscape display
 * while their device orientation and gravity still use portrait axes. */
export function screenAngle() {
  const native = window.orientation;
  const orientation = window.screen.orientation;
  if (Number.isFinite(native) && orientation?.type) {
    const portrait = orientation.type.startsWith("portrait");
    if ((native % 180 === 0) === portrait && (orientation.angle % 180 === 0) !== portrait) return native;
  }
  return orientation?.angle ?? native ?? 0;
}
