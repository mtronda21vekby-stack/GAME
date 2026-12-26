import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent, ReactNode, TouchEvent } from "react";
import "../../styles/cornerMenu.css";

type Row = readonly [label: string, href: string | null, icon: string];
type LinkItem = readonly [label: string, href: string, icon: string];
type View = "closed" | "arrive" | "icons" | "wide" | "search";

interface SceneControls {
  chapter: string;
  disabled: boolean;
  openSignal: number;
  renderSearch: (close: () => void) => ReactNode;
  renderDisplay: (close: () => void, expand: () => void) => ReactNode;
}

const halls: LinkItem[] = [
  ['Корона','#spatial-start','M3 6l5 5 4-8 4 8 5-5-2 12H5L3 6Zm3 15h12'],
  ['Океан','#spatial-worlds','M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0'],
  ['Лаборатория','#spatial-lab','M12 2C9 6 5 10 5 14a7 7 0 0 0 14 0c0-4-4-8-7-12Zm-3.5 12a3.5 3.5 0 0 0 3.5 3.5'],
  ['Игры','/games/','M7 6h10c3 0 4 3 5 10 .5 4-2 5-5 2l-2-2H9l-2 2c-3 3-5.5 2-5-2 1-7 2-10 5-10Zm.5 3v5M5 11.5h5M15 12h.1M18 10h.1'],
  ['Сайты','/sites/','M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5'],
  ['О проекте','/about','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 16v-5m0-3v-.2']
];

const store: LinkItem = ['Магазин','/store','M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4'];
const account: LinkItem = ['Профиль','/account','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0'];
const help: LinkItem = ['Поддержка','/support','M3 14v-2a9 9 0 0 1 18 0v4c0 4-2 5-6 5h-2M3 12h4v6H5a2 2 0 0 1-2-2Zm18 0h-4v6h3'];
const cart: LinkItem = ['Корзина','/cart','M2 3h3l3 13h11l3-9H6m4 13a1 1 0 1 1-2 0 1 1 0 1 1 2 0Zm9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z'];
const showcase: LinkItem = ['Витрина','#spatial-sites','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'];
const homeRows: Row[] = [...halls,showcase,store,account,help,['Поиск игр',null,'search']];
const pageRows: LinkItem[] = [['Главная','/',halls[0][2]],halls[3],halls[4],store,halls[5],account,help,cart];
const symbols: Record<string, string> = {
  pane:'M5 3.5h14c1.4 0 2.5 1.1 2.5 2.5v12c0 1.4-1.1 2.5-2.5 2.5H5A2.5 2.5 0 0 1 2.5 18V6A2.5 2.5 0 0 1 5 3.5ZM14 4v16M6.5 8h4M6.5 12h2',
  close:'M6 6l12 12M6 18 18 6',
  search:'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 0 0 15 0ZM16 16l5 5',
  fold:'M6 7l5 5-5 5m7-10 5 5-5 5',
  left:'M15 5l-7 7 7 7'
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round">
    <path d={symbols[name] ?? name} />
  </svg>;
}

function reducedMotion() {
  return document.documentElement.dataset.reducedMotion === "1" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !!document.querySelector(".spatialMotionToggle[aria-pressed=true]");
}

function currentPage(selected?: string) {
  const page = location.pathname.split("/")[1];
  const find = (key?: string) => pageRows.findIndex(([,href]) => href.split("/")[1] === key);
  const index = find(page);
  return index < 0 ? find(selected) : index;
}

// Read only on open, without another continuous listener on the 3D scene.
function currentHall() {
  const point = innerHeight * .42;
  for (const id of ["#spatial-sites", "#spatial-lab", "#spatial-worlds"]) {
    const rect = document.querySelector(id)?.getBoundingClientRect();
    if (rect?.height && rect.top <= point) return homeRows.findIndex(([,href]) => href === id);
  }
  return 0;
}

