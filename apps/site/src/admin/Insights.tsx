import { useEffect, useRef, useState } from "react";
import "./insights.css";

type Props = {
  page: string;
  refreshTick: number;
  auto: boolean;
  expire: () => void;
  onOnline: (n: number | null) => void;
  setup: "retry" | "error" | "ready";
  retrySetup: () => void;
};

const areas = ["site", "lobby", "game"] as const;
type Area = typeof areas[number];
const labels = { all: "Все", site: "Сайт", lobby: "Лобби", game: "Игра" };
type ByApp<T> = Record<Area, T>;
type Counts = Record<string, number>;

type Reading = {
  ok: true;
  kv: boolean;
  provider?: "D1";
  online: number | null;
  uniqueUtcDay?: number | null;
  healthAvailable: boolean;
  stats?: { online: ByApp<number>; uniqueDay: ByApp<number>; uniqueDayTotal: number };
  sessions?: ByApp<string[]>;
  events24h?: { byApp: ByApp<Counts>; total: Counts };
};

const hasMetrics = (r: Reading) => r.kv || r.provider === "D1";
const endpoint = "/api/admin/insights";
const common = { mode: "same-origin", cache: "no-store", credentials: "same-origin", redirect: "error" } as const;
const fmt = (value?: number | null) => value == null ? "—" : value.toLocaleString("ru-RU");

