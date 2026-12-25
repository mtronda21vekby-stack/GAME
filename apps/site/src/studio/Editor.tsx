import React, { useState, useEffect, useRef } from "react";
import { PlatformHeader } from "../components/platform/PlatformHeader";
import { adminLogin, adminLogout } from "../lib/adminSession";
import { isEdition, labels, publicUrl, type Project } from "./model";
import { ProjectArt, Arrow } from "./ProjectArt";
import "./showcase.css";
import "./editor.css";
import "../styles/profile.css";

const endpoint = "/api/admin/studio";
const blank = (): Project => ({
  id: "",
  revision: 0,
  title: "",
  year: new Date().getFullYear(),
  summary: "",
  cover: "",
  url: "",
  kind: "site",
  published: false
});
const errors: Record<string, string> = {
  not_configured: "Вход администратора пока не настроен на сервере.",
  unavailable: "Хранилище проектов временно недоступно.",
  unauthorized: "Сессия завершена. Войдите ещё раз.",
  fields: "Проверьте название, год, описание и адрес проекта.",
  image: "Не удалось сохранить обложку. Выберите другое изображение.",
  origin: "Откройте редактор непосредственно на сайте BLACKCROWN.",
  changed: "Проект уже изменён в другой вкладке. Скопируйте правки и заново откройте запись."
};

async function thumbnail(file: File, phone: boolean) {
  if (
    !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type) ||
    file.size > 20 * 1024 * 1024
  )
    throw new Error("Выберите JPEG, PNG, WebP или AVIF размером до 20 МБ.");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = phone ? 700 : 1440;
    canvas.height = phone ? 1515 : 900;
    const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
    const w = image.naturalWidth * scale,
      h = image.naturalHeight * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error();
    ctx.fillStyle = "#100e18";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, (canvas.width - w) * 0.5, (canvas.height - h) * 0.5, w, h);
    for (const quality of [0.91, 0.82, 0.69, 0.52, 0.38]) {
      const jpeg = canvas.toDataURL("image/jpeg", quality);
      if (jpeg.length < 580000) return jpeg;
    }
    throw new Error();
  } finally {
    URL.revokeObjectURL(url);
  }
}
function payload(work: Project, published: boolean) {
  const { cover, phone, ...rest } = work;
  return {
    ...rest,
    action: "save",
    published,
    url: work.url.trim(),
    cover: cover.startsWith("data:") ? cover.split(",")[1] : undefined,
    phone: phone?.startsWith("data:") ? phone.split(",")[1] : phone === "" ? null : undefined
  };
}

