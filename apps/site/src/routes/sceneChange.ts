import { prefersStaticPlatform } from "../components/platform/usePlatformParallax";

type Transition = { finished: Promise<void>; ready: Promise<void>; skipTransition: () => void };
type CinematicDocument = { startViewTransition?: (fn: () => Promise<void>) => Transition };
let active: Transition | undefined;
let sequence = 0;

function afterRender(id: number): Promise<void> {
  return new Promise((resolve) => {
    const until = performance.now() + 480;
    const poll = () => {
      if (
        id !== sequence ||
        document.hidden ||
        !document.querySelector(".bcRouteFallback") ||
        performance.now() > until
      )
        resolve();
      else requestAnimationFrame(poll);
    };
    poll();
    window.setTimeout(resolve, 510);
  });
}

// Keep the outgoing frame until React has committed the lazy page. A newer
// navigation always owns the next snapshot, even during a reversed swipe.
export function sceneChange(commit: () => void, back = false, matchPrint = false) {
  const id = ++sequence;
  active?.skipTransition();
  active = undefined;
  const root = document.documentElement;
  delete root.dataset.bcTurn;
  delete root.dataset.bcPrint;
  const doc = document as CinematicDocument;
  if (
    !doc.startViewTransition ||
    document.hidden ||
    prefersStaticPlatform(matchMedia("(prefers-reduced-motion: reduce)")) ||
    document.querySelector(".spatialMotionToggle[aria-pressed=true]")
  ) {
    commit();
    return;
  }
  root.dataset.bcTurn = back ? "back" : "forward";
  if (matchPrint) root.dataset.bcPrint = "1";
  let committed = false;
  function clear() {
    if (id !== sequence) return;
    delete root.dataset.bcTurn;
    delete root.dataset.bcPrint;
    active = undefined;
  }
  try {
    active = doc.startViewTransition(async () => {
      if (id !== sequence) return;
      committed = true;
      commit();
      await afterRender(id);
    });
    active.ready.catch(() => {});
    active.finished.then(clear, clear);
  } catch {
    clear();
    if (!committed) commit();
  }
}
