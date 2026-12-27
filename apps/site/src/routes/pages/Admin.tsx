import React, { useCallback, useEffect, useRef, useState } from "react";
import { adminLogin, adminLogout } from "../../lib/adminSession";
import { type Project } from "../../studio/model";
import { useOptics } from "../../admin/Optics";
import { Desk } from "../../admin/Desk";
import { Icon } from "../../admin/Art";
import { isProject } from "../../admin/model";
import { Insights } from "../../admin/Insights";
import { Workbench, type DraftCache } from "../../admin/Workbench";
import { AccessField, type AccessMotion } from "../../admin/AccessField";

class LoginUnavailable extends Error {}

async function session(controller = new AbortController()) {
  // Include cookie verification after login/logout in the same deadline as
  // periodic checks. A stalled response must never leave the gate disabled.
  const timer = window.setTimeout(() => controller.abort(), 10_000);
  try {
    const r = await fetch("/api/admin/session", {
      credentials: "same-origin",
      mode: "same-origin",
      cache: "no-store",
      redirect: "error",
      headers: { accept: "application/json" },
      signal: controller.signal,
    });
    if (r.status === 401 || r.status === 403) return false;
    if (!r.headers.get("content-type")?.includes("application/json")) throw Error();
    const result = await r.json();
    if (r.status === 503 && result?.reason === "not_configured") throw new LoginUnavailable();
    if (!r.ok || typeof result?.ok !== "boolean") throw Error();
    return result.ok === true;
  } finally {
    window.clearTimeout(timer);
  }
}

function Workspace({ expire, logout, draftCache }: { expire: () => void; logout: () => void; draftCache: DraftCache }) {
  const [items, setItems] = useState<Project[]>([]);
  const [source, describe] = useState("Загрузка каталога…");
  const [revision, refresh] = useState(0);
  const [setup, setSetup] = useState<"initial" | "retry" | "error" | "ready">("initial");
  useEffect(() => {
    // Only the authenticated workspace can initialize missing resources.
    // The rest of the desk stays usable even if one provider is offline.
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10_000);
    let current = true;
    // Keep drafts and pending uploads mounted on subsequent attempts.
    setSetup(value => value === "initial" ? value : "retry");
    void fetch("/api/admin/insights", {
      method: "POST", mode: "same-origin", credentials: "same-origin", cache: "no-store",
      redirect: "error", referrerPolicy: "origin", signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "prepare" }),
    }).then(async r => {
      if (!current) return;
      if (r.status === 401 || r.status === 403) return expire();
      const result = r.ok ? await r.json() : null;
      if (current) setSetup(result?.prepared === true ? "ready" : "error");
    }).catch(() => {
      if (current) setSetup("error");
    }).finally(() => {
      clearTimeout(timer);
    });
    return () => {
      current = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [expire, revision]);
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
      {(controls) => setup === "initial" ? (
        ["content", "copies", "media", "tools", "reports"].includes(controls.page)
          ? <p role="status" className="bcw-feedback" data-tone="pending">
            <Icon name="refresh" size={16} />Подключаем хранилища…
          </p> : null
      ) : (
        <>
          <Workbench {...controls} expire={expire} draftCache={draftCache} />
          <Insights {...controls} expire={expire} setup={setup} retrySetup={() => refresh(n => n + 1)} />
        </>
      )}
    </Desk>
  );
}

export function Admin() {
  const [mode, setMode] = useState<"checking" | "locked" | "unavailable" | "ready">("checking");
  const gate = useRef<HTMLElement>(null);
  useOptics(gate, mode);
  const [progress, setProgress] = useState<"idle" | "checking" | "confirmed">("idle");
  const busy = progress !== "idle";
  const submitting = useRef(false);
  const motion = useRef<AccessMotion>(null);
  const [error, setError] = useState("");
  const generation = useRef(0);
  // A dropped connection hides the entire desk. Recover local drafts in
  // this mounted tab only after revalidation, never across a new sign-in.
  const draftCache: DraftCache = useRef(new Map());
  const expire = useCallback(() => {
    generation.current++;
    draftCache.current = new Map();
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
      try {
        const ok = await session(ac);
        if (id !== generation.current) return;
        if (ok) setMode("ready");
        else if (mode === "ready") expire();
        else {
          draftCache.current = new Map();
          setMode("locked");
        }
      } catch (failure) {
        if (id === generation.current) {
          setMode("unavailable");
          if (failure instanceof LoginUnavailable) draftCache.current = new Map();
          setError(failure instanceof LoginUnavailable
            ? "Вход администратора пока не настроен на сервере."
            : "Не удалось проверить доступ. Проверьте подключение и повторите попытку.");
        }
      } finally {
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
    draftCache.current = new Map();
    setMode("locked");
    setError("");
    setProgress("checking");
    try {
      if (!(await adminLogout()) || (await session())) throw Error();
    } catch {
      setError("Выход на сервере не подтверждён. Проверьте соединение и завершите сеанс повторно.");
    } finally {
      setProgress("idle");
    }
  };
  if (mode === "ready") return <Workspace expire={expire} logout={logout} draftCache={draftCache} />;
  return (
    <main ref={gate} className="bc-desk bcroom-gate">
      <div className="bcroom-background" aria-hidden="true" />
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy || submitting.current || mode !== "locked") return;
          const form = e.currentTarget;
          const password = String(new FormData(form).get("password") ?? "").trim();
          if (!password) {
            motion.current?.reset();
            setError("Введите пароль.");
            return;
          }
          submitting.current = true;
          setProgress("checking");
          setError("");
          try {
            const result = await adminLogin(password);
            if (!form.isConnected) return;
            form.reset();
            if (!result.ok) {
              if (result.badPassword) motion.current?.reject(password.length);
              else motion.current?.reset();
              setError(result.message);
              return;
            }
            if (!(await session())) throw Error();
            if (!form.isConnected) return;
            setProgress("confirmed");
            await motion.current?.accept();
            if (form.isConnected) setMode("ready");
          } catch {
            motion.current?.reset();
            setError("Сервер не подтвердил сессию. Проверьте подключение и cookies.");
          } finally {
            submitting.current = false;
            setProgress("idle");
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
            <AccessField ref={motion} busy={busy} error={error} clearError={() => setError("")} />
            <button type="submit" disabled={busy}>
              {progress === "confirmed" ? "Вход выполнен" : busy ? "Проверка…" : "Войти"}
            </button>
          </>
        )}
        <a href="/admin/sites">Сайты и шаблоны</a>
      </form>
    </main>
  );
}
export default Admin;