function useReadings({ page, auto, refreshTick, onOnline, expire, setup }: Props, tick: number) {
  const [reading, setReading] = useState<Reading | null>(null);
  const [source, setSource] = useState("");
  const [state, setState] = useState<"loading" | "error" | "ready">("loading");
  const [at, setAt] = useState("");
  const actions = useRef({ onOnline, expire });
  useEffect(() => { actions.current = { onOnline, expire }; }, [onOnline, expire]);

  useEffect(() => {
    if (setup === "retry" || !["home", "reports", "tools"].includes(page)) return;
    const view = page === "reports" ? "reports" : "live";
    let timer: number | undefined;
    let active: AbortController | undefined;
    function stop() {
      window.clearTimeout(timer);
      active?.abort();
      active = undefined;
    }
    async function load() {
      if (document.hidden || active) return;
      const controller = new AbortController();
      active = controller;
      const timeout = window.setTimeout(() => controller.abort(), 18_000);
      let expired = false;
      try {
        const res = await fetch(endpoint + "?view=" + view, { ...common, signal: controller.signal });
        if (active !== controller) return;
        if (res.status === 401 || res.status === 403) {
          expired = true;
          actions.current.expire();
          return;
        }
        if (!res.ok) throw new Error();
        const data: Reading = await res.json();
        if (active !== controller) return;
        if (data.ok !== true || typeof data.kv !== "boolean" || (hasMetrics(data) && !Number.isFinite(data.online))) throw new Error();
        if (view === "reports" && hasMetrics(data) && (!data.events24h?.total || areas.some(area =>
          !Number.isFinite(data.stats?.online?.[area]) || !Number.isFinite(data.stats?.uniqueDay?.[area]) ||
          !Array.isArray(data.sessions?.[area]) || !data.events24h?.byApp?.[area]
        ))) throw new Error();
        setReading(data);
        setSource(page);
        setAt(new Date().toLocaleTimeString("ru-RU"));
        actions.current.onOnline(hasMetrics(data) ? data.online : null);
        setState("ready");
      } catch {
        if (active !== controller) return;
        actions.current.onOnline(null);
        setReading(null);
        setState("error");
      } finally {
        window.clearTimeout(timeout);
        if (active === controller) {
          active = undefined;
          if (!expired && auto && !document.hidden) timer = window.setTimeout(load, view === "reports" ? 30_000 : 10_000);
        }
      }
    }
    function visibility() {
      if (document.hidden) stop();
      else void load();
    }
    setState("loading");
    void load();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [page, auto, refreshTick, tick, setup]);

  return { reading: source === page ? reading : null, state, at };
}

const tones = { site: "#91e9ff", lobby: "#89e9b7", game: "#ffc872" };

function Share({ area, values }: { area: Area | "all"; values: ByApp<number> }) {
  const total = areas.reduce((n, key) => n + values[key], 0);
  const selected = area === "all" ? areas : [area];
  const share = (key: Area) => total ? 100 * values[key] / total : 0;
  const name = selected.map(key => labels[key] + " " + Math.round(share(key)) + "%").join(", ");
  return <svg className="bci-share" role="img" aria-label={total ? name : "Нет активных сессий"} viewBox="0 0 64 64">
    <g fill="none" strokeWidth={6} transform="rotate(-90 32 32)">
      <circle cx={32} cy={32} r={26} stroke="rgba(255,255,255,.13)" />
      {selected.map((key, i) => (
        <circle key={key} cx={32} cy={32} r={26} pathLength="100" stroke={tones[key]}
          strokeDasharray={share(key) + " 100"} strokeDashoffset={-selected.slice(0, i).reduce((n, k) => n + share(k), 0)} />
      ))}
    </g>
    {area !== "all" && total > 0 && <text x={32} y={37} textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">{Math.round(share(area))}%</text>}
  </svg>;
}

function Reports({ reading }: { reading: Reading }) {
  const [scope, setScope] = useState<Area | "all">("all");
  const { stats, sessions, events24h } = reading;
  if (!stats || !sessions || !events24h) return null;
  const counts = scope === "all" ? events24h.total : events24h.byApp[scope];
  const ranked = Object.entries(counts).filter(([, n]) => Number.isFinite(n) && n >= 0).sort((a, b) => b[1] - a[1]);
  const peak = ranked[0]?.[1] || 1;

  return <>
    <div className="bci-cards">
      {(["all", ...areas] as const).map((area) => (
        <button key={area} type="button" className="bci-panel bci-number" aria-pressed={area === scope}
          onClick={() => setScope(area)}>
          <Share area={area} values={stats.online} />
          <span>{labels[area]}</span>
          <strong>{fmt(area === "all" ? reading.online : stats.online[area])}</strong>
          <small>Сейчас онлайн</small>
          <span className="bci-day">{fmt(area === "all" ? stats.uniqueDayTotal : stats.uniqueDay[area])} за день UTC</span>
        </button>
      ))}
    </div>
    <div className="bci-columns">
      <section className="bci-panel">
        <h3>События · {labels[scope]}</h3>
        <p>Последние 24 часа</p>
        {!ranked.length && <p>Событий пока нет.</p>}
        {ranked.map(([name, value]) => (
          <div key={name} className="bci-bar">
            <span>{name}</span><strong>{fmt(value)}</strong>
            <div><i style={{ transform: "scaleX(" + value / peak + ")" }} /></div>
          </div>
        ))}
      </section>
      <section className="bci-panel">
        <h3>Активные сессии</h3>
        <p>До 200 записей на раздел. ID сокращены.</p>
        {areas.filter(area => scope === "all" || scope === area).map(area => (
          <details key={area} className="bci-list">
            <summary>{labels[area]} · {fmt(sessions[area].length)}</summary>
            {sessions[area].map((id, i) => <code key={i}>{id}</code>)}
            {!sessions[area].length && <p>Нет активных сессий.</p>}
          </details>
        ))}
      </section>
    </div>
    <small>В общей сумме один посетитель может учитываться в нескольких разделах.</small>
  </>;
}

const services = [
  ["studio", "Сайты и шаблоны", "D1"],
  ["content", "Контент", "D1"],
  ["media", "Медиа", "R2"],
  ["copies", "Копии", "KV"],
  ["metrics", "Метрики", "KV"],
] as const;
const verdict = {
  readable: "Чтение доступно",
  bundled: "Встроенный каталог",
  unsigned: "Чтение доступно, загрузка не настроена",
  missing: "Не подключено",
  unavailable: "Ошибка чтения",
};
type Results = Record<(typeof services)[number][0], keyof typeof verdict>;

function Connections({ tick, refreshTick, expire }: Pick<Props, "refreshTick" | "expire"> & { tick: number }) {
  const [providers, setProviders] = useState<Partial<Record<keyof Results, string>>>({});
  const [checks, setChecks] = useState<Results | "error" | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    let current = true;
    setChecks(null);
    async function load() {
      try {
        const res = await fetch(endpoint + "?view=connections", { ...common, signal: controller.signal });
        if (!current) return;
        if (res.status === 401 || res.status === 403) return expire();
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data?.ok !== true || services.some(([id]) =>
          !Object.prototype.hasOwnProperty.call(verdict, data.connections?.[id])
        )) throw new Error();
        if (current) {
          setProviders(data.providers ?? {});
          setChecks(data.connections);
        }
      } catch {
        if (current) setChecks("error");
      } finally {
        window.clearTimeout(timer);
      }
    }
    void load();
    return () => {
      current = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [tick, refreshTick, expire]);

  return <section className="bci-panel bci-connections" aria-labelledby="bci-connections-title">
    <h3 id="bci-connections-title">Подключения</h3>
    {!checks ? <p role="status">Проверяем доступ к хранилищам…</p> :
      checks === "error" ? <p role="alert">Не удалось проверить подключения. Нажмите «Обновить».</p> :
      <dl>{services.map(([id, label, storage]) =>
        <div key={id}>
          <dt>{label} <small>{providers[id] ?? storage}</small></dt>
          <dd data-state={checks[id]}>{verdict[checks[id]]}</dd>
        </div>
      )}</dl>}
    <small>Проверяем чтение из хранилищ. Для проверки записи метрик нажмите «Проверить запись».</small>
  </section>;
}

function Tools({ reading, expire }: { reading: Reading; expire: () => void }) {
  const [busy, setBusy] = useState("");
  const [result, setResult] = useState("");
  const pending = useRef<AbortController>();
  useEffect(() => () => pending.current?.abort(), []);
  async function run(action: string) {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15_000);
    setBusy(action);
    setResult("");
    try {
      const response = await fetch(endpoint, {
        ...common, method: "POST", referrerPolicy: "origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }), signal: controller.signal,
      });
      if (response.status === 401 || response.status === 403) return expire();
      if (!response.ok || (await response.json()).ok !== true) throw new Error();
      setResult(action === "health" ? "Запись и чтение подтверждены." : "Событие записано · " + action);
    } catch {
      setResult("Запись не подтверждена. Проверьте хранилище метрик.");
    } finally {
      window.clearTimeout(timeout);
      pending.current = undefined;
      setBusy("");
    }
  }
  return <>
    <div className="bci-columns">
      <section className="bci-panel">
        <h3>Хранилище {reading.provider ?? "KV"}</h3>
        <p>Метрики · {hasMetrics(reading) ? "подключены" : "недоступны"}</p>
        <p>Онлайн · {fmt(reading.online)}<br />За день UTC · {fmt(reading.uniqueUtcDay)}</p>
        <p>{reading.provider === "D1"
          ? "Проверка создаёт, читает и удаляет запись в одной транзакции. Она не попадает в статистику."
          : "Проверка записывает временный ключ на 60 секунд и сразу читает его."}</p>
        <button type="button" className="bci-action" disabled={!!busy || !reading.healthAvailable} onClick={() => run("health")}>
          {!reading.healthAvailable ? "Привязка не настроена" : busy === "health" ? "Проверка…" : "Проверить запись"}
        </button>
      </section>
      <section className="bci-panel">
        <h3>Тестовые события</h3>
        <p>Каждая отправка добавит одно событие в статистику за 24 часа.</p>
        {(["admin_tool_click", "admin_ping_lobby", "admin_test"] as const).map(name => (
          <button type="button" key={name} className="bci-send" disabled={!!busy || !hasMetrics(reading)} onClick={() => run(name)}>
            <span>{name === "admin_tool_click" ? "Сайт" : "Лобби"} · {name}</span>
            <span>{busy === name ? "Отправка…" : "Отправить"}</span>
          </button>
        ))}
      </section>
    </div>
    <div role="status">{result}</div>
  </>;
}

