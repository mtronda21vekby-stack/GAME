import { frameLoop } from "../experience/core/FrameLoop";
import { projectTilt, type Orientation, type ViewOffset } from "./tiltProjection";

const offset = { x: 0, y: 0 };
const neutral = { x: 0, y: 0 };
let target: ViewOffset = neutral;
const renderers = new Set<() => void>();
export const getTilt = (): Readonly<ViewOffset> => offset;
export function observeTiltFrame(draw: () => void) {
  renderers.add(draw);
  return () => { renderers.delete(draw); };
}

// Both renderers sample one smoothed vector. No RAF is left behind at rest.
let frame = 0, last = 0;
function tick(now: number) {
  frame = 0;
  const dt = last ? Math.min(50, now - last) : 16;
  const weight = -Math.expm1(-dt / 76);
  const dx = target.x - offset.x, dy = target.y - offset.y;
  if (dx * dx + dy * dy < .000001) {
    last = 0;
    Object.assign(offset, target);
  } else {
    offset.x += dx * weight;
    offset.y += dy * weight;
    last = now;
    frame = frameLoop.request(tick, "phone-tilt");
  }
  renderers.forEach(draw => draw());
}
function aim(next: ViewOffset) {
  const dx = next.x - target.x, dy = next.y - target.y;
  if ((next.x || next.y) && dx * dx + dy * dy < .00004) return;
  if (!dx && !dy) return;
  target = next;
  if (!frame) frame = frameLoop.request(tick, "phone-tilt");
}
function settle() {
  if (frame) frameLoop.cancel(frame);
  frame = last = 0;
  target = neutral;
  if (!offset.x && !offset.y) return;
  Object.assign(offset, neutral);
  renderers.forEach(draw => draw());
}

type Phase = "off" | "asking" | "calibrating" | "on" | "denied" | "unavailable";
type TiltOwner = { intro: boolean; available: () => boolean; paint: (phase: Phase) => void };
const owners = new Set<TiltOwner>();
let phase: Phase = "off";
let epoch = 0, watchdog = 0, notice = 0, rotation = 0, angle = 0;
let listening = false, away = false;
let origin: Orientation | undefined, latest: Orientation | undefined;
function setPhase(next: Phase) {
  phase = next;
  owners.forEach(o => o.paint(phase));
}
function screenAngle() {
  return window.screen.orientation?.angle ?? window.orientation ?? 0;
}
function recenter() {
  if (!latest) return false;
  origin = latest;
  aim(neutral);
  return true;
}
function waitForOrigin() {
  if (phase !== "calibrating") setPhase("calibrating");
  clearTimeout(watchdog);
  watchdog = window.setTimeout(() => { if (!origin) fail("unavailable"); }, 4000);
}
function rotate() {
  angle = screenAngle();
  origin = latest = undefined;
  aim(neutral);
  waitForOrigin();
  // iOS may deliver one last sample in the old axes during rotation.
  clearTimeout(rotation);
  rotation = window.setTimeout(() => { rotation = 0; }, 240);
}
function sample(event: DeviceOrientationEvent) {
  if (angle !== screenAngle()) rotate();
  const { alpha, beta, gamma } = event;
  if (rotation || beta === null || gamma === null || !Number.isFinite(beta) || !Number.isFinite(gamma)) return;
  latest = { alpha: Number.isFinite(alpha) ? alpha : null, beta, gamma };
  if (!origin || (latest.alpha === null) !== (origin.alpha === null)) {
    recenter();
    clearTimeout(watchdog);
    if (phase !== "on") setPhase("on");
    return;
  }
  aim(projectTilt(origin, latest, angle));
}

function disconnect() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("deviceorientation", sample);
  window.removeEventListener("orientationchange", rotate);
  screen.orientation?.removeEventListener?.("change", rotate);
  clearTimeout(watchdog);
  clearTimeout(rotation);
  rotation = 0;
  origin = latest = undefined;
}
export function disableTilt(immediate = false) {
  ++epoch;
  disconnect();
  clearTimeout(notice);
  if (immediate) settle();
  else aim(neutral);
  setPhase("off");
}
function fail(reason: "denied" | "unavailable") {
  disableTilt();
  setPhase(reason);
  notice = window.setTimeout(() => setPhase("off"), 4000);
}
function sync() {
  const owner = [...owners].find(o => o.intro) ?? owners.values().next().value;
  if (!owner || document.hidden || away || !owner.available()) {
    disconnect();
    settle();
    return;
  }
  if (listening || (phase !== "calibrating" && phase !== "on")) return;
  listening = true;
  angle = screenAngle();
  window.addEventListener("deviceorientation", sample, { passive: true });
  window.addEventListener("orientationchange", rotate);
  screen.orientation?.addEventListener?.("change", rotate);
  waitForOrigin();
}

/** Only called synchronously by the explicit button press. */
export async function toggleTilt() {
  if (phase === "on" || phase === "calibrating" || phase === "asking") {
    disableTilt();
    return;
  }
  clearTimeout(notice);
  const api = window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
    requestPermission?: () => Promise<"granted" | "denied">;
  };
  if (!window.isSecureContext || !api) return fail("unavailable");
  const ticket = ++epoch;
  try {
    if (typeof api.requestPermission === "function") {
      setPhase("asking");
      const response = await api.requestPermission();
      if (epoch !== ticket) return;
      if (response !== "granted") return fail("denied");
    }
    setPhase("calibrating");
    sync();
  } catch {
    if (epoch === ticket) fail("denied");
  }
}

function leave() { away = true; sync(); }
function resume() { away = false; sync(); }
export function attachTilt(owner: TiltOwner) {
  owners.add(owner);
  if (owners.size === 1) {
    away = false;
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", resume);
  }
  owner.paint(phase);
  sync();
  return {
    center: recenter,
    refresh: sync,
    remove() {
      owners.delete(owner);
      if (owners.size) return sync();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", resume);
      disableTilt(true);
    }
  };
}
