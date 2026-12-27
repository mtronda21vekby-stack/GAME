import { useCallback, useEffect, useRef, useState } from "react";
import "./workbench.css";

type Block = { id: string; kind: string; title?: string | null; data: unknown };
type Draft = Omit<Block, "data"> & { json: string };
type Snapshot = { kind: "content_snapshot_v1"; at: number; blocks: Block[] };
type Props = {
  page: string;
  onPage: (page: "content" | "media" | "copies") => void;
  expire: () => void;
  createTick: number;
  refreshTick: number;
};

const contentPath = "/api/admin/content";
const copiesPath = "/api/admin/snapshots";
const invalid = "Сервер вернул неполные данные.";
const types = [
  "image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic", "image/heif",
  "video/mp4", "video/webm", "video/quicktime", "video/ogg", "audio/mpeg", "audio/mp4",
  "audio/x-m4a", "audio/aac", "audio/ogg", "audio/wav", "audio/x-wav", "audio/webm", "audio/flac"
];

class SessionExpired extends Error {}

async function request<T>(url: string, signal: AbortSignal, payload?: unknown): Promise<T> {
  const method = payload === undefined ? "GET" : payload instanceof File ? "PUT" : "POST";
  const res = await fetch(url, {
    method, signal, credentials: "same-origin", cache: "no-store", mode: "same-origin", redirect: "error",
    // The document uses no-referrer. Supply Origin for same-site writes, never the page path.
    referrerPolicy: method === "GET" ? "no-referrer" : "origin",
    headers: { Accept: "application/json", ...(method === "GET" ? {} : {
      "Content-Type": payload instanceof File ? payload.type : "application/json",
    }) },
    body: payload instanceof File ? payload : JSON.stringify(payload),
  });
  if (res.status === 401 || res.status === 403) throw new SessionExpired();
  if (res.status === 413) throw new Error("Размер файла превышает лимит сервера.");
  if (res.status === 415) throw new Error("Этот формат не поддерживается.");
  if (res.status === 404) throw new Error("Данные не найдены. Обновите список.");
  if (res.status === 503) throw new Error("Хранилище недоступно. Проверьте подключение.");
  if (!res.ok) throw new Error("Сервер отклонил запрос. Повторите попытку.");
  const value = await res.json().catch(() => null);
  if (!value || typeof value !== "object" || value.ok === false) throw new Error(invalid);
  return value as T;
}

function validBlocks(blocks: unknown): blocks is Block[] {
  return Array.isArray(blocks) && blocks.every(b => b && typeof b.id === "string" && b.id.trim() &&
    typeof b.kind === "string" && b.kind.trim() && (b.title == null || typeof b.title === "string") &&
    "data" in b) && new Set(blocks.map(b => b.id)).size === blocks.length;
}

async function readBlocks(signal: AbortSignal) {
  const { blocks } = await request<{ blocks: Block[] }>(contentPath, signal);
  if (!validBlocks(blocks)) throw new Error(invalid);
  return blocks;
}

// Keep jobs independent so changing tabs during an upload never sends its status to the editor.
function useJob(expire: Props["expire"]) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => {
    pending.current?.abort();
    pending.current = null;
  }, []);
  const onExpired = useRef(expire);
  onExpired.current = expire;
  const run = useCallback(async (label: string, task: (signal: AbortSignal) => Promise<string>) => {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setMessage(label);
    try {
      const feedback = await task(controller.signal);
      if (!controller.signal.aborted) setMessage(feedback);
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof SessionExpired) onExpired.current();
      else setMessage(error instanceof Error && !(error instanceof TypeError)
        ? error.message : "Проверьте соединение и повторите попытку.");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }, []);
  return { run, busy, message, setMessage };
}

function asDraft({ id, title, kind, data }: Block): Draft {
  return { id, title, kind, json: JSON.stringify(data, null, 2) };
}

function sameBlock(a: Block, b: Block) {
  return a.kind === b.kind && (a.title ?? "") === (b.title ?? "") &&
    JSON.stringify(a.data) === JSON.stringify(b.data);
}