export function Insights(props: Props) {
  const [tick, setTick] = useState(0);
  const { reading, state, at } = useReadings(props, tick);
  if (props.page !== "reports" && props.page !== "tools") return null;
  const reports = props.page === "reports";
  const refresh = () => setTick(n => n + 1);

  return <div className="bci-root">
    <div className="bci-header">
      <h2>{reports ? "Аудитория" : "Диагностика"}</h2>
      <small role="status">{state === "loading" ? "Загрузка…" : state === "error" ? "Ошибка загрузки" : (reports ? "Обновлено в " : "Метрики в ") + at}</small>
      <button type="button" className="bci-action" disabled={state === "loading"} onClick={refresh}>Обновить</button>
    </div>
    {!reports && props.setup === "error" && <div className="bci-panel bci-header">
      <small role="alert">Не все хранилища удалось подготовить. Доступные разделы продолжают работать.</small>
      <button type="button" className="bci-action" onClick={props.retrySetup}>Повторить подключение</button>
    </div>}
    {!reports && (props.setup === "retry" ? <p role="status">Подключаем хранилища…</p> :
      <Connections tick={tick} refreshTick={props.refreshTick} expire={props.expire} />)}
    {state === "error" && <div className="bci-panel" role="alert">Не удалось загрузить метрики. Повторите запрос.</div>}
    {reading && reports && (hasMetrics(reading) ? <Reports reading={reading} /> :
      <div className="bci-panel">Хранилище метрик не подключено. Отчёты недоступны.</div>)}
    {reading && !reports && <Tools reading={reading} expire={props.expire} />}
  </div>;
}
