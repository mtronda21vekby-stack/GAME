/** One intro per fresh home entry. The avatar and its renderer stay out of the app bundle. */
const playerURL = "/assets/arisa-v5/intro-T7CR6K6I.js";
type Player = {
  mount: (parent: HTMLElement, options: {
    embedded: boolean;
    autoplay: boolean;
    onReveal: () => void;
    onEnd: () => void;
  }) => { finish: () => void; host: HTMLElement };
};

let covered = false;
const coverChanges = new EventTarget();
export const isAtriumCovered = () => covered;
export function observeAtriumCover(notify: () => void) {
  coverChanges.addEventListener("change", notify);
  return () => coverChanges.removeEventListener("change", notify);
}

function isFreshHome() {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  return location.pathname === "/" && !location.hash && !location.search &&
    nav?.type !== "back_forward" && !(history.state?.blackcrownSpatialReturn?.scrollY > 8) &&
    Math.abs(scrollY) <= 8 && !document.querySelector("dialog[open]");
}

export function startArisaIntro() {
  const root = document.getElementById("root");
  if (!root || !isFreshHome() || root.inert || document.querySelector("bc-breach") ||
      typeof ResizeObserver === "undefined" || !("inert" in HTMLElement.prototype)) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let player: ReturnType<Player["mount"]> | undefined;
  const visibility = root.style.visibility;
  root.inert = true;
  root.style.visibility = "hidden";
  covered = true;
  // Release the render loop as the avatar dissolves, before the skull becomes visible.
  const reveal = () => {
    if (!covered) return;
    covered = false;
    coverChanges.dispatchEvent(new Event("change"));
  };
  const release = () => {
    if (signal.aborted) return;
    listeners.abort();
    clearTimeout(watch);
    root.style.visibility = visibility;
    root.inert = false;
    reveal();
    window.dispatchEvent(new CustomEvent("blackcrown:breach-end"));
  };
  const exit = () => {
    try { player?.finish(); }
    finally { release(); }
  };
  // A blocked import must not lock the homepage or mount over later navigation.
  let watch = window.setTimeout(exit, 2400);
  for (const name of ["popstate", "hashchange", "pagehide"]) {
    window.addEventListener(name, exit, { signal });
  }
  window.addEventListener("scroll", () => {
    if (Math.abs(scrollY) > 8) exit();
  }, { signal, passive: true });
  window.addEventListener("keydown", event => {
    if (event.key === "Escape" || event.key === "/" ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) exit();
  }, { signal, capture: true });

  const load: Promise<Player> = import(/* @vite-ignore */ playerURL);
  load.then(({ mount }) => {
    if (signal.aborted) return;
    if (!isFreshHome() || !root.isConnected) return release();
    player = mount(document.body, {
      embedded: true, autoplay: document.documentElement.dataset.reducedMotion !== "1",
      onReveal: reveal, onEnd: release,
    });
    root.style.visibility = visibility;
    clearTimeout(watch);
    watch = window.setTimeout(() => {
      if (!player?.host.dataset.mode) exit();
    }, 12000);
  }).catch(() => {
    if (signal.aborted) return;
    document.querySelector("bc-breach")?.remove();
    release();
  });
}