function displayTime(at: number) {
  return new Date(at).toLocaleString("ru-RU", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
}

export function Workbench({ page, onPage, expire, createTick, refreshTick }: Props) {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [read, setRead] = useState(false);
  const [drafts, setDrafts] = useState(new Map<string, Draft>());
  const [selected, setSelected] = useState("");
  const [confirm, setConfirm] = useState<"publish" | "discard" | null>(null);
  const editor = useJob(expire);
  const lastCreate = useRef(0);
  const isEditor = page === "content";

  function select(id: string) {
    setSelected(id);
    setConfirm(null);
    editor.setMessage("");
  }
  function create() {
    const block = asDraft({ id: crypto.randomUUID(), title: "Новый блок", kind: "cards", data: { items: [] } });
    setDrafts(prev => new Map(prev).set(block.id, block));
    select(block.id);
  }
  useEffect(() => {
    if (createTick > lastCreate.current) create();
    lastCreate.current = createTick;
  }, [createTick]);

  useEffect(() => {
    if (!drafts.size) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [drafts.size]);

  const reload = useCallback(() => {
    setConfirm(null);
    void editor.run("Читаем блоки…", async signal => {
      setRead(false);
      setBlocks(await readBlocks(signal));
      setRead(true);
      return "";
    });
  }, [editor.run]);
  useEffect(() => {
    setConfirm(null);
    if (isEditor) reload();
  }, [isEditor, refreshTick, reload]);

  const incoming = drafts.get(selected);
  const remote = blocks.find(b => b.id === selected);
  const current = incoming ?? (remote ? asDraft(remote) : drafts.values().next().value ??
    (blocks.length ? asDraft(blocks[0]) : undefined));
  const rows = [...drafts.values(), ...blocks.filter(b => !drafts.has(b.id))];
  const dirty = current && drafts.has(current.id);

  function edit(change: Partial<Draft>) {
    if (!current) return;
    const next = { ...current, ...change };
    setSelected(next.id);
    setDrafts(prev => new Map(prev).set(next.id, next));
    setConfirm(null);
    editor.setMessage("");
  }
  function forget(id: string) {
    setDrafts(prev => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    setConfirm(null);
  }
  function publish(draft: Draft) {
    const { id, title, kind, json } = draft;
    if (!kind.trim()) return editor.setMessage("Укажите тип блока.");
    let data: unknown;
    try {
      data = JSON.parse(json);
    } catch {
      return editor.setMessage("Исправьте синтаксис JSON.");
    }
    const outgoing = { id, title, kind: kind.trim(), data };
    const existing = blocks.find(b => b.id === id);
    if (existing && sameBlock(existing, outgoing)) return editor.setMessage("Изменений для публикации нет.");
    if (!read) return editor.setMessage("Обновите список с сервера перед публикацией.");
    if (confirm !== "publish") {
      setConfirm("publish");
      editor.setMessage("Данные этого блока станут публичными.");
      return;
    }
    void editor.run("Публикуем…", async signal => {
      const response = await request<{ ok: boolean }>(contentPath, signal, { blocks: [outgoing] });
      if (response.ok !== true) throw new Error(invalid);
      setBlocks(prev => [outgoing, ...prev.filter(b => b.id !== id)]);
      forget(id);
      return "Блок опубликован.";
    });
  }

  function stage(updated: Block[]) {
    setDrafts(prev => {
      const next = new Map(prev);
      for (const block of updated) next.set(block.id, asDraft(block));
      return next;
    });
    select(updated[0].id);
    onPage("content");
  }

  const name = (b: Block | Draft) => b.title?.trim() || b.kind;
  const copies = useCopies({ active: page === "copies", expire, refreshTick, drafts, stage });
  const media = useMedia({ active: page === "media", expire });
  if (!isEditor && !copies && !media) return null;
  return (
    <div className="bcw-root">
      {isEditor && <div className="bcw-layout">
        <section className="bcw-card bcw-side">
          <div className="bcw-bar">
            <h2>Блоки{read && <span className="bcw-count">{blocks.length}</span>}</h2>
            <button className="bcw-btn" onClick={create} disabled={editor.busy}>Новый блок</button>
          </div>
          {current && <>
            <select className="bcw-field bcw-select" aria-label="Выбрать блок" value={current.id}
              disabled={editor.busy} onChange={e => select(e.target.value)}>
              {rows.map(b => <option key={b.id} value={b.id}>{name(b)} · {b.id.slice(0, 6)}</option>)}
            </select>
            <div className="bcw-list" aria-label="Список блоков">
              {rows.map(b => <button className="bcw-row" key={b.id} disabled={editor.busy} aria-pressed={current.id === b.id}
                onClick={() => select(b.id)}>
                <strong>{name(b)}</strong>
                <span>{drafts.has(b.id) && "Черновик · "}{b.kind} · {b.id.slice(0, 6)}</span>
              </button>)}
            </div>
          </>}
          <button className="bcw-btn bcw-quiet" disabled={editor.busy} onClick={reload}>Обновить список</button>
        </section>
        <section className="bcw-card">
          {current ? <>
            <div className="bcw-bar">
              <h2>{dirty ? "Черновик" : "Редактор"}</h2>
              <span className="bcw-meta">{current.id}</span>
            </div>
            <div className="bcw-fields">
              <label>Название<input className="bcw-field" value={current.title ?? ""} disabled={editor.busy}
                onChange={e => edit({ title: e.target.value })} /></label>
              <label>Тип<input className="bcw-field" value={current.kind} disabled={editor.busy}
                onChange={e => edit({ kind: e.target.value })} /></label>
            </div>
            <label>Данные JSON
              <textarea className="bcw-field bcw-json" disabled={editor.busy} value={current.json}
                autoCorrect="off" spellCheck={false} autoCapitalize="none" onChange={e => edit({ json: e.target.value })} />
            </label>
            <div className="bcw-actions">
              {confirm ? <>
                <button className="bcw-btn" disabled={editor.busy} onClick={() => select(current.id)}>Отмена</button>
                <button className="bcw-btn bcw-primary" disabled={editor.busy} onClick={() => {
                  if (confirm === "publish") publish(current);
                  else { forget(current.id); editor.setMessage("Черновик сброшен."); }
                }}>Подтвердить</button>
              </> : <>
                {dirty && <button className="bcw-btn" disabled={editor.busy} onClick={() => {
                  setConfirm("discard");
                  editor.setMessage("Сбросить неопубликованные правки этого блока?");
                }}>Сбросить</button>}
                <button className="bcw-btn bcw-primary" disabled={!dirty || editor.busy}
                  onClick={() => publish(current)}>Опубликовать</button>
              </>}
            </div>
          </> : <h2>{editor.message ? "Контент" : "Блоков пока нет"}</h2>}
          <div role="status" className="bcw-meta">{editor.message}</div>
        </section>
      </div>}
      {copies}
      {media}
    </div>
  );
}

type CopiesProps = Pick<Props, "refreshTick" | "expire"> & {
  active: boolean;
  drafts: Map<string, Draft>;
  stage: (updated: Block[]) => void;
};

function useCopies({ active, expire, refreshTick, drafts, stage }: CopiesProps) {
  const [storedIds, setIds] = useState<string[]>();
  const ids = storedIds ?? [];
  const [selected, setSelected] = useState("");
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [replace, setReplace] = useState(false);
  const visible = useRef(active);
  useEffect(() => {
    visible.current = active;
    return () => { visible.current = false; };
  }, [active]);
  const { run, busy, message, setMessage } = useJob(expire);
  const reload = useCallback(() => run("Загружаем копии…", async signal => {
    const data = await request<{ ok: boolean; ids: string[] }>(copiesPath, signal);
    if (data.ok !== true || !Array.isArray(data.ids) || data.ids.some(id => typeof id !== "string" || !id))
      throw new Error(invalid);
    setIds(data.ids);
    setSelected("");
    setSnapshot(undefined);
    return data.ids.length ? "" : "Список копий пуст.";
  }), [run]);
  useEffect(() => {
    setReplace(false);
    if (active) void reload();
  }, [active, refreshTick, reload]);

  function preview(id: string) {
    setReplace(false);
    setSelected(id);
    setSnapshot(undefined);
    void run("Открываем копию…", async signal => {
      const data = await request<{ ok: boolean; id: string; payload: Snapshot }>(copiesPath + "?id=" + encodeURIComponent(id), signal);
      const value = data.payload;
      if (data.ok !== true || data.id !== id || value?.kind !== "content_snapshot_v1" ||
          !Number.isFinite(value.at) || !validBlocks(value.blocks)) throw new Error(invalid);
      setSnapshot(value);
      return "";
    });
  }
  function save() {
    setReplace(false);
    void run("Сохраняем копию…", async signal => {
      const blocks = await readBlocks(signal);
      const next: Snapshot = { kind: "content_snapshot_v1", at: Date.now(), blocks };
      const { ok, id } = await request<{ ok: boolean; id: string }>(copiesPath, signal, next);
      if (ok !== true || typeof id !== "string" || !id) throw new Error(invalid);
      setIds(prev => [id, ...(prev ?? []).filter(old => old !== id)]);
      setSelected(id);
      setSnapshot(next);
      return "Копия создана.";
    });
  }
  if (!active) return null;
  function restore(copy: Snapshot) {
    void run("Сравниваем с сервером…", async signal => {
      const live = new Map((await readBlocks(signal)).map(block => [block.id, block]));
      if (!visible.current) return "";
      const changed = copy.blocks.filter(block => {
        const current = live.get(block.id);
        return !current || !sameBlock(current, block);
      });
      if (!changed.length) return "Данные на сервере уже совпадают с копией.";
      if (!replace && changed.some(block => drafts.has(block.id))) {
        setReplace(true);
        return "Заменить локальные черновики с совпадающими ID?";
      }
      stage(changed);
      return "";
    });
  }
  return (
    <div className="bcw-layout">
      <section className="bcw-card bcw-side">
        <div className="bcw-bar">
          <h2>Копии{storedIds && <span className="bcw-count">{ids.length}</span>}</h2>
          <button className="bcw-btn bcw-primary" onClick={save} disabled={busy}>Создать копию</button>
        </div>
        <span className="bcw-meta">Только данные с сервера. Срок хранения 30 дней.</span>
        {ids.length > 0 && <div className="bcw-list bcw-history">
          {ids.map(id => {
            const at = /^[a-f\d]+_/i.test(id) ? parseInt(id.split("_")[0], 16) : 0;
            return <button key={id} disabled={busy} aria-pressed={selected === id} className="bcw-row" onClick={() => preview(id)}>
              <strong>{at > 0 && at < 8.64e15 ? displayTime(at) : id}</strong>
              <span>{id}</span>
            </button>;
          })}
        </div>}
        <button className="bcw-btn bcw-quiet" disabled={busy} onClick={reload}>Обновить список</button>
      </section>
      <section className="bcw-card">
        <h2>{snapshot ? displayTime(snapshot.at) : "Просмотр копии"}</h2>
        {snapshot ? <>
          <div className="bcw-bar">
            <span>Блоков в копии · {snapshot.blocks.length}</span>
            <button className="bcw-btn bcw-primary" disabled={busy || !snapshot.blocks.length} onClick={() => restore(snapshot)}>{replace ? "Заменить черновики" : "В редактор"}</button>
            {replace && <button className="bcw-btn" onClick={() => { setReplace(false); setMessage(""); }}>Отмена</button>}
          </div>
          <span className="bcw-meta">Правки попадут в черновики. Каждый блок публикуется отдельно.</span>
        </> : <span className="bcw-meta">Выберите копию, чтобы проверить её содержимое до восстановления.</span>}
        <div role="status" className="bcw-meta">{message}</div>
        {snapshot && <pre className="bcw-json">{JSON.stringify(snapshot.blocks, null, 2)}</pre>}
      </section>
    </div>
  );
}

function useMedia({ active, expire }: { active: boolean; expire: Props["expire"] }) {
  const picker = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File>();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [unsupported, setUnsupported] = useState(false);
  const { busy, run, message, setMessage } = useJob(expire);
  useEffect(() => {
    if (!file || !active) return;
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file, active]);

  function choose(next?: File) {
    if (busy || !next) return;
    setUnsupported(false);
    setResult("");
    setUrl("");
    if (!types.includes(next.type) || !next.size) {
      setFile(undefined);
      return setMessage("Выберите непустой файл поддерживаемого формата.");
    }
    setFile(next);
    setMessage("");
  }

  function upload(item: File) {
    void run("Загружаем файл…", async signal => {
      const { uploadUrl, publicUrl } = await request<{ uploadUrl: string; publicUrl: string }>(
        "/api/admin/upload-url", signal, { filename: item.name, contentType: item.type }
      );
      if (typeof uploadUrl !== "string" || !uploadUrl.startsWith("/api/admin/upload?") ||
          typeof publicUrl !== "string" || !/^\/media\/[\w-]+\.[a-z0-9]+$/.test(publicUrl)) throw new Error(invalid);
      const response = await request<{ ok: boolean; publicUrl: string }>(uploadUrl, signal, item);
      if (response.ok !== true || response.publicUrl !== publicUrl) throw new Error(invalid);
      setResult(publicUrl);
      // Telemetry cannot turn a successful upload into a retry.
      void request("/api/metrics/event", signal, { app: "site", name: "upload_media", n: 1 }).catch(error => {
        if (error instanceof SessionExpired) expire();
      });
      return "Файл загружен.";
    });
  }

  if (!active) return null;
  return (
    <section className="bcw-card bcw-media" onDragOver={e => e.preventDefault()}
      onDrop={e => { e.preventDefault(); choose(e.dataTransfer.files[0]); }}>
      <div className="bcw-plate">
        {unsupported ? <span className="bcw-meta">Предпросмотр недоступен</span> : file && url ? (
          file.type.startsWith("image/") ? <img src={url} alt={file.name} onError={() => setUnsupported(true)} /> :
            file.type.startsWith("video/") ? <video playsInline controls preload="metadata" src={url} onError={() => setUnsupported(true)} /> :
              <audio controls preload="metadata" src={url} onError={() => setUnsupported(true)} />
        ) : <span className="bcw-prints" aria-hidden="true"><i /><i /><i /></span>}
      </div>
      <div className="bcw-asset">
        <h2>Медиафайл</h2>
        {file ? <>
          <strong>{file.name}</strong>
          <span className="bcw-meta">{file.type} · {file.size.toLocaleString("ru-RU")} байт</span>
        </> : <span className="bcw-meta">Перетащите сюда изображение, видео или аудио.</span>}
        <input hidden type="file" ref={picker} accept={types.join(",")} aria-label="Медиафайл"
          onChange={e => { choose(e.target.files?.[0]); e.target.value = ""; }} />
        <div className="bcw-actions">
          <button className="bcw-btn" disabled={busy} onClick={() => picker.current?.click()}>Выбрать файл</button>
          {file && !result && <button disabled={busy} className="bcw-btn bcw-primary" onClick={() => upload(file)}>Загрузить</button>}
        </div>
        {result ? <>
          <label>Публичная ссылка
            <input className="bcw-field" value={result} readOnly onFocus={e => e.target.select()} />
          </label>
          <div className="bcw-actions">
            <a className="bcw-btn" target="_blank" rel="noopener noreferrer" href={result}>Открыть</a>
            <button className="bcw-btn bcw-primary" onClick={async () => {
              try {
                await navigator.clipboard.writeText(new URL(result, location.origin).href);
                setMessage("Ссылка скопирована.");
              } catch { setMessage("Выделите ссылку и скопируйте её вручную."); }
            }}>Скопировать</button>
          </div>
        </> : <span className="bcw-meta">После загрузки файл будет доступен по публичной ссылке.</span>}
        <div role="status" className="bcw-meta">{message}</div>
      </div>
    </section>
  );
}
