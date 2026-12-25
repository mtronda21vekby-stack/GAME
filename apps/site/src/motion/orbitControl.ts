import { accelerationSign, HandTravel, toGrip, validVector, xyz } from "./handTravel";
import { clampAxis, homeOrbit, turnTravel, type OrbitPose } from "./orbitPose";
import { screenAngle, type Orientation } from "./tiltProjection";

type State = "off" | "asking" | "calibrating" | "on" | "manual";
type Display = (active: boolean, message: string) => void;
type Mover = (pose: OrbitPose, immediate?: boolean) => void;
const guide = "Сдвиньте телефон вбок ↔";
const orbitIcon = `<svg viewBox="0 0 26 24" width="23" height="21" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <circle cx="13" cy="11.5" r="7.7"/><path d="M4 9.6C-2 13.2 4 17 13 17c9 0 15-3.8 9-7.4M9.8 14.6 13 17l-3.2 2.6"/>
</svg>`;

/** Lives only on the opening sculpture. No sensor is read before the
 * button press. The site receives a pose, never the raw motion stream. */
export function mountOrbitControl(
  node: HTMLElement, host: HTMLElement, display: Display, render: Mover
) {
  const stage = host.querySelector<HTMLElement>(".spatialJourney")!;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bcOrbitSwitch";
  button.innerHTML = orbitIcon + '<span><span class="bcOrbitName">Обзор </span>360°</span><i aria-hidden="true"></i>';
  button.setAttribute("aria-label", "Обзор 360° вокруг черепа");
  button.setAttribute("aria-pressed", "false");
  node.querySelector(".bcTiltCenter")!.before(button);
  const travel = new HandTravel();
  const linear = xyz(), pose = homeOrbit();
  let state: State = "off", epoch = 0, timer = 0, rotation = 0;
  let origin: Orientation | undefined, latest: Orientation | undefined;
  let direction = 1, angle = screenAngle(), manual = 0, pageAway = false;
  let drag: { id: number; x: number; y: number; base: number; element: Element; moved: boolean } | undefined;
  let blockClickUntil = 0, showingGuide = false;

  function show(next: State, text: string) {
    state = next;
    node.dataset.orbit = next;
    const active = next !== "off";
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-busy", String(next === "asking" || next === "calibrating"));
    showingGuide = next === "on";
    display(active, text);
  }
  function paint(immediate = false) {
    // The viewer moves right with the handset, or drags the object left.
    const {x, y, z} = travel.position;
    pose.x = clampAxis(manual + turnTravel(x));
    pose.y = clampAxis(y / .155);
    pose.z = clampAxis(-z / .16);
    if (showingGuide && Math.max(Math.abs(pose.x),Math.abs(pose.y),Math.abs(pose.z)) > .065) {
      showingGuide = false;
      display(true, "");
    }
    render(pose, immediate);
  }
  function center(immediate = false) {
    manual = 0;
    origin = latest;
    showingGuide = true;
    travel.zero();
    paint(immediate);
  }
  function stopSensor() {
    clearTimeout(timer);
    clearTimeout(rotation);
    rotation = 0;
    window.removeEventListener("devicemotion", motion);
    window.removeEventListener("deviceorientation", orientation);
    window.removeEventListener("orientationchange", rotate);
    screen.orientation?.removeEventListener?.("change", rotate);
    origin = latest = undefined;
    travel.reset();
  }
  function stopDrag() {
    if (drag?.element.hasPointerCapture(drag.id)) drag.element.releasePointerCapture(drag.id);
    drag = undefined;
  }
  function disable(immediate = false) {
    ++epoch;
    stopSensor();
    stopDrag();
    center(immediate);
    show("off", "");
  }
  function manualOnly(message: string) {
    ++epoch;
    manual = pose.x;
    stopSensor();
    paint();
    show("manual", message + " Проведите по черепу вбок.");
  }
  function calibrate() {
    clearTimeout(timer);
    angle = screenAngle();
    origin = latest = undefined;
    direction = 1;
    travel.reset();
    center();
    show("calibrating", "Держите телефон неподвижно");
    timer = window.setTimeout(() => manualOnly("Нет данных о движении."), 4500);
  }
  function rotate() {
    stopDrag();
    calibrate();
    clearTimeout(rotation);
    rotation = window.setTimeout(() => { rotation = 0; }, 260);
  }
  function orientation(event: DeviceOrientationEvent) {
    const {alpha, beta, gamma} = event;
    if (rotation || beta === null || gamma === null || !Number.isFinite(beta) || !Number.isFinite(gamma)) return;
    latest = { alpha: Number.isFinite(alpha) ? alpha : null, beta, gamma };
    if (!origin || (origin.alpha === null) !== (latest.alpha === null)) origin = latest;
  }
  function motion(event: DeviceMotionEvent) {
    if (angle !== screenAngle()) rotate();
    const a = event.acceleration;
    if (rotation || drag || !validVector(a)) return;
    const total = event.accelerationIncludingGravity;
    if (!travel.ready && validVector(total) && Math.hypot(total.x,total.y,total.z) > 6)
      direction = accelerationSign(total, latest, angle);
    const r = event.rotationRate;
    const spin = r ? Math.hypot(r.alpha ?? 0, r.beta ?? 0, r.gamma ?? 0) : 0;
    toGrip(linear, a, origin, latest, angle, direction);
    const changed = travel.sample(event.timeStamp, linear, spin);
    if (travel.ready && state === "calibrating") {
      clearTimeout(timer);
      show("on", guide);
    }
    if (changed) paint();
  }
  async function enable() {
    const key = ++epoch;
    const api = window.DeviceMotionEvent as typeof DeviceMotionEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    if (!window.isSecureContext || !api) return manualOnly("Датчик недоступен.");
    if (typeof api.requestPermission === "function") {
      show("asking", "Разрешите доступ к движению");
      try {
        // Safari requires the call in the originating tap, before any await.
        const permission = await api.requestPermission();
        if (key !== epoch) return;
        if (permission !== "granted") return manualOnly("Доступ к движению закрыт.");
      } catch {
        if (key === epoch) manualOnly("Доступ к движению закрыт.");
        return;
      }
    }
    calibrate();
    window.addEventListener("devicemotion", motion, { passive: true });
    window.addEventListener("deviceorientation", orientation, { passive: true });
    window.addEventListener("orientationchange", rotate);
    screen.orientation?.addEventListener?.("change", rotate);
  }

  function start(event: PointerEvent) {
    if (state === "off" || state === "asking" || !event.isPrimary || event.button !== 0) return;
    const element = event.target instanceof Element && event.target.closest(".artifactTouch");
    if (!element) return;
    blockClickUntil = 0;
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, base:pose.x, moved:false, element };
  }
  function move(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(delta) < 7) return;
      if (Math.abs(delta) < Math.abs(event.clientY - drag.y)) return stopDrag();
      drag.moved = true;
      // A system edge gesture may already own this pointer.
      try { drag.element.setPointerCapture(drag.id); }
      catch { return stopDrag(); }
      travel.zero();
      display(true, "");
    }
    manual = clampAxis(drag.base - delta / Math.min(280, window.innerWidth * .55));
    paint();
  }
  function end(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) blockClickUntil = performance.now() + 480;
    stopDrag();
  }
  function preventStrike(event: MouseEvent) {
    if (event.detail && performance.now() < blockClickUntil &&
        event.target instanceof Element && event.target.closest(".artifactTouch")) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
  function key(event: KeyboardEvent) {
    if (state === "off") return;
    if (event.key === "Escape") disable();
    else if (event.key === "Home") center();
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      manual = clampAxis(pose.x + (event.key === "ArrowLeft" ? -.125 : .125));
      travel.zero();
      paint();
    } else return;
    event.preventDefault();
  }
  function refresh() {
    const gone = stage.dataset.heroUiHidden === "1";
    button.hidden = gone;
    if (state !== "off" && (gone || node.hidden || document.hidden || pageAway || host.closest("[inert]")))
      disable(node.hidden || document.hidden || pageAway);
  }
  function leave() { pageAway = true; refresh(); }
  function enter() { pageAway = false; refresh(); }

  const watch = new MutationObserver(refresh);
  watch.observe(stage, {attributes:true, attributeFilter:["data-hero-ui-hidden"]});
  const root = host.closest("#root");
  if (root) watch.observe(root, {attributes:true, attributeFilter:["inert"]});
  button.onclick = () => {
    if (state !== "off") disable();
    else if (!button.hidden && !node.hidden) void enable();
  };
  button.onkeydown = key;
  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  stage.addEventListener("pointerdown", start, {signal, passive:true});
  stage.addEventListener("pointermove", move, {signal, passive:true});
  for (const name of ["pointerup","pointercancel","lostpointercapture"] as const)
    window.addEventListener(name, end, {signal, passive:true});
  stage.addEventListener("click", preventStrike, {signal, capture:true});
  document.addEventListener("visibilitychange", refresh, {signal});
  window.addEventListener("pagehide", leave, {signal});
  window.addEventListener("pageshow", enter, {signal});
  refresh();
  return {
    center, refresh,
    remove() {
      watch.disconnect();
      lifecycle.abort();
      if (state !== "off") disable(true);
      button.remove();
    }
  };
}