export default function Editor() {
  const [session, setSession] = useState<"checking" | "ready" | "login" | "failed">("checking");
  const [rows, setRows] = useState<Project[]>([]);
  const [work, setWork] = useState<Project | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    void reload(ctrl.signal);
    return () => ctrl.abort();
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const prevent = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    const guard = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest("a[href]:not([target])") &&
        !window.confirm("Закрыть редактор и потерять несохранённые изменения?")
      )
        event.preventDefault();
    };
    window.addEventListener("beforeunload", prevent);
    document.addEventListener("click", guard, true);
    return () => {
      window.removeEventListener("beforeunload", prevent);
      document.removeEventListener("click", guard, true);
    };
  }, [dirty]);
  async function reload(signal?: AbortSignal) {
    try {
      const response = await fetch(endpoint, { signal, cache: "no-store", credentials: "same-origin" });
      const body = await response.json();
      if (signal?.aborted) return;
      if (response.status === 401) {
        setSession("login");
        return;
      }
      if (!response.ok || !body.ok || !Array.isArray(body.projects)) throw new Error(errors[body.reason]);
      setRows(body.projects);
      setSession("ready");
      setError("");
    } catch (e) {
      if (signal?.aborted) return;
      setSession("failed");
      setError(
        e instanceof Error && Object.values(errors).includes(e.message)
          ? e.message
          : "Не удалось загрузить список проектов."
      );
    }
  }
  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const field = e.currentTarget.elements.namedItem("password") as HTMLInputElement;
    setBusy(true);
    setError("");
    const res = await adminLogin(field.value);
    field.value = "";
    if (res.ok) await reload();
    else setError(res.message);
    setBusy(false);
  }
  async function signOut() {
    if (busy || (dirty && !window.confirm("Выйти без сохранения изменений?"))) return;
    setBusy(true);
    if (await adminLogout()) {
      setSession("login");
      setRows([]);
      setWork(null);
      setDirty(false);
      setNotice("");
      setError("");
    } else setError("Не удалось выйти из аккаунта. Повторите попытку.");
    setBusy(false);
  }
  function edit(next: Project | null) {
    if (dirty && !window.confirm("Отменить несохранённые изменения?")) return;
    setWork(next);
    setDirty(false);
    setNotice("");
    setError("");
    setConfirm(false);
    requestAnimationFrame(() => titleRef.current?.focus());
  }
  function change(update: Partial<Project>) {
    setWork((current) => current && { ...current, ...update });
    setDirty(true);
    setConfirm(false);
    setError("");
  }
  async function chooseFile(e: React.ChangeEvent<HTMLInputElement>, phone: boolean) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    e.currentTarget.value = "";
    setBusy(true);
    try {
      const value = await thumbnail(file, phone);
      change(phone ? { phone: value } : { cover: value });
    } catch (e) {
      setError(
        e instanceof Error && e.message.startsWith("Выберите")
          ? e.message
          : "Изображение не удалось обработать. Загрузите другой файл."
      );
    } finally {
      setBusy(false);
    }
  }
  async function submit(project: Project, publish: boolean, remove = false) {
    if (busy) return;
    setError("");
    setNotice("");
    if (!remove && !isEdition(project.id)) {
      if (!project.title.trim() || !project.summary.trim() || !publicUrl(project.url.trim()) || !project.year) {
        setError(errors.fields);
        return;
      }
      if (!project.cover) {
        setError("Загрузите обложку для компьютера.");
        return;
      }
    }
    setBusy(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify(
          remove ? { id: project.id, revision: project.revision, action: "delete" } : payload(project, publish)
        )
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (response.status === 401) setSession("login");
        if (response.status === 409) await reload();
        setError(errors[data.reason] || "Сохранить изменения не удалось.");
        return;
      }
      setDirty(false);
      setWork(null);
      setConfirm(false);
      setNotice(
        remove
          ? "Проект удалён."
          : publish
            ? "Проект опубликован."
            : project.published
              ? "Проект снят с витрины."
              : "Черновик сохранён."
      );
      await reload();
      titleRef.current?.focus();
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch {
      setError("Проверьте подключение и обновите список перед повторным сохранением.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={session === "ready" ? "bcOwner" : "bcIdentity"}>
      <PlatformHeader />
      <main className={session === "ready" ? "bcOwnerMain" : "bcIdentityBody bcPass"} aria-busy={busy}>
        <div className="bcOwnerTop">
          <a href="/sites/">← Сайты и шаблоны</a>
          {session === "ready" && (
            <button type="button" disabled={busy} onClick={signOut}>
              Выйти
            </button>
          )}
        </div>
        <h1 ref={titleRef} tabIndex={-1}>
          {session === "ready" && work ? (work.id ? "Изменить проект" : "Новый проект") : "Редактор витрины"}
        </h1>
        <p role="status">{notice || (session === "checking" ? "Проверяю доступ…" : "")}</p>
        {session === "login" && (
          <form className="bcPassForm" onSubmit={login}>
            <label className="bcEntry">
              Пароль администратора
              <input type="password" name="password" autoComplete="current-password" required />
            </label>
            <button className="bcIdentityAction" disabled={busy}>
              Войти <Arrow side="right" />
            </button>
          </form>
        )}
        {session === "failed" && error && <p role="alert">{error}</p>}
        {session === "failed" && (
          <button type="button" className="bcIdentityAction" disabled={busy} onClick={() => void reload()}>
            Попробовать снова
          </button>
        )}
        {session === "ready" && !work && (
          <>
            <button type="button" className="bcSolid" disabled={busy} onClick={() => edit(blank())}>
              Добавить проект <span aria-hidden="true">＋</span>
            </button>
            <p>Новые работы появятся первыми. Черновики видны только здесь.</p>
            <ul className="bcOwnerList">
              {rows.map((item) => (
                <li key={item.id}>
                  <div>
                    <ProjectArt project={item} lazy />
                  </div>
                  <span>
                    <strong>{item.title}</strong>
                    <small>
                      {labels[item.kind]} · {item.year} ·{" "}
                      {isEdition(item.id) ? "Встроенный проект" : item.published ? "Опубликован" : "Черновик"}
                    </small>
                  </span>
                  <div>
                    <a
                      href={item.published ? "/sites/?project=" + item.id : item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.published ? "На витрине ↗" : "Смотреть ↗"}
                    </a>
                    {!isEdition(item.id) && (
                      <button type="button" disabled={busy} onClick={() => edit(item)}>
                        Изменить
                      </button>
                    )}
                    <button disabled={busy} type="button" onClick={() => submit(item, !item.published)}>
                      {item.published ? "Скрыть" : "Опубликовать"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        {session === "ready" && work && (
          <form
            className="bcOwnerForm"
            onSubmit={(event) => {
              event.preventDefault();
              const intent = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
              void submit(work, intent === "publish" || (!intent && work.published));
            }}
          >
            <fieldset disabled={busy}>
              <label>
                Название
                <input
                  value={work.title}
                  onChange={(e) => change({ title: e.target.value })}
                  maxLength={56}
                  required
                />
              </label>
              <div className="bcOwnerPair">
                <label>
                  Тип
                  <select
                    value={work.kind}
                    onChange={(e) => change({ kind: e.target.value === "site" ? "site" : "template" })}
                  >
                    <option value="site">Сайт</option>
                    <option value="template">Шаблон</option>
                  </select>
                </label>
                <label>
                  Год
                  <input
                    type="number"
                    required
                    min="1990"
                    max="2100"
                    value={work.year || ""}
                    onChange={(e) => change({ year: Number(e.target.value) })}
                  />
                </label>
              </div>
              <label>
                Публичная ссылка
                <input
                  placeholder="https://example.com/"
                  value={work.url}
                  type="url"
                  autoComplete="off"
                  maxLength={1200}
                  required
                  onChange={(e) => change({ url: e.target.value })}
                />
              </label>
              <label>
                Описание
                <textarea
                  value={work.summary}
                  onChange={(e) => change({ summary: e.target.value })}
                  rows={3}
                  maxLength={220}
                  required
                />
              </label>
              {["Обложка для компьютера · 16×10", "Для телефона · 390×844, по желанию"].map((text, i) => (
                <label key={text}>
                  {text}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    onChange={(e) => chooseFile(e, !!i)}
                  />
                </label>
              ))}
              {work.phone && (
                <button className="bcOwnerLink" type="button" onClick={() => change({ phone: "" })}>
                  Убрать мобильную обложку
                </button>
              )}
            </fieldset>
            <aside>
              <span>Предпросмотр</span>
              <div className="bcOwnerPreview">
                {work.cover ? <ProjectArt project={work} /> : <span>Загрузите обложку</span>}
                {work.phone && (
                  <div>
                    <ProjectArt project={work} phone />
                  </div>
                )}
              </div>
              <strong>{work.title || "Название проекта"}</strong>
              <p>{work.summary}</p>
              {publicUrl(work.url.trim()) && (
                <a href={publicUrl(work.url.trim())} target="_blank" rel="noopener noreferrer">
                  Проверить ссылку ↗
                </a>
              )}
            </aside>
            <div className="bcOwnerFormFoot">
              {work.published && (
                <button type="submit" value="publish" className="bcSolid" disabled={busy}>
                  Обновить на сайте
                </button>
              )}
              <button type="submit" value="draft" disabled={busy}>
                {work.published ? "Сохранить и скрыть" : "Сохранить черновик"}
              </button>
              {!work.published && (
                <button type="submit" value="publish" className="bcSolid" disabled={busy}>
                  Опубликовать
                </button>
              )}
              <button type="button" disabled={busy} onClick={() => edit(null)}>
                Отмена
              </button>
              {work.id && (
                <button
                  type="button"
                  className="bcOwnerRemove"
                  disabled={busy}
                  onClick={() => setConfirm(!confirm)}
                >
                  {confirm ? "Отмена удаления" : "Удалить"}
                </button>
              )}
            </div>
            {confirm && (
              <div role="alert" className="bcOwnerDanger">
                Проект и его обложки будут удалены безвозвратно.{" "}
                <button
                  type="button"
                  className="bcOwnerRemove"
                  disabled={busy}
                  onClick={() => submit(work, false, true)}
                >
                  Да, удалить проект
                </button>
              </div>
            )}
          </form>
        )}
        {session !== "failed" && error && (
          <p className="bcOwnerError" role="alert">
            {error}
          </p>
        )}
      </main>
    </div>
  );
}
