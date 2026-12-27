import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Project, labels } from "../studio/model";
import { Icon, type Glyph } from "./Art";
import { Instruments, Switch, type Preferences, type SetPref } from "./Instruments";
import { cycle, destination, includesProject, type ProjectFilter } from "./model";
import { useOptics } from "./Optics";
import { useGlass } from "./Glass";
import "./room.css";
import { ProjectViewer } from "./ProjectViewer";

type Page = { id: string; title: string; icon: Glyph };
const home: Page = { id: "home", title: "Обзор", icon: "home" };
const projects: Page = { id: "projects", title: "Проекты", icon: "projects" };
const settings: Page = { id: "settings", title: "Настройки", icon: "settings" };
const gallery: Page = { id: "gallery", title: "Обложки", icon: "media" };
const authenticated: Page[] = [
  home,
  { id: "content", title: "Контент", icon: "content" },
  { id: "media", title: "Медиа", icon: "media" },
  { id: "copies", title: "Копии", icon: "copies" },
  { id: "reports", title: "Отчёты", icon: "reports" },
  projects,
  gallery,
  { id: "tools", title: "Диагностика", icon: "tools" },
  settings,
];
const exhibition: Page[] = [home, projects, gallery, settings];
const links: [string, string, Glyph][] = [
  ["/games/", "Игры", "games"],
  ["/sites", "Сайты", "globe"],
  ["/store", "Магазин", "shop"],
  ["/support", "Поддержка", "help"],
];
const initial: Preferences = {
  lamp: true,
  scene: "dusk",
  power: 64,
  contrast: false,
  motion: true,
  playing: true,
  seconds: 12,
  auto: true,
};
function useMotion() {
  const [reduced, set] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => set(m.matches);
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return reduced;
}
type Controls = {
  page: string;
  onPage: (id: string) => void;
  createTick: number;
  refreshTick: number;
  auto: boolean;
  onOnline: (n: number | null) => void;
};
type DeskProps = {
  items: Project[];
  source: string;
  refresh?: () => void;
  logout?: () => void;
  children?: (controls: Controls) => React.ReactNode;
};

