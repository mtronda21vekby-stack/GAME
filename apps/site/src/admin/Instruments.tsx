import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { labels, type Project } from "../studio/model";
import { Icon, Sky, type Glyph } from "./Art";
import { cycle, destination, dialValue, measures, portions, filters, type ProjectFilter } from "./model";
import "./dial.css";
import { artwork, Deck, useCoverDrag } from "./CarouselDeck";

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

// The bead, glass channel and graduations share one circular scale. Draw all
// 101 cuts as just three static paths, independent of frame and project count.
function dialPoint(n: number, radius: number) {
  const angle = ((150 + n * 2.4) * Math.PI) / 180;
  const x = 156 + radius * Math.cos(angle);
  const y = 141 + radius * Math.sin(angle);
  return x.toFixed(2) + " " + y.toFixed(2);
}
const channel = "M" + dialPoint(0, 114) + " A114 114 0 1 1 " + dialPoint(100, 114);
const channelLength = (114 * Math.PI * 4) / 3;
const cuts = ["", "", ""];
for (let n = 0; n <= 100; n++) {
  const weight = n % 10 === 0 ? 2 : n % 5 === 0 ? 1 : 0;
  cuts[weight] += "M" + dialPoint(n, 126) + "L" + dialPoint(n, [130, 133, 138][weight]);
}

