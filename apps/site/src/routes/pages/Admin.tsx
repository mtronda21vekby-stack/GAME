import React, { useCallback, useEffect, useRef, useState } from "react";
import { adminLogin, adminLogout } from "../../lib/adminSession";
import { type Project } from "../../studio/model";
import { useOptics } from "../../admin/Optics";
import { Desk } from "../../admin/Desk";
import { Icon } from "../../admin/Art";
import { isProject } from "../../admin/model";
import { Insights } from "../../admin/Insights";
import { Workbench } from "../../admin/Workbench";

class LoginUnavailable extends Error {}

async function session(signal?: AbortSignal) {
  const r = await fetch("/api/admin/session", {
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    headers: { accept: "application/json" },
    signal,
  });
  if (r.status === 401 || r.status === 403) return false;
  if (!r.headers.get("content-type")?.includes("application/json")) throw Error();
  const result = await r.json();
  if (r.status === 503 && result?.reason === "not_configured") throw new LoginUnavailable();
  if (!r.ok || typeof result?.ok !== "boolean") throw Error();
  return result.ok === true;
}

function Workspace({ expire, logout }: { expire: () => void; logout: () => void }) {
  const [items, setItems] = useState<Project[]>([]);
  const [source, describe] = useState("Загрузка каталога…");
  const [revision, refresh] = useState(0);
  useEffect(() => {
    const ac = new AbortController();
    const timer = window.setTimeout(() => ac.abort(), 12000);
    let current = true;
    fetch("/api/admin/studio", {
      cache: "no-store",
      credentials: "same-origin",
      redirect: "error",
      signal: ac.signal,
    })
      .then(async (r) => {
        if (r.status === 401 || r.status === 403) {
          if (current) expire();
          return;
        }
        if (!r.ok) throw Error();
        const result = await r.json();
        if (result?.ok !== true || !Array.isArray(result.projects) || !result.projects.every(isProject))
          throw Error();
        if (current) {
          setItems(result.projects);
          describe(result.projects.length ? "Каталог BLACKCROWN" : "Каталог пуст");
        }
      })
      .catch(() => {
        if (current) {
          describe("Каталог недоступен. Обновите данные в меню «+».");
          setItems([]);
        }
      })
      .finally(() => clearTimeout(timer));
    return () => {
      current = false;
      clearTimeout(timer);
      ac.abort();
    };
  }, [expire, revision]);
  return (
    <Desk items={items} source={source} refresh={() => refresh((n) => n + 1)} logout={logout}>
      {(controls) => (
        <>
          <Workbench {...controls} expire={expire} />
          <Insights {...controls} expire={expire} />
        </>
      )}
    </Desk>
  );
}

export function Admin() {
  const [mode, setMode] = useState<"checking" | "locked" | "unavailable" | "ready">("checking");
  const gate = useRef<HTMLElement>(null);
  useOptics(gate, mode);
  const [busy, lock] = useState(false);
  const [error, setError] = useState("");
  const generation = useRef(0);
  const expire = useCallback(() => {
    generation.current++;
    setMode("locked");
    setError("Сессия истекла. Войдите снова.");
  }, []);
  useEffect(() => {
    if (mode === "locked" || mode === "unavailable") return;
    let ac: AbortController | undefined;
    const check = async () => {
      if (document.hidden || ac) return;
      const id = generation.current;
      ac = new AbortController();
      const timer = setTimeout(() => ac?.abort(), 10000);
      try {
        const ok = await session(ac.signal);
        if (id !== generation.current) return;
        if (ok) setMode("ready");
        else if (mode === "ready") expire();
        else setMode("locked");
      } catch (failure) {
        if (id === generation.current) {
          setMode("unavailable");
          setError(failure instanceof LoginUnavailable
            ? "Вход администратора пока не настроен на сервере."
            : "Не удалось проверить доступ. Проверьте подключение и повторите попытку.");
        }
      } finally {
        clearTimeout(timer);
        ac = undefined;
      }
    };
    if (mode === "checking") void check();
    const timer = window.setInterval(check, 60000);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", check);
    return () => {
      generation.current++;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", check);
      ac?.abort();
    };
  }, [mode, expire]);
  const logout = async () => {
    generation.current++;
    setMode("locked");
    setError("");
    lock(true);
    try {
      if (!(await adminLogout()) || (await session())) throw Error();
    } catch {
      setError("Выход на сервере не подтверждён. Проверьте соединение и завершите сеанс повторно.");
    } finally {
      lock(false);
    }
  };
  if (mode === "ready") return <Workspace expire={expire} logout={logout} />;
  return (
    <main ref={gate} className="bc-desk bcroom-gate">
      <div className="bcroom-background" aria-hidden="true" />
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy || mode !== "locked") return;
          const form = e.currentTarget;
          const password = String(new FormData(form).get("password") ?? "").trim();
          if (!password) {
            setError("Введите пароль.");
            return;
          }
          lock(true);
          setError("");
          try {
            const result = await adminLogin(password);
            form.reset();
            if (!result.ok) {
              setError(result.message);
              return;
            }
            if (!(await session())) throw Error();
            setMode("ready");
          } catch {
            setError("Сервер не подтвердил сессию. Проверьте подключение и cookies.");
          } finally {
            lock(false);
          }
        }}
      >
        <canvas className="bcroom-optics" aria-hidden="true" />
        <a href="/">
          <Icon name="crown" size={27} /> BLACKCROWN
        </a>
        <h1>Панель управления</h1>
        {mode === "checking" ? (
          <p role="status">Проверяем доступ…</p>
        ) : mode === "unavailable" ? (
          <>
            <p role="alert">{error}</p>
            <button type="button" onClick={() => { setError(""); setMode("checking"); }}>
              Проверить снова
            </button>
          </>
        ) : (
          <>
            <label>
              Пароль администратора
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                disabled={busy}
              />
            </label>
            {error && <p role="alert">{error}</p>}
            <button type="submit" disabled={busy}>
              {busy ? "Проверка…" : "Войти"}
            </button>
          </>
        )}
        <a href="/admin/sites">Сайты и шаблоны</a>
      </form>
    </main>
  );
}
export default Admin;
