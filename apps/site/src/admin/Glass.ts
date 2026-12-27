import { useEffect, type RefObject } from "react";

// Move one small highlight on the pointed surface; no scene-wide repaint,
// layout measurements on movement or React state updates on every frame.
export function useGlass(stage: RefObject<HTMLDivElement>, enabled: boolean) {
  useEffect(() => {
    const host = stage.current;
    if (!host || !enabled) return;
    let surface: HTMLElement | null = null,
      rect: DOMRect | null = null,
      frame = 0,
      x = 0,
      y = 0;
    const clear = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      surface?.removeAttribute("data-shine");
      surface = null;
    };
    const render = () => {
      frame = 0;
      if (!surface || !rect) return;
      surface.style.setProperty("--shine-x", Math.round(x - rect.left) + "px");
      surface.style.setProperty("--shine-y", Math.round(y - rect.top) + "px");
      surface.setAttribute("data-shine", "");
    };
    const track = (event: PointerEvent) => {
      if (!event.isPrimary || !(event.target instanceof Element)) return;
      const tile = event.target.closest<HTMLElement>(".bcroom-tile");
      if (tile !== surface) {
        clear();
        if (!tile || !host.contains(tile)) return;
        surface = tile;
        rect = tile.getBoundingClientRect();
      }
      if (!surface) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(render);
    };
    const release = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clear();
    };
    host.addEventListener("pointermove", track);
    host.addEventListener("pointerdown", track);
    host.addEventListener("pointerleave", clear);
    host.addEventListener("pointercancel", clear);
    host.addEventListener("pointerup", release);
    host.addEventListener("scroll", clear);
    window.addEventListener("resize", clear);
    return () => {
      clear();
      host.removeEventListener("pointermove", track);
      host.removeEventListener("pointerdown", track);
      host.removeEventListener("pointerleave", clear);
      host.removeEventListener("pointercancel", clear);
      host.removeEventListener("pointerup", release);
      host.removeEventListener("scroll", clear);
      window.removeEventListener("resize", clear);
    };
  }, [stage, enabled]);
}
