import { getTilt } from "./motion/deviceTilt";
import { mountTiltControl } from "./motion/tiltControl";
import { mountSwitch } from "./appearance/switch";
import { daylight } from "./appearance/daylight";
import { playerURL } from "./noraAssets";
import { noraLeadIn } from "./noraTempo";
import introStyleUrl from "./appearance/intro.css?url";

/** One intro per fresh home entry. The avatar and its renderer stay out of the app bundle. */
type Player = {
  mount: (
    parent: HTMLElement,
    options: {
      embedded: boolean;
      autoplay: boolean;
      daylight: () => number;
      getTilt: typeof getTilt;
      leadIn: typeof noraLeadIn;
      onReady: (playing: boolean) => void;
      onTracking: () => void;
      onReveal: () => void;
      onEnd: () => void;
    }
  ) => { finish: () => void; host: HTMLElement };
};

export type IntroDestination = { path: "/sites/" | "/games/"; release: () => void };
export const INTRO_DESTINATION = "blackcrown:intro-destination";

// Mount with the existing intro controls so pointer handling, focus trapping,
// safe areas and the avatar's glass hits remain owned by the original player.
function connectIntro(host: HTMLElement, release: () => void, signal: AbortSignal) {
  const header = host.shadowRoot?.querySelector("header");
  const skip = header?.querySelector("button.skip");
  if (!header || !skip) return;
  const style = document.createElement("style");
  style.textContent = `
    header .collections{display:flex;align-items:center;gap:32px;margin:auto}
    header button:hover{color:#e8ddff}
    header .collections button,header .skip{white-space:nowrap}
    @media(max-width:620px){.collections button:first-child{display:none}header .collections{margin-left:auto;margin-right:clamp(13px,5vw,28px)}}
    @media(max-width:375px){header .collections{margin-right:11px}header .collections button{font-size:13px}header .mark{font-size:11px;gap:6px}header .mark svg{width:23px}}
    @media(max-width:335px){header .mark{font-size:10px}header .collections{margin-right:6px}header button.skip{gap:4px;font-size:12px}}
  `;
  host.toggleAttribute("data-quiet", document.documentElement.dataset.reducedMotion === "1");
  const sheet = document.createElement("link");
  sheet.rel = "stylesheet";
  sheet.href = introStyleUrl;
  host.shadowRoot?.append(sheet);
  const dial = document.createElement("button");
  signal.addEventListener("abort", mountSwitch(dial), { once: true });
  header.insertBefore(dial, skip);
  const group = document.createElement("nav");
  group.className = "collections";
  group.setAttribute("aria-label", "Разделы BLACKCROWN");
  for (const [label, path] of [
    ["Игры", "/games/"],
    ["Сайты", "/sites/"]
  ] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener(
      "click",
      () => {
        const event = new CustomEvent<IntroDestination>(INTRO_DESTINATION, {
          cancelable: true,
          detail: { path, release }
        });
        if (window.dispatchEvent(event)) {
          release();
          window.location.assign(path);
        }
      },
      { signal }
    );
    group.append(button);
  }
  header.prepend(style);
  header.insertBefore(group, skip);
  const tilt = document.createElement("div");
  tilt.className = "bcTilt";
  header.after(tilt);
  const detach = mountTiltControl(tilt, host, true);
  if (detach) signal.addEventListener("abort", detach, { once: true });
}

let covered = false;
let waitingForPlayer = false;
let striking = false;
export const isNoraStriking = () => striking;
export const canStartAtrium = () => !waitingForPlayer;
const coverChanges = new EventTarget();
export const isAtriumCovered = () => covered;
export function observeAtriumCover(notify: () => void) {
  coverChanges.addEventListener("change", notify);
  return () => coverChanges.removeEventListener("change", notify);
}

function isFreshHome() {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  return (
    location.pathname === "/" &&
    !location.hash &&
    !location.search &&
    nav?.type !== "back_forward" &&
    !(history.state?.blackcrownSpatialReturn?.scrollY > 8) &&
    Math.abs(scrollY) <= 8 &&
    !document.querySelector("dialog[open]")
  );
}

