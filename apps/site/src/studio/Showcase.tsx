import React, { useEffect, useRef, useState } from "react";
import { PlatformHeader } from "../components/platform/PlatformHeader";
import { prefersStaticPlatform } from "../components/platform/usePlatformParallax";
import { matchProjects, countLabel, labels, type ProjectKind, type Project } from "./model";
import { useShowcase } from "./feed";
import { Arrow, ProjectArt } from "./ProjectArt";
import "./showcase.css";

type Filter = ProjectKind | "all";
const filters = [
  ["all", "Все"],
  ["site", "Сайты"],
  ["template", "Шаблоны"]
] as const;

function DeviceSwitch({ phone, setPhone }: { phone: boolean; setPhone: (value: boolean) => void }) {
  return (
    <div className="bcDeviceSwitch" role="group" aria-label="Вид обложки">
      <button
        type="button"
        aria-label="Компьютер"
        title="Компьютер"
        aria-pressed={!phone}
        onClick={() => setPhone(false)}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          aria-hidden="true"
        >
          <rect x="2" y="3.5" width="20" height="14" rx="1.5" />
          <path d="M12 17v4m-5 0h10" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Телефон"
        title="Телефон"
        aria-pressed={phone}
        onClick={() => setPhone(true)}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          aria-hidden="true"
        >
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M10.5 19h3" />
        </svg>
      </button>
    </div>
  );
}

// Keep the selected project's proof visible until the full image is ready.
// A keyed frame also isolates late image events when several swipes overlap.
function CoverFrame({ project, phone }: { project: Project; phone: boolean }) {
  const [ready, setReady] = useState(false);
  const [delayed, setDelayed] = useState(false);
  const face = useRef<HTMLDivElement>(null);
  function checkArtwork() {
    const layers = face.current?.querySelectorAll<HTMLImageElement>(".bcWorkArt img");
    if (layers?.length && Array.from(layers).every((img) => img.complete && img.naturalWidth > 0)) setReady(true);
  }
  React.useLayoutEffect(checkArtwork, []);
  useEffect(() => {
    if (ready) return;
    const timer = window.setTimeout(() => setDelayed(true), 420);
    return () => window.clearTimeout(timer);
  }, [ready]);
  return (
    <div ref={face} className="bcStudioExposure" onLoadCapture={checkArtwork} data-ready={ready || undefined}>
      <ProjectArt project={project} phone={phone} animate />
      {delayed && (
        <span className="bcStudioProof" aria-hidden="true">
          {phone && <img src={project.cover} alt="" draggable="false" decoding="async" />}
          <strong>{project.title}</strong>
        </span>
      )}
    </div>
  );
}

