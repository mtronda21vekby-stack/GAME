import React, { useLayoutEffect, useRef, useState } from "react";
import { labels, type Project } from "../studio/model";
import { Icon } from "./Art";
import { useCoverDrag } from "./CarouselDeck";
import { cycle, destination, projectImage } from "./model";
import "./viewer.css";

type ViewerProps = {
  items: Project[];
  index: number;
  show: (i: number) => void;
  close: () => void;
  motion: boolean;
  origin: DOMRect;
};

export function ProjectViewer({ items, index, show, close, motion, origin }: ViewerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"phone" | "wide" | null>(null);
  const [portrait, setPortrait] = useState(() => matchMedia("(orientation:portrait)").matches);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const item = items[index];
  const phone =
    projectImage(item.phone) && !failed.has(item.phone) && item.phone !== item.cover ? item.phone : null;
  const vertical = !!phone && (mode ? mode === "phone" : portrait);
  const src = vertical && phone ? phone : item.cover;
  const closing = useRef(false);
  function dismiss() {
    if (closing.current) return;
    const node = panel.current;
    if (!motion || !node?.animate) {
      close();
      return;
    }
    closing.current = true;
    const rect = node.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - rect.left - rect.width / 2;
    const dy = origin.top + origin.height / 2 - rect.top - rect.height / 2;
    const scale = Math.min(1, origin.width / rect.width, origin.height / rect.height);
    const back = node.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(${scale})`, opacity: 0 },
      ],
      { duration: 275, fill: "forwards", easing: "cubic-bezier(.42,0,.24,1)" }
    );
    back.onfinish = close;
    back.oncancel = close;
  }
  const step = (delta: number) => {
    if (!closing.current) show(cycle(index + delta, items.length));
  };
  const { dragging, handlers } = useCoverDrag(items.length > 1, step);
  useLayoutEffect(() => {
    const modal = ref.current!;
    const media = matchMedia("(orientation:portrait)");
    const update = () => setPortrait(media.matches);
    media.addEventListener("change", update);
    modal.showModal();
    const target = panel.current!;
    let entrance: Animation | undefined;
    if (motion && target.animate) {
      const rect = target.getBoundingClientRect();
      const tx = origin.left + origin.width / 2 - rect.left - rect.width / 2;
      const ty = origin.top + origin.height / 2 - rect.top - rect.height / 2;
      entrance = target.animate(
        [
          {
            transform:
              "translate(" +
              tx +
              "px," +
              ty +
              "px) scale(" +
              Math.min(1, origin.width / rect.width, origin.height / rect.height) +
              ")",
            opacity: 0.45,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 520, easing: "cubic-bezier(.19,.79,.18,1)" }
      );
    }
    return () => {
      entrance?.cancel();
      media.removeEventListener("change", update);
      modal.close();
    };
  }, [motion, origin]);
  return (
    <dialog
      className="bc-view"
      ref={ref}
      aria-labelledby="bc-view-title"
      data-art={item.id}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onKeyDown={(e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <header>
        <Icon name="crown" size={29} />
        <div aria-live="polite">
          <h2 id="bc-view-title">{item.title}</h2>
          <small>
            {labels[item.kind]} · {item.year}　{index + 1} / {items.length}
          </small>
        </div>
        <button aria-label="Закрыть просмотр" onClick={dismiss}>
          <Icon name="close" size={22} />
        </button>
      </header>
      <div
        className="bc-view-space"
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        <div
          className="bc-view-screen"
          data-vertical={vertical}
          ref={panel}
          data-drag={dragging}
          {...handlers}
        >
          {failed.has(src) ? (
            <p role="status">Обложка недоступна</p>
          ) : (
            <img
              key={src}
              src={src}
              onError={() => setFailed((prev) => new Set(prev).add(src))}
              alt={item.title + (vertical ? " · мобильная обложка" : " · обложка")}
              draggable={false}
            />
          )}
        </div>
      </div>
      <footer>
        <button disabled={items.length < 2} aria-label="Предыдущая обложка" onClick={() => step(-1)}>
          <Icon name="previous" />
        </button>
        <button disabled={items.length < 2} aria-label="Далее по каталогу" onClick={() => step(1)}>
          <Icon name="next" />
        </button>
        {phone && (
          <div role="group" aria-label="Формат обложки" data-vertical={vertical}>
            <button
              aria-pressed={!vertical}
              title="Широкий кадр"
              aria-label="Широкий кадр"
              onClick={() => setMode("wide")}
            >
              <Icon name="desktop" />
            </button>
            <button
              aria-pressed={vertical}
              title="Мобильный кадр"
              aria-label="Мобильный кадр"
              onClick={() => setMode("phone")}
            >
              <Icon name="phone" />
            </button>
          </div>
        )}
        <a href={destination(item)} target="_blank" rel="noreferrer">
          Открыть <Icon name="open" size={15} />
        </a>
      </footer>
    </dialog>
  );
}
