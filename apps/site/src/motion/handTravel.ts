import type { Orientation } from "./tiltProjection";

export type XYZ = { x: number; y: number; z: number };
export const xyz = (): XYZ => ({ x: 0, y: 0, z: 0 });
const limit = (n: number, max: number) => Math.max(-max, Math.min(max, n));
const rad = Math.PI / 180;
const axes = ["x", "y", "z"] as const;

export function validVector(a: DeviceMotionEventAcceleration | null | undefined): a is XYZ {
  return !!a && Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(a.z);
}

/** The phone may report either proper or gravitational acceleration at rest.
 * Measure its convention instead of assuming an OS from the user agent. */
export function accelerationSign(total: XYZ, pose: Orientation | undefined, angle: number) {
  const b = (pose?.beta ?? 0) * rad, g = (pose?.gamma ?? 0) * rad;
  const horizontal = total.y * Math.cos(angle * rad) + total.x * Math.sin(angle * rad);
  const up = pose
    ? (total.z * Math.cos(g) - total.x * Math.sin(g)) * Math.cos(b) + total.y * Math.sin(b)
    : Math.abs(horizontal) > 4 ? horizontal : total.z;
  return up < 0 ? -1 : 1;
}

/** Rotate a gravity-free sample from the moving handset to the original grip.
 * DeviceOrientation uses intrinsic Z X' Y'' angles. Output is in screen axes
 * at calibration, with +Y up and +Z towards the user. No compass is needed. */
export function toGrip(
  out: XYZ, a: XYZ, origin: Orientation | undefined, pose: Orientation | undefined,
  angle: number, sign: number
) {
  let { x, y, z } = a;
  if (origin && pose) {
    const yaw = ((pose.alpha ?? 0) - (origin.alpha ?? 0)) * rad;
    const b = pose.beta * rad, g = pose.gamma * rad;
    const b0 = origin.beta * rad, g0 = origin.gamma * rad;
    const rx = Math.cos(g)*x + Math.sin(g)*z;
    const rz = -Math.sin(g)*x + Math.cos(g)*z;
    const py = Math.cos(b)*y - Math.sin(b)*rz;
    const pz = Math.sin(b)*y + Math.cos(b)*rz;
    const dx = Math.cos(yaw)*rx - Math.sin(yaw)*py;
    const dy = Math.sin(yaw)*rx + Math.cos(yaw)*py;
    const dz = -Math.sin(b0)*dy + Math.cos(b0)*pz;
    x = Math.cos(g0)*dx - Math.sin(g0)*dz;
    y = Math.cos(b0)*dy + Math.sin(b0)*pz;
    z = Math.sin(g0)*dx + Math.cos(g0)*dz;
  }
  const c = Math.cos(angle * rad), s = Math.sin(angle * rad);
  out.x = sign * (c*x - s*y);
  out.y = sign * (s*x + c*y);
  out.z = sign * z;
  return out;
}

/** Short rest-to-rest translation estimate, in metres. Never integrates
 * continuously around a room. Standstill closes a stroke and freezes its
 * endpoint, a gap or violent shake discards the unfinished stroke. */
export class HandTravel {
  readonly position = xyz();
  private readonly anchor = xyz();
  private readonly bias = xyz();
  private readonly velocity = xyz();
  private readonly filtered = xyz();
  private readonly path = xyz();
  private readonly lead = xyz();
  private variance = 0;
  private onset = .18;
  private calibrated = 0;
  private last = -1;
  private duration = 0;
  private quiet = 0;
  private speedPeak = 0;
  private interrupted = 0;

  get ready() { return this.calibrated >= .3; }

  reset() {
    this.calibrated = 0;
    this.last = -1;
    this.interrupted = 0;
    this.zero();
  }

  zero() {
    for (const i of axes) this.anchor[i] = 0;
    this.stop();
  }

  private stop() {
    for (const i of axes) {
      this.position[i] = this.anchor[i];
      this.velocity[i] = this.path[i] = this.filtered[i] = this.lead[i] = 0;
    }
    this.duration = this.speedPeak = this.quiet = 0;
  }

  sample(t: number, a: XYZ, spin: number) {
    if (!validVector(a) || !Number.isFinite(t) || !Number.isFinite(spin)) return false;
    if (this.last >= 0 && t <= this.last) return false;
    const dt = this.last < 0 ? 0 : (t - this.last) / 1000;
    this.last = t;
    const force = Math.hypot(a.x, a.y, a.z);
    if (!this.ready) {
      if (dt > .16 || force > .48 || spin > 18) {
        this.calibrated = 0;
        return false;
      }
      if (dt) {
        if (!this.calibrated) this.variance = 0;
        this.calibrated += dt;
        for (const i of axes) {
          const diff = a[i] - this.bias[i];
          this.bias[i] += diff * dt / this.calibrated;
          this.variance += diff * (a[i] - this.bias[i]) * dt;
        }
        if (this.ready) {
          const noise = Math.sqrt(Math.max(0, this.variance / (3 * this.calibrated)));
          this.onset = Math.max(.145, Math.min(.46, noise * 3.4));
        }
      }
      return false;
    }
    if (!dt || dt > .16 || force > 36 || spin > 155) {
      const moved = this.duration > 0;
      this.stop();
      this.interrupted = .14;
      return moved;
    }
    if (this.interrupted > 0) {
      // The tail of an interrupted move must not start an opposite move.
      this.interrupted = force < .5 && spin < 30 ? this.interrupted - dt : .14;
      return false;
    }
    const alpha = -Math.expm1(-dt / .023);
    let peak = 0;
    for (const i of axes) {
      const linear = a[i] - this.bias[i];
      this.filtered[i] += (linear - this.filtered[i]) * alpha;
      peak = Math.max(peak, Math.abs(this.filtered[i]));
    }
    if (!this.duration && peak < this.onset + Math.min(.36, spin * .004)) {
      // Keep a short lead-in so the soft beginning of a slow move is
      // represented in the velocity estimate once it clears the noise floor.
      const decay = Math.exp(-dt / .065);
      for (const i of axes) {
        this.bias[i] += (a[i] - this.bias[i]) * dt * .48;
        this.lead[i] = this.lead[i] * decay + this.filtered[i] * dt;
      }
      return false;
    }
    if (!this.duration) {
      for (const i of axes) this.velocity[i] = this.lead[i];
    }
    this.duration += dt;
    this.quiet = peak < Math.max(.11, this.onset * .72) ? this.quiet + dt : 0;
    let speed = 0;
    for (const i of axes) {
      const dv = this.filtered[i] * dt;
      this.path[i] += (this.velocity[i] + .5 * dv) * dt;
      this.velocity[i] += dv;
      speed = Math.max(speed, Math.abs(this.velocity[i]));
      this.position[i] = this.anchor[i] + this.path[i];
    }
    this.speedPeak = Math.max(this.speedPeak, speed);
    // An interval at constant speed can also read zero acceleration.
    // Wait for the opposing braking impulse before accepting a stop.
    if (this.quiet > .13 && speed < .05 + this.speedPeak * .28) {
      for (const i of axes) {
        // Both endpoint velocities are zero. Remove the linear drift
        // accumulated over this stroke only, preserving earlier travel.
        const distance = this.path[i] - this.velocity[i] * this.duration * .5;
        if (Math.abs(distance) > .004) this.anchor[i] = limit(this.anchor[i] + distance, i === "x" ? .26 : .19);
        if (Math.abs(this.anchor[i]) < .01) this.anchor[i] = 0;
      }
      this.stop();
    } else if (this.duration > 2.6 || this.quiet > 1.2) {
      this.stop();
    }
    return true;
  }
}
