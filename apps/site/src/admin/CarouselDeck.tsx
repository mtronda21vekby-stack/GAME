import React, { useRef, useState } from "react";
import { type Project } from "../studio/model";
import { cycle } from "./model";

// Only use the full-bleed artwork for the original built-in template.
// An uploaded cover always wins over local art.
export function artwork(item: Project) {
  return item.id === "forma" && item.cover === "/studio/images/forma.webp"
    ? "/studio/forma/room1.webp"
    : item.cover;
}

type DeckProps = {
  items: Project[];
  index: number;
  show: (i: number) => void;
};
export function Deck({ items, index, show }: DeckProps) {
  const count = items.length;
  if (!count) return <span />;
  const order = [0, 1, -1].slice(0, count).map((step) => cycle(index + step, count));
  // Keep cards keyed by project so that switching slides moves the same objects.
  return (
    <div className="bcroom-deck" role="group" aria-label="Выбор обложки">
      {order.map((i, slot) => {
        const project = items[i];
        return (
          <button
            key={project.id}
            className="bcroom-print"
            data-place={slot}
            aria-label={slot === 0 && count > 1 ? "Следующая обложка" : "Показать " + project.title}
            aria-current={slot === 0 ? "true" : undefined}
            onClick={() => show(slot === 0 ? cycle(index + 1, count) : i)}
            disabled={count === 1}
          >
            <span>
              <img
                src={artwork(project)}
                alt=""
                data-art={project.cover === "/studio/images/phase.webp" ? "phase" : undefined}
                draggable={false}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function useCoverDrag<T extends HTMLElement = HTMLDivElement>(
  enabled: boolean,
  onStep: (step: number) => void
) {
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; width: number } | null>(null);
  function finish(e: React.PointerEvent<T>, cancel: boolean) {
    const point = drag.current;
    if (!point || point.id !== e.pointerId) return;
    const dx = e.clientX - point.x,
      dy = e.clientY - point.y;
    moved.current ||= cancel || Math.hypot(dx, dy) > 7;
    drag.current = null;
    setDragging(false);
    e.currentTarget.style.removeProperty("--shift");
    if (
      !cancel &&
      enabled &&
      Math.abs(dx) > Math.min(42, point.width * 0.26) &&
      Math.abs(dx) > Math.abs(dy) * 1.4
    )
      onStep(dx < 0 ? 1 : -1);
  }
  return {
    dragging,
    moved,
    handlers: {
      onPointerDown(e: React.PointerEvent<T>) {
        if (!enabled || !e.isPrimary || e.button !== 0) return;
        moved.current = false;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, width: e.currentTarget.offsetWidth };
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {
          // Some WebViews discard the pointer before capture while starting native panning.
          if (!(err instanceof DOMException) || err.name !== "NotFoundError") throw err;
        }
        setDragging(true);
      },
      onPointerMove(e: React.PointerEvent<T>) {
        const point = drag.current;
        if (!point || e.pointerId !== point.id) return;
        moved.current ||= Math.hypot(e.clientX - point.x, e.clientY - point.y) > 7;
        const dx = (e.clientX - point.x) / point.width;
        e.currentTarget.dataset.slideTo = dx > 0 ? "prev" : "next";
        e.currentTarget.style.setProperty("--shift", Math.max(-78, Math.min(78, dx * 88)) + "%");
      },
      onPointerUp: (e: React.PointerEvent<T>) => finish(e, false),
      onPointerCancel: (e: React.PointerEvent<T>) => finish(e, true),
      onLostPointerCapture: (e: React.PointerEvent<T>) => finish(e, true),
    },
  };
}