function Dial({ items, motion, openProjects }: Pick<InstrumentsProps, "items" | "motion" | "openProjects">) {
  const [measure, setMeasure] = useState(0);
  const [countMode, setCountMode] = useState(false);
  const { percent, count, total } = portions(items, measure);
  const target = total ? (count * 100) / total : 0;
  // Keep the arc, cursor and numeric readout on one clock. Do not reconcile the
  // controls or recount the project list on each animation frame.
  const value = useRef(motion ? 0 : target);
  const arc = useRef<SVGGElement>(null);
  const marker = useRef<SVGGElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    function paint(n: number) {
      value.current = n;
      arc.current?.setAttribute("stroke-dashoffset", String(channelLength * (1 - n / 100)));
      marker.current?.setAttribute("transform", "translate(" + dialPoint(n, 114) + ")");
      const label = String(Math.round(countMode ? (n * total) / 100 : n));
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
  }, [target, motion, countMode, total]);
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
      <div className="bcroom-meter">
        <svg
          viewBox="0 0 312 228"
          role="meter"
          aria-label={measures[measure]}
          aria-valuemin={0}
          aria-valuemax={countMode && total ? total : 100}
          aria-valuenow={countMode ? count : (percent ?? 0)}
          aria-valuetext={total ? count + " из " + total + " (" + percent + "%)" : "Значение недоступно"}
        >
          <defs>
            <linearGradient
              id="bcroom-spectrum"
              x1="42"
              y1="141"
              x2="270"
              y2="103"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#5a84ff" />
              <stop offset=".18" stopColor="#49c8ff" />
              <stop offset=".36" stopColor="#66f7e1" />
              <stop offset=".56" stopColor="#d4ffb4" />
              <stop offset=".76" stopColor="#ffe09e" />
              <stop offset="1" stopColor="#ff9668" />
            </linearGradient>
            <radialGradient id="bcroom-optic" cx=".30" cy=".06" r=".94">
              <stop stopColor="#c8eaff" stopOpacity=".14" />
              <stop offset=".61" stopColor="#e2e6ff" stopOpacity=".015" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bcroom-rim" x1=".13" y1=".1" x2=".85" y2=".92">
              <stop stopColor="#fff" />
              <stop offset=".44" stopColor="#fff" stopOpacity=".5" />
              <stop offset=".73" stopColor="#c5d2e7" stopOpacity=".85" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <radialGradient id="bcroom-bead" cx=".32" cy=".2" r=".8">
              <stop stopColor="#cdefff" />
              <stop offset=".34" stopColor="#628fff" />
              <stop offset=".75" stopColor="#2d52eb" />
              <stop offset="1" stopColor="#1634a5" />
            </radialGradient>
          </defs>
          <circle cx="156" cy="141" r="106" fill="url(#bcroom-optic)" />
          <g fill="none" strokeLinecap="round">
            <g stroke="currentColor">
              <path d={cuts[0]} strokeOpacity=".4" strokeWidth="1.15" />
              <path d={cuts[1]} strokeOpacity=".62" strokeWidth="1.35" />
              <path d={cuts[2]} strokeOpacity=".91" strokeWidth="1.65" />
            </g>
            <path
              d={channel}
              stroke="#fff"
              strokeWidth="12"
              strokeOpacity=".22"
              transform="translate(0 .8)"
            />
            <path d={channel} stroke="#16121d" strokeWidth="12" strokeOpacity=".51" />
            <path d={channel} stroke="#fff" strokeWidth="8" strokeOpacity=".14" />
            <g ref={arc} strokeDasharray={channelLength}>
              <path d={channel} stroke="url(#bcroom-spectrum)" strokeWidth="9" className="bcroom-arc" />
              <path
                d={channel}
                stroke="#fff"
                strokeWidth="2"
                strokeOpacity=".31"
                transform="translate(0 -2)"
              />
            </g>
          </g>
          <g ref={marker} className="bcroom-marker">
            <circle r="16" fill="#171726" fillOpacity=".22" />
            <circle r="14.3" stroke="url(#bcroom-rim)" strokeWidth="1.2" fill="#fff" fillOpacity=".32" />
            <circle r="12" fill="url(#bcroom-rim)" />
            <circle r="10.6" fill="white" />
            <circle r="6.8" fill="url(#bcroom-bead)" />
            <ellipse cx="-2.4" cy="-3.6" rx="2" ry="1" fill="white" fillOpacity=".8" />
          </g>
          <g fill="currentColor" opacity=".82" fontSize="13" fontWeight="500" textAnchor="middle">
            <text x="26" y="224">
              0
            </text>
            <text x="285" y="224">
              {countMode ? total : "100%"}
            </text>
          </g>
        </svg>
        <button
          className="bcroom-value"
          aria-label={"Открыть раздел «" + measures[measure] + "»"}
          title="Перейти к этим проектам"
          disabled={!total}
          onClick={() => openProjects(filters[measure])}
        >
          <strong>{measures[measure]}</strong>
          <span>
            {total ? <span ref={readout} /> : "—"}
            {!countMode && total > 0 && <em>%</em>}
          </span>
          <small>
            {total ? (countMode ? percent + "% каталога" : count + " из " + total) : "Нет данных"}
          </small>
        </button>
      </div>
      <div className="bcroom-measures">
        <i aria-hidden="true" style={{ "--option": measure } as React.CSSProperties} />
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
  scene: "dusk" | "atelier";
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
  openProjects: (mode: ProjectFilter) => void;
  index: number;
  show: (i: number) => void;
  visible: boolean;
  view: (i: number, button: HTMLButtonElement) => void;
};
function Carousel({ items, prefs, setPref, index, show, visible, motion, source, view }: InstrumentsProps) {
  const [zoom, setZoom] = useState(112);
  const [mix, setMix] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState(false);
  const item = items[index],
    n = items.length;
  const next = (step: number) => {
    setReverse(step < 0);
    show(cycle(index + step, n));
  };
  const forward = () => next(mix && n > 2 ? 1 + Math.floor(Math.random() * (n - 1)) : 1);
  const { dragging, handlers, moved } = useCoverDrag<HTMLButtonElement>(n > 1, next);
  const play = motion && prefs.playing && n > 1;
  const running = play && visible && !focus && !hover && !dragging;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(forward, prefs.seconds * 1000);
    return () => clearTimeout(timer);
  }, [running, prefs.seconds, index, mix, n]);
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
      data-project={item.id}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible") && !e.target.closest("[aria-label=Автопоказ]")) setFocus(true);
      }}
      onBlur={() => setFocus(false)}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={"Рассмотреть " + item.title}
        title="Рассмотреть обложку"
        onClick={(e) => {
          if (!e.detail || !moved.current) view(index, e.currentTarget);
        }}
        className="bcroom-album"
        data-reverse={reverse}
        data-drag={dragging}
        {...handlers}
      >
        {items.map((x, i) =>
          Math.abs(i - index) <= 1 || Math.abs(i - index) === n - 1 ? (
            <span
              key={x.id}
              data-current={i === index}
              data-side={n === 2 ? "both" : cycle(index + 1, n) === i ? "next" : "prev"}
            >
              <img
                style={{ transform: "scale(" + zoom / 100 + ")" }}
                alt=""
                draggable={false}
                data-art={x.cover === "/studio/images/phase.webp" ? "phase" : undefined}
                src={artwork(x)}
                loading={i === index ? "eager" : "lazy"}
              />
            </span>
          ) : null
        )}
        <b>{labels[item.kind]}</b>
        <Icon name="expand" size={17} />
        {running && (
          <i
            key={item.id + ":" + prefs.seconds + ":" + mix}
            className="bcroom-progress"
            style={{ animationDuration: prefs.seconds + "s" }}
            aria-hidden="true"
          />
        )}
      </button>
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
      <Dial items={items} motion={motion} openProjects={props.openProjects} />
      <Carousel {...props} />
      <section className="bcroom-tile bcroom-feature bcroom-slides" data-on={playing}>
        <header>
          <div>
            <h2>Автопоказ</h2>
            <small>{!motion ? "Без движения" : playing ? "Смена обложек" : "На паузе"}</small>
          </div>
          <Switch
            label="Листать проекты автоматически"
            disabled={!motion || items.length < 2}
            on={playing}
            toggle={() => set("playing", !playing)}
          />
        </header>
        <Deck items={items} index={props.index} show={props.show} />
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
        <button
          type="button"
          className="bcroom-lamp"
          aria-label={p.lamp ? "Погасить лампу" : "Зажечь лампу"}
          onClick={() => set("lamp", !p.lamp)}
        />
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
          {(preview ? items.slice(0, 3) : Array.from({ length: Math.min(3, online ?? 0) })).map((_, i) => (
            <i key={i} />
          ))}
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