function Screen({
  project,
  phone,
  change,
  multiple,
  expand
}: {
  project: Project;
  phone: boolean;
  change: (n: number) => void;
  multiple: boolean;
  expand?: () => void;
}) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);
  function down(e: React.PointerEvent) {
    if (e.button !== 0 || !e.isPrimary) return;
    swiped.current = false;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function up(e: React.PointerEvent) {
    if (!start.current || start.current.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x,
      dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.45)) {
      swiped.current = true;
      if (multiple) change(-Math.sign(dx));
    }
  }
  return (
    <div className="bcStudioScreen" data-phone={phone}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"Открыть " + project.title + " в новой вкладке"}
        onPointerDown={down}
        onPointerUp={up}
        draggable={false}
        onPointerCancel={() => {
          start.current = null;
        }}
        onClick={(e) => {
          if (swiped.current && e.detail !== 0) e.preventDefault();
          swiped.current = false;
        }}
      >
        <CoverFrame
          key={project.id + "/" + project.revision + "/" + Number(phone)}
          project={project}
          phone={phone}
        />
        <span className="bcStageVisit">
          <Arrow />
        </span>
      </a>
      {expand && (
        <button
          type="button"
          className="bcStudioZoom"
          aria-label="Увеличить обложку"
          title="Увеличить обложку"
          aria-haspopup="dialog"
          onClick={expand}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.55"
            aria-hidden="true"
          >
            <path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default function Showcase() {
  const { items, status } = useShowcase();
  const [kind, setKind] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [id, setId] = useState(() => new URLSearchParams(location.search).get("project") || "");
  const [phone, setPhone] = useState(false);
  const [direction, setDirection] = useState(1);
  const [sharing, setSharing] = useState<"copied" | "link" | null>(null);
  const stage = useRef<HTMLElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [wide, setWide] = useState(false);
  const [inspectPhone, setInspectPhone] = useState(false);

  function closeViewer() {
    setWide(false);
    stage.current?.querySelector<HTMLElement>(".bcStudioZoom")?.focus({ preventScroll: true });
  }
  const cleanShare = useRef(0);
  const subset = matchProjects(items, kind, query);
  const index = Math.max(
    0,
    subset.findIndex((p) => p.id === id)
  );
  const active = subset[index] as Project | undefined;
  React.useLayoutEffect(() => {
    if (wide && active && viewer.current && !viewer.current.open) viewer.current.showModal();
    if (wide && !active) setWide(false);
  }, [wide, active]);
  const size = subset.length;
  const link = active ? location.origin + "/sites/?project=" + encodeURIComponent(active.id) : "";
  const phoneView = !!active?.phone && phone;
  const missing = id && status === "ready" && !items.some((entry) => entry.id === id);
  const current = useRef("");
  current.current = link;
  useEffect(() => () => clearTimeout(cleanShare.current), []);

  function choose(next: string, dir: number, focus = false) {
    setSharing(null);
    setDirection(dir);
    setId(next);
    const url = new URL(location.href);
    if (next) url.searchParams.set("project", next);
    else url.searchParams.delete("project");
    history.replaceState(history.state, "", url);
    if (focus && stage.current) {
      const top = stage.current.getBoundingClientRect().top;
      if (top < -40)
        stage.current.scrollIntoView({
          block: "start",
          behavior: prefersStaticPlatform(matchMedia("(prefers-reduced-motion: reduce)")) ? "instant" : "smooth"
        });
      stage.current.focus({ preventScroll: true });
    }
  }
  function step(dir: number) {
    if (size > 1) choose(subset[(index + dir + size) % size].id, dir);
  }
  function filter(value: Filter, text: string) {
    const found = matchProjects(items, value, text);
    setKind(value);
    setQuery(text);
    choose(found.find((item) => item.id === id)?.id || found[0]?.id || "", 1);
  }
  useEffect(() => {
    // WebKit does not move focus to buttons on touch. Support external
    // keyboards without stealing cursor keys from form controls.
    const fromPage = (event: KeyboardEvent) => {
      if (event.target === document.body || event.target === document.documentElement) onKey(event);
    };
    window.addEventListener("keydown", fromPage);
    return () => window.removeEventListener("keydown", fromPage);
  });
  function onKey(e: React.KeyboardEvent | KeyboardEvent) {
    if (e.target instanceof HTMLInputElement || e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    }
  }
  async function share() {
    clearTimeout(cleanShare.current);
    try {
      await navigator.clipboard.writeText(link);
      if (link === current.current) {
        setSharing("copied");
        cleanShare.current = window.setTimeout(() => setSharing(null), 2400);
      }
    } catch {
      if (link === current.current) setSharing("link");
    }
  }
  return (
    <div className="bcStudio platPage">
      <a className="platSkip" href="#showcase">
        К проектам
      </a>
      <PlatformHeader active="sites" />
      <main id="showcase" className="bcStudioBody" onKeyDown={onKey}>
        <header className="bcStudioHead">
          <h1>
            Сайты <span>и шаблоны</span>
          </h1>
          <div className="bcStudioFilters" role="group" aria-label="Тип проекта">
            {filters.map(([key, name]) => (
              <button type="button" key={key} aria-pressed={kind === key} onClick={() => filter(key, query)}>
                {name}
              </button>
            ))}
          </div>
          {items.length > 6 && (
            <input
              type="search"
              aria-label="Найти проект"
              placeholder="Найти проект"
              value={query}
              onChange={(e) => filter(kind, e.target.value)}
            />
          )}
        </header>
        {missing && (
          <p className="bcStudioInfo" role="status">
            Этот проект снят с витрины. Доступные работы ниже.
          </p>
        )}
        {active ? (
          <>
            <section
              className="bcStudioStage"
              ref={stage}
              tabIndex={-1}
              aria-label="Выбранная работа"
              aria-roledescription="Карусель"
              data-dir={direction}
            >
              <Screen
                project={active}
                phone={phoneView}
                change={step}
                multiple={size > 1}
                expand={() => {
                  setInspectPhone(
                    phoneView || matchMedia("(max-width: 760px) and (orientation: portrait)").matches
                  );
                  setWide(true);
                }}
              />
              {wide && (
                <dialog
                  className="bcStudioWall"
                  ref={viewer}
                  aria-label="Просмотр обложки"
                  onClose={closeViewer}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) viewer.current?.close();
                  }}
                >
                  <header>
                    <a href={active.url} target="_blank" rel="noopener noreferrer">
                      {active.title}
                      <Arrow />
                    </a>
                    <button type="button" aria-label="Закрыть просмотр" onClick={() => viewer.current?.close()}>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M4 4L20 20M4 20L20 4" />
                      </svg>
                    </button>
                  </header>
                  <Screen
                    project={active}
                    phone={!!active.phone && inspectPhone}
                    change={step}
                    multiple={size > 1}
                  />
                  <div className="bcStudioTrack">
                    {size > 1 && (
                      <button type="button" aria-label="Предыдущий проект" onClick={() => step(-1)}>
                        <Arrow side="left" />
                      </button>
                    )}
                    {active.phone && <DeviceSwitch phone={inspectPhone} setPhone={setInspectPhone} />}
                    <span aria-live="polite">
                      {countLabel(index + 1)} / {countLabel(size)}
                    </span>
                    {size > 1 && (
                      <button type="button" aria-label="Следующий проект" onClick={() => step(1)}>
                        <Arrow side="right" />
                      </button>
                    )}
                  </div>
                </dialog>
              )}
              <div className="bcStudioTrack">
                <div role="status">
                  <strong>{countLabel(index + 1)}</strong>
                  <span>/</span>
                  {countLabel(size)}
                </div>
                {active.phone && <DeviceSwitch phone={phoneView} setPhone={setPhone} />}
                {size > 1 && (
                  <div className="bcStudioStep">
                    <button type="button" aria-label="Предыдущий проект" onClick={() => step(-1)}>
                      <Arrow side="left" />
                    </button>
                    <button type="button" aria-label="Следующий проект" onClick={() => step(1)}>
                      <Arrow side="right" />
                    </button>
                  </div>
                )}
              </div>
              <div className="bcStudioNote" aria-live="polite" aria-atomic="true">
                <div key={active.id}>
                  <span className="bcStudioKind">
                    {labels[active.kind]} <i /> {active.year}
                  </span>
                  <h2>{active.title}</h2>
                  <p>{active.summary}</p>
                </div>
              </div>
              <div className="bcStudioLaunch">
                <a className="bcSolid" href={active.url} target="_blank" rel="noopener noreferrer">
                  {active.kind === "site" ? "Открыть сайт" : "Открыть шаблон"}
                  <Arrow />
                </a>
                <button
                  type="button"
                  onClick={share}
                  aria-label="Скопировать ссылку на проект"
                  title="Скопировать ссылку"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    {sharing === "copied" ? (
                      <path d="m3 12 6 6L21 5" />
                    ) : (
                      <path d="m10 7 3.6-3.6a5 5 0 0 1 7 7L17 14M7 10l-3.6 3.6a5 5 0 0 0 7 7L14 17M8 16l8-8" />
                    )}
                  </svg>
                </button>
                <span role="status">{sharing === "copied" && "Ссылка скопирована"}</span>
                {sharing === "link" && (
                  <input
                    aria-label="Ссылка на проект"
                    readOnly
                    autoFocus
                    onFocus={(e) => e.target.select()}
                    value={link}
                  />
                )}
              </div>
            </section>
            <nav className="bcStudioReel" aria-label="Все работы">
              {subset.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active.id === item.id}
                  onClick={() => choose(item.id, i > index ? 1 : -1, true)}
                >
                  <span className="bcStudioThumb">
                    <ProjectArt project={item} lazy />
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{labels[item.kind]}</small>
                  </span>
                  <span aria-hidden="true">{countLabel(i + 1)}</span>
                </button>
              ))}
            </nav>
          </>
        ) : (
          <section className="bcStudioEmpty">
            <h2>{items.length ? "Работ по этому запросу нет" : "Готовим новую подборку"}</h2>
            {items.length ? (
              <button type="button" className="bcSolid" onClick={() => filter("all", "")}>
                Все работы
              </button>
            ) : (
              <a className="bcSolid" href="/">
                На главную
              </a>
            )}
          </section>
        )}
        {status === "offline" && (
          <p className="bcStudioInfo" role="status">
            Не удалось обновить подборку. Показаны встроенные работы.
          </p>
        )}
      </main>
    </div>
  );
}
