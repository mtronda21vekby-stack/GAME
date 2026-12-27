import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { labels, type Project } from "../studio/model";
import { Icon, Lamp, Sky, Slides, type Glyph } from "./Art";
import { cycle, destination, dialValue, measures, portions } from "./model";

export function Switch({
  label,
  on,
  toggle,
  disabled = false,
}: {
  label: string;
  on: boolean;
  toggle: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="bcroom-switch"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={toggle}
      disabled={disabled}
    >
      <i />
    </button>
  );
}
function Dial({ items, motion }: { items: Project[]; motion: boolean }) {
  const [measure, setMeasure] = useState(0);
  const [countMode, setCountMode] = useState(false);
  const { percent, count, total } = portions(items, measure);
  const target = percent ?? 0;
  // Keep the arc, cursor and numeric readout on one clock. Do not reconcile the
  // controls or recount the project list on each animation frame.
  const value = useRef(motion ? 0 : target);
  const arc = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    function paint(n: number) {
      value.current = n;
      const angle = ((150 + n * 2.4) * Math.PI) / 180;
      arc.current?.setAttribute("stroke-dashoffset", String(100 - n));
      marker.current?.setAttribute(
        "transform",
        "translate(" + (132 + 115 * Math.cos(angle)) + " " + (143.5 + 115 * Math.sin(angle)) + ")"
      );
      const label = String(Math.round(n));
      if (readout.current && readout.current.textContent !== label) readout.current.textContent = label;
    }
    const from = value.current;
    if (!motion || from === target) {
      paint(target);
      return;
    }
    paint(from);
    const start = performance.now();
    let frame = 0;
    function tick(now: number) {
      const t = (now - start) / 980;
      paint(dialValue(from, target, t));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, motion, countMode]);
  return (
    <section className="bcroom-tile bcroom-dial">
      <header>
        <div>
          <h2>Проекты</h2>
          <small>Состав каталога</small>
        </div>
        <label>
          Доля, %
          <Switch
            disabled={!total}
            label="Показать в процентах"
            on={!countMode}
            toggle={() => setCountMode(!countMode)}
          />
        </label>
      </header>
      <div
        className="bcroom-meter"
        role="meter"
        aria-label={measures[measure]}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent ?? undefined}
        aria-valuetext={total ? count + " из " + total : "Значение недоступно"}
      >
        <svg viewBox="0 0 264 234" aria-hidden="true">
          <defs>
            <linearGradient id="bcroom-spectrum" x1="0%" y1="50%" x2="100%" y2="40%">
              <stop stopColor="#619bff" />
              <stop offset=".24" stopColor="#52d6fb" />
              <stop offset=".42" stopColor="#66eac2" />
              <stop offset=".59" stopColor="#ffe478" />
              <stop offset=".76" stopColor="#ffb047" />
              <stop offset="1" stopColor="#ff765c" />
            </linearGradient>
          </defs>
          <g strokeWidth="6.5" strokeLinecap="round" fill="none">
            <path d="M32.4 201 A115 115 0 1 1 231.6 201" stroke="white" strokeOpacity=".19" />
            <path
              className="bcroom-arc"
              d="M32.4 201 A115 115 0 1 1 231.6 201"
              pathLength="100"
              stroke="url(#bcroom-spectrum)"
              strokeDasharray="100 101"
              ref={arc}
            />
          </g>
          <g ref={marker} className="bcroom-marker">
            <circle r="11" fill="white" />
            <circle r="5.5" fill="#4869ff" />
          </g>
          <g fill="currentColor" opacity=".8" fontSize="12" textAnchor="middle">
            <text x="132" y="11">
              {countMode ? total / 2 : "50%"}
            </text>
            <text x="28" y="225">
              0
            </text>
            <text x="234" y="225">
              {countMode ? total : "100%"}
            </text>
          </g>
        </svg>
        <div className="bcroom-value" aria-hidden="true">
          <strong>{measures[measure]}</strong>
          <span>
            {!total ? "—" : countMode ? count : <span ref={readout} />}
            {!countMode && total > 0 && <em>%</em>}
          </span>
          <small>
            {total ? (countMode ? percent + "% каталога" : count + " из " + total) : "Нет данных"}
          </small>
          {total > 0 && (
            <b>
              <Icon name="check" size={13} />
              {items.filter((i) => i.published).length} в каталоге
            </b>
          )}
        </div>
      </div>
      <div className="bcroom-measures">
        {measures.map((m, i) => (
          <button disabled={!total} key={m} aria-pressed={measure === i} onClick={() => setMeasure(i)}>
            <Icon name={(["projects", "globe", "catalogue"] as const)[i]} size={20} />
            {m}
          </button>
        ))}
      </div>
    </section>
  );
}