export function CornerMenu({ scene, selected }: { scene?: SceneControls; selected?: string }) {
  const home = !!scene;
  const disabled = !!scene?.disabled;
  const signal = scene?.openSignal;
  const rows = home ? homeRows : pageRows;
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{x: number; y: number; id: number} | null>(null);
  const exit = useRef<Animation | null>(null);
  const lastSignal = useRef(0);
  const [view, setView] = useState<View>("closed");
  const [active, setActive] = useState(-1);
  const [cursor, setCursor] = useState(-1);
  const opened = view !== "closed";
  const finding = view === "search";
  const wide = view === "wide" || finding;

  const show = useCallback((next: "arrive" | "search") => {
    if (disabled || exit.current || trigger.current?.closest("[inert]") || document.querySelector("bc-breach")) return;
    if (!panel.current?.open) {
      if (document.querySelector("dialog[open]")) return;
      const index = home ? currentHall() : currentPage(selected);
      setActive(index);
      setCursor(index);
    }
    setView(next === "arrive" && reducedMotion() ? "wide" : next);
  }, [disabled, home, selected]);

  const finish = useCallback(() => {
    exit.current?.cancel();
    exit.current = null;
    setView("closed");
  }, []);

  function dismiss() {
    const dialog = panel.current;
    if (!dialog?.open || exit.current) return;
    if (reducedMotion() || !dialog.animate) return finish();
    const animation = dialog.animate([
      {opacity: 1, transform: getComputedStyle(dialog).transform},
      {opacity: 0, transform: "translateX(calc(100% + var(--right)))"}
    ], { duration: 190, easing: "ease-in", fill: "forwards" });
    exit.current = animation;
    animation.onfinish = () => { if (animation === exit.current) finish(); };
  }

  // Only the entrance auto-expands. Manual folding stays put.
  useEffect(() => {
    if (view !== "arrive") return;
    const timer = window.setTimeout(() => {
      if (!exit.current) setView(v => v === "arrive" ? "wide" : v);
    }, 560);
    return () => window.clearTimeout(timer);
  }, [view]);

  useLayoutEffect(() => {
    if (!opened || home) return;
    const root = document.documentElement;
    root.setAttribute("data-bc-corner-open", "");
    return () => root.removeAttribute("data-bc-corner-open");
  }, [opened, home]);

  // Keep native dialog state, focus and the trigger in the same React commit.
  // Changing width never resets the list or refocuses the dialog.
  useLayoutEffect(() => {
    const dialog = panel.current;
    if (!dialog) return;
    if (!opened) {
      if (dialog.open) {
        dialog.close();
        if (!disabled) trigger.current?.focus({preventScroll:true});
      }
      return;
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    const target = finding ? dialog.querySelector<HTMLInputElement>('input[type="search"]') : close.current;
    target?.focus({preventScroll:true});
  }, [opened, finding, disabled]);

  useEffect(() => {
    if (home || !opened) return;
    const desktop = matchMedia("(min-width:881px)");
    const hide = () => { if (desktop.matches) finish(); };
    hide();
    desktop.addEventListener("change", hide);
    return () => desktop.removeEventListener("change", hide);
  }, [home, opened, finish]);

  useEffect(() => () => {
    if (exit.current) { exit.current.onfinish = null; exit.current.cancel(); }
  }, []);
  useEffect(() => { if (disabled && opened) finish(); }, [disabled, opened, finish]);

  useEffect(() => {
    if (!disabled && signal && lastSignal.current !== signal) {
      lastSignal.current = signal;
      show("search");
    }
  }, [signal, disabled, show]);

  useEffect(() => {
    if (!home || disabled) return;
    function shortcut(e: globalThis.KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing ||
        (e.target instanceof Element && e.target.closest("input,textarea,[contenteditable]"))) return;
      if (e.key !== "/" && !(e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) return;
      if (trigger.current?.closest("[inert]") || document.querySelector("bc-breach")) return;
      if (!opened && document.querySelector("dialog[open]")) return;
      e.preventDefault();
      if (finding) panel.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
      else show("search");
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [home, disabled, opened, finding, show]);

  function navigate(e: MouseEvent<HTMLAnchorElement>) {
    // Leave native links, modifier clicks and the existing router intact.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    finish();
  }

  function keys(e: KeyboardEvent<HTMLDialogElement>) {
    if (finding || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault(); e.stopPropagation();
      setView(e.key === "ArrowLeft" ? "wide" : "icons");
      return;
    }
    const n = rows.length;
    const targets: Record<string,number> = {
      ArrowUp: cursor < 0 ? n - 1 : cursor - 1, ArrowDown: cursor + 1, Home: 0, End: n - 1
    };
    if (!Object.hasOwn(targets, e.key)) return;
    e.preventDefault(); e.stopPropagation();
    const index = (targets[e.key] + n) % n;
    panel.current?.querySelector<HTMLElement>('[data-row="' + index + '"]')?.focus();
  }

  function startSwipe(e: TouchEvent) {
    swipe.current = null;
    if (finding || e.touches.length !== 1) return;
    const p = e.touches[0];
    swipe.current = {x: p.clientX, y: p.clientY, id: p.identifier};
  }

  function endSwipe(e: TouchEvent) {
    const p = swipe.current, q = e.changedTouches[0];
    swipe.current = null;
    if (!p || !q || q.identifier !== p.id || e.touches.length) return;
    const dx = q.clientX - p.x, dy = q.clientY - p.y;
    if (Math.abs(dx) <= Math.max(32, 1.65 * Math.abs(dy))) return;
    if (dx > 0 && !wide) dismiss();
    else setView(dx < 0 ? "wide" : "icons");
  }

  function back() { setCursor(active); setView("wide"); }

  const opener = (
    <button ref={trigger} className={home ? "cm-trigger" : "bcNavKey cm-trigger"} type="button"
      aria-expanded={opened} aria-controls="bc-corner-menu" aria-haspopup="dialog"
      aria-label={home ? "Открыть навигатор и поиск игр" : "Открыть меню"}
      onClick={() => show("arrive")}>
      {home && <span className="spatialNavLabel">Меню</span>}
      <Icon name="pane" size={23}/>
      {scene && <span className="spatialNavChapter">/ {scene.chapter}</span>}
    </button>
  );

  return <>
    {home ? <nav className="spatialSceneNav cm-nav" aria-label="Навигация по сцене" hidden={disabled}>
      {opener}<a href="#spatial-lab">LAB</a>
    </nav> : opener}
    <dialog ref={panel} id="bc-corner-menu" className="cm-dialog" aria-label={finding ? "Поиск игр" : home ? "Навигатор BLACKCROWN" : "Разделы сайта"}
      data-view={view} data-wide={wide} onKeyDown={keys}
      onCancel={e => { e.preventDefault(); if (finding) back(); else dismiss(); }}
      onClick={e => { if (e.target === panel.current) dismiss(); }}>
      {opened && <div className="cm-inner" onTouchStart={startSwipe} onTouchEnd={endSwipe} onTouchCancel={() => swipe.current = null}>
        <header>
          {finding && <button type="button" className="cm-key cm-left" aria-label="Назад к залам" onClick={back}><Icon name="left"/></button>}
          <strong className="cm-text">{finding ? "Поиск игр" : "Меню"}</strong>
          <button ref={close} type="button" className="cm-key cm-close" aria-label={home ? "Закрыть навигатор" : "Закрыть меню"}
            onClick={dismiss}><Icon name="close"/></button>
        </header>
        {finding && scene ? scene.renderSearch(finish) : <>
          <nav className="cm-list" aria-label="Разделы BLACKCROWN" style={{"--row":cursor} as CSSProperties}
            onMouseLeave={() => { if (!panel.current?.querySelector("[data-row]:focus-visible")) setCursor(active); }}>
            <i className="cm-marker" aria-hidden="true" hidden={cursor === -1}/>
            {rows.map(([name, href, icon], i) => {
              const props = {
                "aria-label": name, "data-row": i,
                className: "cm-row" + (cursor === i ? " cm-current" : "") + (!href ? " cm-search" : ""),
                onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setCursor(i); },
                onFocus: () => setCursor(i), style: {"--order": i} as CSSProperties
              };
              const content = <><span className="cm-text">{name}</span><Icon name={icon} size={22}/></>;
              return href ?
                <a key={name} {...props} href={href} aria-current={active === i ? (home ? "location" : "page") : undefined}
                  onClick={navigate}>{content}</a> :
                <button key={name} {...props} type="button" onClick={() => show("search")}>{content}</button>;
            })}
          </nav>
          {scene?.renderDisplay(finish, () => setView("wide"))}
          <button type="button" className="cm-row cm-fold" aria-label={wide ? "Свернуть названия" : "Показать названия"}
            aria-expanded={wide} onClick={() => setView(wide ? "icons" : "wide")}>
            <span className="cm-text">Свернуть</span><Icon name="fold"/>
          </button>
        </>}
      </div>}
    </dialog>
  </>;
}