export function startNoraIntro(replay = false) {
  const eligible = () =>
    replay
      ? (location.pathname === "/" || location.pathname === "/spatial-preview") &&
        Math.abs(scrollY) <= 8 &&
        !document.querySelector("dialog[open]")
      : isFreshHome();
  const root = document.getElementById("root");
  if (
    !root ||
    !eligible() ||
    root.inert ||
    document.querySelector("bc-breach") ||
    typeof ResizeObserver === "undefined" ||
    !("inert" in HTMLElement.prototype)
  )
    return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let player: ReturnType<Player["mount"]> | undefined;
  const visibility = root.style.visibility;
  root.inert = true;
  root.style.visibility = "hidden";
  let revealedAt = 0;
  covered = true;
  waitingForPlayer = true;
  coverChanges.dispatchEvent(new Event("change"));
  // On a fresh visit let Nora present the first pose before asking for a
  // second model, shader warm-up and context. Skip/error always bypass this wait.
  const tracking = () => {
    if (!striking || signal.aborted) return;
    striking = false;
    coverChanges.dispatchEvent(new Event("change"));
  };
  const ready = (playing: boolean) => {
    if (signal.aborted || !waitingForPlayer) return;
    striking = playing;
    const timer = window.setTimeout(() => {
      if (!signal.aborted && waitingForPlayer) {
        waitingForPlayer = false;
        coverChanges.dispatchEvent(new Event("change"));
      }
    }, 150);
    signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
  };
  // Release the render loop as the avatar dissolves, before the skull becomes visible.
  const reveal = () => {
    if (!covered) return;
    revealedAt = performance.now();
    covered = false;
    striking = false;
    waitingForPlayer = false;
    coverChanges.dispatchEvent(new Event("change"));
  };
  const release = () => {
    if (signal.aborted) return;
    listeners.abort();
    clearTimeout(watch);
    root.style.visibility = visibility;
    root.inert = false;
    reveal();
    window.dispatchEvent(
      new CustomEvent("blackcrown:breach-end", { detail: { transfer: performance.now() - revealedAt > 500 } })
    );
  };
  const exit = () => {
    try {
      player?.finish();
    } finally {
      release();
    }
  };
  // A blocked import must not lock the homepage or mount over later navigation.
  let watch = window.setTimeout(exit, 2400);
  for (const name of ["popstate", "hashchange", "pagehide"]) {
    window.addEventListener(name, exit, { signal });
  }
  window.addEventListener(
    "scroll",
    () => {
      if (Math.abs(scrollY) > 8) exit();
    },
    { signal, passive: true }
  );
  window.addEventListener(
    "keydown",
    (event) => {
      if (
        event.key === "Escape" ||
        event.key === "/" ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")
      )
        exit();
    },
    { signal, capture: true }
  );

  // Warm this isolated stylesheet in parallel with the player import.
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "style";
  link.href = introStyleUrl;
  document.head.append(link);
  signal.addEventListener("abort", () => link.remove(), { once: true });

  const load: Promise<Player> = import(/* @vite-ignore */ new URL(playerURL, location.origin).href);
  load
    .then(({ mount }) => {
      if (signal.aborted) return;
      if (!eligible() || !root.isConnected) return release();
      player = mount(document.body, {
        embedded: true,
        daylight,
        getTilt,
        autoplay: document.documentElement.dataset.reducedMotion !== "1",
        onReady: ready,
        onTracking: tracking,
        leadIn: noraLeadIn,
        onReveal: reveal,
        onEnd: release
      });
      connectIntro(player.host, exit, signal);
      root.style.visibility = visibility;
      clearTimeout(watch);
      watch = window.setTimeout(() => {
        if (!player?.host.dataset.mode) exit();
      }, 12000);
    })
    .catch(() => {
      if (signal.aborted) return;
      document.querySelector("bc-breach")?.remove();
      release();
    });
}
