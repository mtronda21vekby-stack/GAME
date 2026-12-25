import { daylight, isDay, observeDaylight, previewDaylight, settleDaylight } from "./daylight";
import { pixelFace } from "./pixels";

/** Kept as a native button in both DOM trees so the existing tab order and
 * intro focus trap also work with keyboard and assistive technology. */
export function mountSwitch(button: HTMLButtonElement) {
  button.type = "button";
  button.classList.add("bcDial");
  button.setAttribute("role", "switch");
  button.setAttribute("aria-label", "Дневной режим");
  button.innerHTML = `<span class="bcTrack" aria-hidden="true">
    <span class="bcCap">
      <span class="bcSurface">
        <span class="bcRim bcHalo"></span><span class="bcRim bcEmber"></span>
        <span class="bcRim"></span><canvas class="bcPixels"></canvas>
      </span>
    </span>
  </span>`;
  const paint = pixelFace(button.querySelector("canvas")!);
  const off = observeDaylight((p, day) => {
    button.style.setProperty("--dial-travel", p.toFixed(4));
    if (button.getAttribute("aria-checked") !== String(day)) {
      button.setAttribute("aria-checked", String(day));
      button.title = day ? "Включить ночной режим" : "Включить дневной режим";
    }
    paint(p);
  });
  const events = new AbortController();
  const options = { signal: events.signal };
  let gesture:
    | {
        id: number;
        start: number;
        travel: number;
        from: number;
        x: number;
        t: number;
        v: number;
        moved: boolean;
      }
    | undefined;
  let ignoreClick = false;

  button.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0 || gesture) return;
      ignoreClick = false;
      const travel = button.getBoundingClientRect().width * 0.472;
      gesture = {
        id: e.pointerId,
        start: e.clientX,
        from: daylight(),
        travel,
        x: e.clientX,
        t: e.timeStamp,
        moved: false,
        v: 0
      };
      button.setPointerCapture(e.pointerId);
    },
    options
  );

  button.addEventListener(
    "pointermove",
    (e) => {
      const g = gesture;
      if (!g || g.id !== e.pointerId) return;
      e.stopPropagation();
      const dx = e.clientX - g.start;
      if (!g.moved && Math.abs(dx) < 4) return;
      g.moved = true;
      button.dataset.drag = "";
      g.v = (e.clientX - g.x) / Math.max(8, e.timeStamp - g.t);
      g.t = e.timeStamp;
      g.x = e.clientX;
      previewDaylight(g.from + dx / g.travel);
    },
    options
  );

  function finish(e?: PointerEvent) {
    const g = gesture;
    if (!g || (e && e.pointerId !== g.id)) return;
    gesture = undefined;
    delete button.dataset.drag;
    if (!g.moved) return;
    ignoreClick = true;
    if (e?.type !== "pointerup") {
      settleDaylight(isDay(), false);
      return;
    }
    const flick = e.timeStamp - g.t < 80 && Math.abs(g.v) > 0.4;
    settleDaylight(flick ? g.v > 0 : daylight() >= 0.5);
  }
  button.addEventListener("pointerup", finish, options);
  button.addEventListener("pointercancel", finish, options);
  button.addEventListener("lostpointercapture", finish, options);
  window.addEventListener("blur", () => finish(), options);
  button.addEventListener(
    "click",
    (e) => {
      e.stopPropagation();
      if (!ignoreClick || e.detail === 0) settleDaylight(!isDay());
      ignoreClick = false;
    },
    options
  );
  button.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.stopPropagation();
      e.preventDefault();
      settleDaylight(e.key === "ArrowRight");
    },
    options
  );
  return () => {
    events.abort();
    off();
    finish();
    button.replaceChildren();
  };
}