export function Desk({ items, source, refresh, logout, children }: DeskProps) {
  const root = useRef<HTMLElement>(null);
  const preview = !children;
  const pages = preview ? exhibition : authenticated;
  const [page, setPage] = useState("home"),
    [active, select] = useState("home");
  const [folded, fold] = useState(false);
  const [dialog, open] = useState<"search" | "actions" | "menu" | "account" | null>(null);
  const win = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [prefs, change] = useState(initial);
  const [online, onOnline] = useState<number | null>(null);
  const [createTick, create] = useState(0);
  const [refreshTick, reload] = useState(0);
  const [index, show] = useState(0);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const view = (i: number, button: HTMLButtonElement) => {
    button.focus({ preventScroll: true });
    show(i);
    setOrigin(button.getBoundingClientRect());
  };
  const viewerIndex = cycle(index, items.length);
  const [visible, setVisible] = useState(!document.hidden);
  const [query, search] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const reduced = useMotion(),
    motion = prefs.motion && !reduced;
  const live = visible && !dialog && !origin;
  useOptics(root, prefs.scene, prefs.contrast);
  useGlass(stage, motion && live && !prefs.contrast);
  useEffect(() => {
    if (!items.length) setOrigin(null);
  }, [items.length]);
  const [selected, choose] = useState<string>("");
  const selectedIndex = Math.max(
    0,
    items.findIndex((x) => x.id === selected)
  );
  const setPref: SetPref = (k, v) =>
    change((prev) => ({ ...prev, [k]: v, ...(k === "lamp" && v && prev.power === 0 ? { power: 64 } : {}) }));
  const go = (id: string) => {
    open(null);
    if (id === page) stage.current?.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" });
    select(id);
  };
  const project = (i: number) => {
    show(i);
    go("home");
  };
  const sync = () => {
    refresh?.();
    reload((n) => n + 1);
    open(null);
  };
  const tab = pages.findIndex((t) => t.id === active);
  const barIndex = tab >= 4 ? -1 : tab;
  const direction = tab >= pages.findIndex((t) => t.id === page) ? 1 : -1;
  useLayoutEffect(() => {
    if (active === page) return;
    const node = stage.current!;
    const commit = () => {
      node.scrollTop = 0;
      setPage(active);
    };
    if (!motion || typeof node.animate !== "function") {
      commit();
      return;
    }
    const out = node.animate(
      [
        { opacity: 1, transform: "translateX(0)" },
        { opacity: 0, transform: "translateX(" + -direction * 15 + "px)" },
      ],
      { duration: 125, easing: "ease-in", fill: "both" }
    );
    out.onfinish = commit;
    return () => out.cancel();
  }, [active, page, motion, direction]);
  useLayoutEffect(() => {
    if (!motion || typeof Element.prototype.animate !== "function") return;
    const node = stage.current!;
    const tiles = Array.from(
      node.querySelectorAll(
        ".bcroom-overview>.bcroom-tile,.bcroom-overview>.bcroom-bottom,.bcroom-project-list article,.bcroom-settings>.bcroom-tile"
      )
    );
    const animations = (tiles.length ? tiles : [node.firstElementChild]).map((el, i) =>
      el?.animate(
        [
          { opacity: 0, transform: "translate3d(0,13px,0) scale(.989)" },
          { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
        ],
        { duration: 415, delay: Math.min(i, 6) * 34, easing: "cubic-bezier(.19,1,.28,1)", fill: "backwards" }
      )
    );
    return () => animations.forEach((a) => a?.cancel());
  }, [page, motion]);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!origin) open("search");
      }
    };
    document.addEventListener("visibilitychange", update);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("keydown", key);
    };
  }, [origin]);
  useLayoutEffect(() => {
    if (dialog) {
      win.current?.showModal();
      if (dialog === "search") win.current?.querySelector("input")?.focus();
    } else {
      win.current?.close();
      search("");
    }
  }, [dialog]);
  useLayoutEffect(() => {
    rail.current?.toggleAttribute("inert", folded);
  }, [folded]);
  const match = (s: string) => s.toLocaleLowerCase("ru").includes(query.trim().toLocaleLowerCase("ru"));
  const shortcuts = pages.filter((x) => match(x.title));
  const matches = items.filter((x) => match(x.title + " " + x.summary));
  const onSlideKey = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
    const focused = buttons.findIndex((b) => b === e.target);
    const i =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 3
          : cycle((focused >= 0 ? focused : Math.max(0, barIndex)) + (e.key === "ArrowRight" ? 1 : -1), 4);
    go(pages[i].id);
    buttons[i]?.focus();
  };
  const row = (p: Page) => (
    <button key={p.id} aria-current={active === p.id ? "page" : undefined} onClick={() => go(p.id)}>
      <Icon name={p.icon} />
      {p.title}
    </button>
  );
  return (
    <main
      ref={root}
      className="bc-desk"
      data-motion={motion}
      data-scene={prefs.scene}
      data-live={live}
      data-contrast={prefs.contrast}
      style={{ "--light": prefs.lamp ? prefs.power / 100 : 0 } as React.CSSProperties}
    >
      <div className="bcroom-background" aria-hidden="true" />
      <div className="bcroom-frame">
        <aside className="bcroom-rail" aria-label="Панель инструментов" data-folded={folded}>
          <canvas className="bcroom-optics" aria-hidden="true" />
          <div className="bcroom-fold">
            <div ref={rail}>
              {pages.map((p, i) => (
                <button
                  key={p.id}
                  aria-label={p.title}
                  aria-current={active === p.id ? "page" : undefined}
                  style={{ "--order": i } as React.CSSProperties}
                  onClick={() => go(p.id)}
                >
                  <Icon name={p.icon} size={17} />
                  <span>{p.title}</span>
                </button>
              ))}
              {preview ? (
                links.map(([href, title, icon]) => (
                  <a key={href} href={href} aria-label={title}>
                    <Icon name={icon} size={17} />
                    <span>{title}</span>
                  </a>
                ))
              ) : (
                <a href="/admin/sites" aria-label="Сайты и шаблоны">
                  <Icon name="globe" size={17} />
                  <span>Сайты и шаблоны</span>
                </a>
              )}
              {preview && (
                <button aria-label="Быстрые ссылки" onClick={() => open("actions")}>
                  <Icon name="plus" />
                  <span>Быстрые действия</span>
                </button>
              )}
              <button aria-label="Поиск" onClick={() => open("search")}>
                <Icon name="find" size={17} />
                <span>Поиск</span>
              </button>
              {preview && (
                <button aria-label="О превью" onClick={() => open("account")}>
                  <Icon name="shield" size={17} />
                  <span>О превью</span>
                </button>
              )}
              {!preview && (
                <button aria-label="Обновить данные" onClick={sync}>
                  <Icon name="refresh" size={17} />
                  <span>Обновить данные</span>
                </button>
              )}
            </div>
          </div>
          <a className="bcroom-crown" href="/" aria-label="На сайт BLACKCROWN">
            <Icon name="crown" />
            <span>На сайт</span>
          </a>
          <button
            className="bcroom-fold-button"
            aria-expanded={!folded}
            aria-label={folded ? "Развернуть панель" : "Свернуть панель"}
            onClick={() => fold(!folded)}
          >
            <Icon name="collapse" size={16} />
          </button>
        </aside>
        <section className="bcroom-window" aria-label="BLACKCROWN">
          <canvas className="bcroom-optics" aria-hidden="true" />
          <header className="bcroom-top">
            <button className="bcroom-brand" aria-label="Меню разделов" onClick={() => open("menu")}>
              <span className="bcroom-thumbnail">
                <Icon name="crown" size={30} />
                <i>
                  <Icon name="menu" size={12} />
                </i>
              </span>
              <span>
                <strong>BLACKCROWN</strong>
                <small>{preview ? "Приватное превью" : "Управление"}</small>
              </span>
            </button>
            <button className="bcroom-search" aria-label="Поиск по панели" onClick={() => open("search")}>
              <i />
              <span>Найти проект или раздел</span>
              <Icon name="find" size={16} />
            </button>
            <div className="bcroom-user">
              <button className="bcroom-opts" aria-label="Параметры" onClick={() => go("settings")}>
                <Icon name="settings" size={17} />
              </button>
              <button aria-label="О панели и доступ" onClick={() => open("account")}>
                <b>{preview ? "B" : "A"}</b>
                <strong>{preview ? "Студия" : "Админ"}</strong>
                <Icon name="down" size={14} />
              </button>
            </div>
          </header>
          <div
            className="bcroom-stage"
            ref={stage}
            aria-label={pages.find((x) => x.id === page)?.title}
            role="region"
          >
            {page === "home" && (
              <Instruments
                {...{
                  items,
                  motion,
                  reduced,
                  source,
                  prefs,
                  setPref,
                  go,
                  openProjects: (mode: ProjectFilter) => {
                    setFilter(mode);
                    go("projects");
                  },
                  preview,
                  online,
                  show,
                  view,
                  visible: live,
                }}
                index={viewerIndex}
              />
            )}
            {page === "projects" && (
              <div className="bcroom-library">
                <div className="bcroom-row">
                  <h2>Проекты</h2>
                  <small>{source}</small>
                  <a href="/sites" target="_blank" rel="noreferrer">
                    Каталог на сайте
                  </a>
                  {!preview && <a href="/admin/sites">Управление сайтами</a>}
                  <div className="bcroom-filters">
                    {(["all", "site", "template", "published"] as const).map((k) => (
                      <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                        {k === "all"
                          ? "Все"
                          : k === "site"
                            ? "Сайты"
                            : k === "template"
                              ? "Шаблоны"
                              : "В каталоге"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="bcroom-project-list">
                  {items.map(
                    (p, i) =>
                      includesProject(p, filter) && (
                        <article key={p.id} className="bcroom-tile">
                          <img src={p.cover} alt="" />
                          <div>
                            <small>
                              {labels[p.kind]} · {p.year} · {p.published ? "В каталоге" : "Скрыт"}
                            </small>
                            <h2>{p.title}</h2>
                            <p>{p.summary}</p>
                            <footer>
                              <button onClick={() => project(i)}>В карусель</button>
                              <a href={destination(p)} target="_blank" rel="noreferrer">
                                Открыть
                              </a>
                            </footer>
                          </div>
                        </article>
                      )
                  )}
                </div>
                {items.length > 0 && !items.some((p) => includesProject(p, filter)) && (
                  <p>В этом разделе пока нет проектов.</p>
                )}
              </div>
            )}
            {page === "gallery" && !items.length && <p role="status">{source}</p>}
            {page === "gallery" && items.length > 0 && (
              <div className="bcroom-gallery bcroom-tile">
                <div className="bcroom-row">
                  <h2>{items[selectedIndex].title}</h2>
                  <a href={items[selectedIndex].cover} target="_blank" rel="noreferrer">
                    Оригинал
                  </a>
                </div>
                <button
                  className="bcroom-enlarge"
                  aria-label={"Рассмотреть " + items[selectedIndex].title}
                  aria-haspopup="dialog"
                  onClick={(e) => view(selectedIndex, e.currentTarget)}
                >
                  <img src={items[selectedIndex].cover} alt="" />
                </button>
                <div>
                  {items.map((p, i) => (
                    <button
                      key={p.id}
                      aria-label={p.title}
                      aria-pressed={i === selectedIndex}
                      onClick={() => choose(p.id)}
                    >
                      <img alt="" src={p.cover} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {page === "settings" && (
              <div className="bcroom-settings">
                <section className="bcroom-tile">
                  <h2>Внешний вид</h2>
                  <div role="group" aria-label="Интерьер" className="bcroom-scenes">
                    {(["dusk", "atelier"] as const).map((scene) => (
                      <button
                        key={scene}
                        data-room={scene}
                        aria-pressed={scene === prefs.scene}
                        onClick={() => setPref("scene", scene)}
                      >
                        {scene === "dusk" ? "Вечерний город" : "Мастерская"}
                        {scene === prefs.scene && <Icon name="check" size={17} />}
                      </button>
                    ))}
                  </div>
                  <label>
                    Движение
                    <Switch
                      label="Движение"
                      on={motion}
                      disabled={reduced}
                      toggle={() => setPref("motion", !motion)}
                    />
                  </label>
                  {reduced && <small>Уменьшение движения включено в системе.</small>}
                  <label>
                    Повышенный контраст
                    <Switch
                      label="Повышенный контраст"
                      on={prefs.contrast}
                      toggle={() => setPref("contrast", !prefs.contrast)}
                    />
                  </label>
                  <label>
                    Подсветка
                    <Switch label="Подсветка" on={prefs.lamp} toggle={() => setPref("lamp", !prefs.lamp)} />
                  </label>
                  <label>
                    Яркость{" "}
                    <input
                      style={{ "--progress": prefs.power + "%" } as React.CSSProperties}
                      aria-label="Яркость"
                      type="range"
                      value={prefs.power}
                      onChange={(e) => {
                        setPref("power", +e.target.value);
                        setPref("lamp", +e.target.value > 0);
                      }}
                    />
                    {prefs.power}%
                  </label>
                </section>
                <section className="bcroom-tile">
                  <h2>Карусель и данные</h2>
                  <label>
                    Автопоказ
                    <Switch
                      label="Автопоказ"
                      on={motion && prefs.playing && items.length > 1}
                      disabled={!motion || items.length < 2}
                      toggle={() => setPref("playing", !prefs.playing)}
                    />
                  </label>
                  <label>
                    Интервал{" "}
                    <input
                      style={{ "--progress": (prefs.seconds - 4) * 5 + "%" } as React.CSSProperties}
                      aria-label="Интервал"
                      type="range"
                      min="4"
                      max="24"
                      value={prefs.seconds}
                      onChange={(e) => setPref("seconds", +e.target.value)}
                    />
                    {prefs.seconds} с
                  </label>
                  {!preview && (
                    <label>
                      Обновлять статистику
                      <Switch
                        label="Обновлять статистику"
                        on={prefs.auto}
                        toggle={() => setPref("auto", !prefs.auto)}
                      />
                    </label>
                  )}
                  <p>{source}</p>
                  <button onClick={() => change(initial)}>Сбросить настройки</button>
                </section>
              </div>
            )}
            {children?.({ page, onPage: go, createTick, refreshTick, auto: prefs.auto, onOnline })}
          </div>
          <nav className="bcroom-dock" aria-label="Разделы">
            <canvas className="bcroom-optics" aria-hidden="true" />
            <div onKeyDown={onSlideKey}>
              <i
                style={{
                  transform: "translateX(" + Math.max(0, barIndex) * 100 + "%)",
                  opacity: barIndex < 0 ? 0 : 1,
                }}
              />
              {pages.slice(0, 4).map(row)}
            </div>
            <button aria-label="Быстрые действия" onClick={() => open("actions")}>
              <Icon name="plus" size={23} />
            </button>
          </nav>
          <div className="bcroom-steps" aria-hidden="true">
            {pages.map((p) => (
              <i key={p.id} data-active={p.id === active} />
            ))}
          </div>
        </section>
      </div>
      {origin && items.length > 0 && (
        <ProjectViewer
          origin={origin}
          motion={motion}
          items={items}
          index={viewerIndex}
          show={show}
          close={() => {
            choose(items[viewerIndex].id);
            setOrigin(null);
          }}
        />
      )}
      <dialog
        ref={win}
        className="bcroom-pop"
        aria-label="Управление"
        onCancel={() => open(null)}
        onClick={(e) => {
          if (e.target === win.current) open(null);
        }}
      >
        <div>
          <header>
            <h2>
              {
                { menu: "Разделы", actions: "Быстрые действия", search: "Поиск", account: "BLACKCROWN" }[
                  dialog ?? "menu"
                ]
              }
            </h2>
            <button aria-label="Закрыть" onClick={() => open(null)}>
              <Icon name="close" />
            </button>
          </header>
          {dialog === "search" && (
            <>
              <input
                aria-label="Запрос"
                value={query}
                autoComplete="off"
                placeholder="Проект или раздел"
                onChange={(e) => search(e.target.value)}
              />
              {shortcuts.map(row)}
              {matches.map((p) => (
                <button key={p.id} onClick={() => project(items.indexOf(p))}>
                  <img src={p.cover} alt="" />
                  {p.title}
                </button>
              ))}
              {!shortcuts.length && !matches.length && <p>Совпадений нет</p>}
            </>
          )}
          {dialog === "menu" && (
            <>
              {pages.map(row)}
              <a href="/">
                <Icon name="crown" />
                На сайт
              </a>
              {preview ? (
                links.map(([href, title, icon]) => (
                  <a key={href} href={href}>
                    <Icon name={icon} />
                    {title}
                  </a>
                ))
              ) : (
                <a href="/admin/sites">
                  <Icon name="globe" />
                  Сайты и шаблоны
                </a>
              )}
            </>
          )}
          {dialog === "actions" &&
            (preview ? (
              <>
                {row(projects)}
                {row(gallery)}
                <a
                  download="BLACKCROWN-projects.json"
                  href={
                    "data:application/json;charset=utf-8," +
                    encodeURIComponent(JSON.stringify(items, null, 2))
                  }
                >
                  <Icon name="export" />
                  Скачать каталог JSON
                </a>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    create((n) => n + 1);
                    go("content");
                  }}
                >
                  <Icon name="content" />
                  Новый блок
                </button>
                {pages.slice(2, 4).map(row)}
                <a href="/admin/sites">
                  <Icon name="globe" />
                  Сайты и шаблоны
                </a>
                <button onClick={sync}>
                  <Icon name="refresh" />
                  Обновить данные
                </button>
              </>
            ))}
          {dialog === "account" && (
            <>
              <p>
                {preview
                  ? "Приватное превью. Доступен только встроенный каталог. Авторизация и запись на сервер отключены."
                  : "Панель администратора"}
              </p>
              {row(settings)}
              <a href="/">
                <Icon name="crown" />
                На сайт
              </a>
              {!preview && (
                <button
                  onClick={() => {
                    open(null);
                    logout?.();
                  }}
                >
                  <Icon name="logout" />
                  Выйти
                </button>
              )}
            </>
          )}
        </div>
      </dialog>
    </main>
  );
}
