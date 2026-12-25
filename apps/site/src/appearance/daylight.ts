/** One exposure for the intro, the installation and the site's native controls. */
const key = "bc.appearance.v1";
export const DAYLIGHT_FRAME = "blackcrown:daylight";
const listeners = new Set<(position: number, day: boolean) => void>();

let day = false;
let position = 0;
let animation = 0;
let endTransition = 0;
let installed = false;

export function daylight() {
  return position;
}

export function isDay() {
  return day;
}

export function minimalMotion() {
  return (
    document.documentElement.dataset.reducedMotion === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function updatePage(light: boolean) {
  const root = document.documentElement;
  const theme = light ? "day" : "night";
  if (root.dataset.bcTheme === theme) return;
  if (!minimalMotion()) {
    root.dataset.bcShifting = "";
    window.clearTimeout(endTransition);
    endTransition = window.setTimeout(() => delete root.dataset.bcShifting, 690);
  }
  root.dataset.bcTheme = theme;
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", light ? "light" : "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f3f2f7" : "#09080e");
}

function present(next: number) {
  position = Math.max(0, Math.min(1, next));
  updatePage(position >= 0.5);
  for (const paint of listeners) paint(position, day);
  window.dispatchEvent(new Event(DAYLIGHT_FRAME));
}

// Direct manipulation is a preview. No preference is stored until release.
export function previewDaylight(value: number) {
  cancelAnimationFrame(animation);
  animation = 0;
  present(minimalMotion() ? Math.round(value) : value);
}

export function settleDaylight(light: boolean, remember = true) {
  cancelAnimationFrame(animation);
  animation = 0;
  day = light;
  if (remember) {
    try {
      localStorage.setItem(key, day ? "day" : "night");
    } catch {
      // The current tab still works in a storage-restricted webview.
    }
  }
  const from = position;
  const distance = Number(day) - from;
  if (Math.abs(distance) < 0.003 || minimalMotion() || document.hidden) {
    present(Number(day));
    return;
  }
  const duration = 185 + 360 * Math.sqrt(Math.abs(distance));
  const start = performance.now();
  const frame = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    // A short wind-up, a fast throw and a long, soft approach to the stop.
    const eased = 1 - (1 - t) ** 4 * (1 + 4 * t);
    present(from + distance * eased);
    animation = t < 1 ? requestAnimationFrame(frame) : 0;
  };
  for (const paint of listeners) paint(position, day);
  animation = requestAnimationFrame(frame);
}

export function observeDaylight(paint: (position: number, day: boolean) => void) {
  listeners.add(paint);
  paint(position, day);
  return () => {
    listeners.delete(paint);
  };
}

export function installDaylight() {
  if (installed) return;
  installed = true;
  day = document.documentElement.dataset.bcTheme === "day";
  position = Number(day);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) settleDaylight(event.newValue === "day", false);
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    try {
      settleDaylight(localStorage.getItem(key) === "day", false);
    } catch {
      /* Keep the in-memory setting. */
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animation) settleDaylight(day, false);
  });
}
