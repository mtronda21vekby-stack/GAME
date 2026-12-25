import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { daylight, minimalMotion, observeDaylight } from "../../appearance/daylight";
import { disposeModel } from "../platform/crownModel";
import { SpatialFlight } from "./SpatialFlight";
import { studioZ } from "./SpatialPortrait";

// Same water, lighting and displacement field as the flight on the front page.
// Only the visible lower part of the page gets a drawing buffer.
export function mountCatalogSea(canvas: HTMLCanvasElement, initial: number) {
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
  function draw(now: number) {
    raf = 0;
    if (!awake()) return;
    const still = minimalMotion();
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
    if (!still) schedule();
  }
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    compact = w < 800;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.55 : 1.2, Math.sqrt(1350000 / (w * h))));
    renderer.setSize(w, h, false);
    schedule();
  }
  function touch(e: PointerEvent) {
    if (!awake() || minimalMotion() || (e.target as Element).closest("button,a,input,select,video")) return;
    const r = canvas.getBoundingClientRect();
    if (e.clientY < r.top + r.height * 0.4) return;
    flight.ocean.contact(
      camera,
      (2 * (e.clientX - r.left)) / r.width - 1,
      1 - (2 * (e.clientY - r.top)) / r.height,
      e.type === "pointerdown",
      !!e.buttons
    );
  }
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  ro.observe(canvas);
  io.observe(canvas);
  resize();
  const off = observeDaylight(schedule);
  const prefs = new MutationObserver(schedule);
  prefs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduced-motion"] });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", schedule, { signal });
  stage.addEventListener("pointerdown", touch, { passive: true, signal });
  stage.addEventListener("pointermove", touch, { passive: true, signal });
  canvas.addEventListener("webglcontextrestored", resize, { signal });
  document.addEventListener("visibilitychange", schedule, { signal });
  return {
    select(next: number) {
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