type ToggleProps = { label: string; icon: Glyph; on: boolean; toggle: () => void; disabled?: boolean };
function Mini({ label, icon, on, toggle, disabled }: ToggleProps) {
  return (
    <button
      className="bcroom-tile bcroom-mini"
      role="switch"
      aria-label={label}
      aria-checked={on}
      onClick={toggle}
      disabled={disabled}
    >
      <span className="bcroom-mini-top">
        {on ? "Вкл" : "Выкл"}
        <i className="bcroom-knob" />
      </span>
      <i className="bcroom-mini-object">
        <Icon name={icon} size={18} />
      </i>
      <span>{label}</span>
    </button>
  );
}
export type Preferences = {
  motion: boolean;
  contrast: boolean;
  playing: boolean;
  seconds: number;
  lamp: boolean;
  power: number;
  auto: boolean;
};
export type SetPref = <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
export type InstrumentsProps = {
  items: Project[];
  source: string;
  motion: boolean;
  reduced: boolean;
  preview: boolean;
  prefs: Preferences;
  setPref: SetPref;
  online: number | null;
  go: (id: string) => void;
  index: number;
  show: (i: number) => void;
  visible: boolean;
};
function Carousel({ items, prefs, setPref, index, show, visible, motion, source }: InstrumentsProps) {
  const [zoom, setZoom] = useState(112);
  const [mix, setMix] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [focus, setFocus] = useState(false);
  const start = useRef<[number, number] | null>(null);
  const item = items[index],
    n = items.length;
  const next = (step: number) => {
    setReverse(step < 0);
    show(cycle(index + step, n));
  };
  const forward = () => next(mix && n > 2 ? 1 + Math.floor(Math.random() * (n - 1)) : 1);
  const play = motion && prefs.playing && n > 1;
  useEffect(() => {
    if (!visible || focus || !play) return;
    const timer = setTimeout(forward, prefs.seconds * 1000);
    return () => clearTimeout(timer);
  }, [visible, focus, play, prefs.seconds, index, mix, n]);
  if (!item)
    return (
      <section className="bcroom-tile bcroom-empty" role="status">
        {source}
      </section>
    );
  return (
    <section
      className="bcroom-tile bcroom-player"
      aria-label="Карусель проектов"
      aria-roledescription="карусель"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible") && !e.target.closest("[aria-label=Автопоказ]")) setFocus(true);
      }}
      onBlur={() => setFocus(false)}
    >
      <div
        className="bcroom-album"
        data-reverse={reverse}
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current[0],
            dy = e.changedTouches[0].clientY - start.current[1];
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) next(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        {items.map((x, i) =>
          Math.abs(i - index) <= 1 || Math.abs(i - index) === n - 1 ? (
            <div key={x.id} data-current={i === index}>
              <img
                style={{ transform: "scale(" + zoom / 100 + ")" }}
                alt=""
                draggable={false}
                data-art={x.id}
                src={x.id === "forma" ? "/studio/forma/room1.webp" : x.cover}
                loading={i === index ? "eager" : "lazy"}
              />
            </div>
          ) : null
        )}
        <b>{labels[item.kind]}</b>
      </div>
      <div className="bcroom-song">
        <small>
          <span>
            {item.year} <i className={item.published ? "on" : ""} />
            {item.published ? "В каталоге" : "Скрыт"}
          </span>
          <span>
            {index + 1} / {n}
          </span>
        </small>
        <div className="bcroom-caption" key={item.id} aria-live={play ? "off" : "polite"}>
          <h2>{item.title}</h2>
          <small>{item.summary}</small>
        </div>
        <div className="bcroom-controls">
          <button
            aria-pressed={play}
            title="Автопоказ"
            aria-label="Автопоказ"
            disabled={!motion || n < 2}
            onClick={() => setPref("playing", !play)}
          >
            <Icon name="loop" size={16} />
          </button>
          <button
            title="Предыдущий проект"
            aria-label="Предыдущий проект"
            disabled={n < 2}
            onClick={() => next(-1)}
          >
            <Icon name="previous" size={16} />
          </button>
          <a
            href={destination(item)}
            title={"Открыть " + item.title}
            aria-label={"Открыть " + item.title}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="open" size={17} />
          </a>
          <button title="Следующий проект" aria-label="Следующий проект" disabled={n < 2} onClick={forward}>
            <Icon name="next" size={16} />
          </button>
          <button
            title="Случайный порядок"
            aria-label="Случайный порядок"
            disabled={n < 3}
            aria-pressed={mix}
            onClick={() => setMix(!mix)}
          >
            <Icon name="shuffle" size={16} />
          </button>
        </div>
      </div>
      <label className="bcroom-zoom" title="Масштаб обложки">
        <input
          aria-label="Масштаб обложки"
          type="range"
          min="100"
          max="180"
          step="1"
          value={zoom}
          onChange={(e) => setZoom(+e.currentTarget.value)}
          style={{ "--progress": (zoom - 100) * 1.25 + "%" } as React.CSSProperties}
        />
        <span>{zoom}%</span>
      </label>
    </section>
  );
}

