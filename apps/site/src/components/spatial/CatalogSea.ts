import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { daylight, minimalMotion, observeDaylight } from "../../appearance/daylight";
import { readDeviceCapabilities } from "../../experience/quality/DeviceCapabilities";
import { disposeModel } from "../platform/crownModel";
import { SpatialFlight } from "./SpatialFlight";
import { studioZ } from "./SpatialPortrait";

// Same water, lighting and displacement field as the flight on the front page.
// Only the visible lower part of the page gets a drawing buffer.
export function mountCatalogSea(canvas: HTMLCanvasElement, initial: number, playing: boolean) {
  const stage = canvas.parentElement!;
  const context = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const camera = new PerspectiveCamera(42, 1, 0.1, 240);
  const flight = new SpatialFlight();
  const scene = new Scene();
  scene.add(flight);
  const abort = new AbortController();
  const signal = abort.signal;
  const device = readDeviceCapabilities();
  const conserve = device.saveData || (device.memory ?? 8) <= 2 || device.cores <= 2;
  let still = minimalMotion();
  let visible = false,
    last = 0,
    clock = 0,
    raf = 0,
    compact = false;
  let index = initial,
    previous = index,
    goal = index,
    travel = 1;
  const stops = Array.from({ length: Math.max(2, initial + 1) }, (_, i) => i);
  const awake = () => visible && !document.hidden && !signal.aborted && !context.isContextLost();
  function schedule() {
    if (!raf && awake()) raf = requestAnimationFrame(draw);
  }
  function visibilityChanged() {
    if (awake()) return schedule();
    cancelAnimationFrame(raf);
    raf = last = 0;
  }
  // Keep the last ocean frame behind the menu. Resize and restore can still draw once.
  const menuOpen = () => document.documentElement.hasAttribute("data-bc-corner-open");
  function motionChanged() {
    still = minimalMotion();
    if (!menuOpen()) schedule();
  }
  function draw(now: number) {
    raf = 0;
    if (!awake()) return;
    const gap = now - last;
    if (!still && last && gap < (compact ? 32 : 24) && travel === 1 && !flight.ocean.responding) {
      schedule();
      return;
    }
    const dt = last ? Math.min(0.055, gap / 1000) : 0;
    last = now;
    if (!still) clock += dt;
    travel = still ? 1 : Math.min(1, travel + dt * 1.05);
    index = previous + (goal - previous) * travel * travel * (3 - 2 * travel);
    camera.position.set(5.8 - 0.7 * index, 0.56 - 0.22 * index, studioZ - 24 - index * 3);
    camera.lookAt(5.25 - 0.44 * index, 0.12 - 0.22 * index, camera.position.z - 10);
    camera.updateMatrixWorld();
    flight.setDaylight(daylight());
    flight.update(camera, clock, -1, 0, index, stops, still, compact);
    renderer.render(scene, camera);
    // Leave the last frame on screen during playback or data saving. Direct
    // interaction still runs until the camera and spray have settled.
    if (!still && !menuOpen() && (travel < 1 || flight.ocean.responding || (!playing && !conserve))) schedule();
    else last = 0;
  }
  let bufferWidth = 0, bufferHeight = 0;
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    compact = w < 800;
    const ratio = Math.min(devicePixelRatio, compact ? 1.55 : 1.2, Math.sqrt(1350000 / (w * h)));
    // The initial ResizeObserver notification often repeats the synchronous
    // mount size. Reassigning canvas.width even to itself resets its buffer.
    if (w === bufferWidth && h === bufferHeight && ratio === renderer.getPixelRatio()) return;
    bufferWidth = w;
    bufferHeight = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setDrawingBufferSize(w, h, ratio);
    schedule();
  }
  function touch(e: PointerEvent) {
    if (still || !awake() || (e.target as Element).closest("button,a,input,select,video")) return;
    const r = canvas.getBoundingClientRect();
    if (e.clientY < r.top + r.height * 0.4) return;
    const hit = flight.ocean.contact(
      camera,
      (2 * (e.clientX - r.left)) / r.width - 1,
      1 - (2 * (e.clientY - r.top)) / r.height,
      e.type === "pointerdown",
      !!e.buttons
    );
    if (hit) schedule();
  }
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibilityChanged();
  });
  ro.observe(canvas);
  io.observe(canvas);
  resize();
  const off = observeDaylight(schedule);
  const prefs = new MutationObserver(motionChanged);
  prefs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduced-motion", "data-bc-corner-open"] });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", motionChanged, { signal });
  stage.addEventListener("pointerdown", touch, { passive: true, signal });
  stage.addEventListener("pointermove", touch, { passive: true, signal });
  canvas.addEventListener("webglcontextrestored", () => {
    bufferWidth = 0;
    resize();
  }, { signal });
  document.addEventListener("visibilitychange", visibilityChanged, { signal });
  return {
    update(next: number, playback: boolean) {
      if (playing && !playback && !still) schedule();
      playing = playback;
      if (goal === next) return;
      while (stops.length <= next) stops.push(stops.length);
      previous = index;
      goal = next;
      travel = 0;
      schedule();
    },
    dispose() {
      abort.abort();
      off();
      io.disconnect();
      ro.disconnect();
      prefs.disconnect();
      cancelAnimationFrame(raf);
      flight.dispose();
      disposeModel(scene);
      scene.clear();
      renderer.dispose();
    }
  };
}