function Clock() {
  const [now, set] = useState(() => new Date());
  const [utc, setUtc] = useState(false);
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const hours = utc ? now.getUTCHours() : now.getHours(),
    minutes = utc ? now.getUTCMinutes() : now.getMinutes();
  return (
    <button
      className="bcroom-tile bcroom-clock"
      aria-pressed={utc}
      aria-label="Время по UTC"
      onClick={() => setUtc((v) => !v)}
    >
      <Sky night={hours < 6 || hours >= 19} />
      <span>
        <b>{[hours, minutes].map((v) => String(v).padStart(2, "0")).join(":")}</b>
        <small>
          {utc ? "UTC" : "Местное время"} ·{" "}
          {now.toLocaleDateString("ru", {
            day: "numeric",
            month: "short",
            timeZone: utc ? "UTC" : undefined,
          })}
        </small>
      </span>
      <span className="bcroom-watch" aria-hidden="true">
        <i style={{ transform: "rotate(" + (hours * 30 + minutes / 2) + "deg)" }} />
        <i style={{ transform: "rotate(" + minutes * 6 + "deg)" }} />
        <i style={{ transform: "rotate(" + now.getSeconds() * 6 + "deg)" }} />
      </span>
    </button>
  );
}
export function Instruments(props: InstrumentsProps) {
  const { items, motion, reduced, go, prefs: p, setPref: set, preview, online } = props;
  const playing = motion && p.playing && items.length > 1;
  return (
    <div className="bcroom-overview">
      <Dial items={items} motion={motion} />
      <Carousel {...props} />
      <section className="bcroom-tile bcroom-feature bcroom-slides" data-on={playing}>
        <header>
          <div>
            <h2>Автопоказ</h2>
            <small>{!motion ? "Без движения" : playing ? "Карусель проектов" : "На паузе"}</small>
          </div>
          <Switch
            label="Листать проекты автоматически"
            disabled={!motion || items.length < 2}
            on={playing}
            toggle={() => set("playing", !playing)}
          />
        </header>
        <Slides />
        <label className="bcroom-level">
          <Icon name="clock" size={16} />
          <span>{p.seconds} с</span>
          <input
            type="range"
            min="4"
            max="24"
            step="1"
            aria-label="Интервал автопоказа, секунд"
            value={p.seconds}
            onChange={(e) => set("seconds", +e.target.value)}
            style={{ "--progress": (p.seconds - 4) * 5 + "%" } as React.CSSProperties}
          />
        </label>
      </section>
      <section className="bcroom-tile bcroom-feature bcroom-light" data-on={p.lamp}>
        <header>
          <div>
            <h2>Подсветка</h2>
            <small>{p.lamp ? "Тёплый свет" : "Выключена"}</small>
          </div>
          <Switch label="Подсветка" on={p.lamp} toggle={() => set("lamp", !p.lamp)} />
        </header>
        <Lamp />
        <label className="bcroom-level">
          <Icon name="sun" size={17} />
          <span>{p.power}%</span>
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Яркость подсветки"
            value={p.power}
            onChange={(e) => {
              set("power", +e.target.value);
              set("lamp", +e.target.value > 0);
            }}
            style={{ "--progress": p.power + "%" } as React.CSSProperties}
          />
        </label>
      </section>
      <Clock />
      <div className="bcroom-bottom">
        <Mini
          label="Движение"
          icon="motion"
          on={motion}
          toggle={() => set("motion", !motion)}
          disabled={reduced}
        />
        <Mini label="Контраст" icon="contrast" on={p.contrast} toggle={() => set("contrast", !p.contrast)} />
        <button className="bcroom-tile bcroom-skyline" onClick={() => go(preview ? "projects" : "reports")}>
          <span>
            <i />
            {preview ? "СТУДИЯ" : "ОНЛАЙН"}
          </span>
          <i />
          <i />
          <i />
          <b>
            {preview
              ? String(items.length).padStart(2, "0")
              : online === null
                ? "—"
                : String(online).padStart(2, "0")}
          </b>
          <small>{preview ? "Всего проектов" : "Активные сессии"}</small>
        </button>
      </div>
    </div>
  );
}
