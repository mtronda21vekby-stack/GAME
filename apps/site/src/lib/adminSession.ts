type LoginResult = { ok: true } | { ok: false; message: string; badPassword?: true };

const options = {
  method: "POST",
  credentials: "same-origin",
  mode: "same-origin",
  cache: "no-store",
  referrerPolicy: "origin",
  redirect: "error",
} as const;

export async function adminLogin(password: string): Promise<LoginResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch("/api/admin/login", {
      ...options,
      signal: controller.signal,
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ password }),
    });
    const verdict = await res.json().catch(() => null);
    if (res.ok && verdict?.ok === true) return { ok: true };
    if (res.status === 401 || res.status === 403) {
      if (res.status === 401 && verdict?.reason === "bad_password")
        return { ok: false, badPassword: true, message: "Доступ запрещён. Неверный пароль." };
      return { ok: false, message: "Сервер отклонил запрос на вход." };
    }
    if (res.status === 429) {
      const seconds = Number(res.headers.get("Retry-After"));
      return { ok: false, message: Number.isSafeInteger(seconds) && seconds > 0
        ? "Слишком много попыток. Повторите вход через " + seconds + " с."
        : "Слишком много попыток. Повторите вход чуть позже." };
    }
    if (res.status === 413) return { ok: false, message: "Слишком длинный пароль. Проверьте введённые данные." };
    if (res.status === 503 && verdict?.reason === "not_configured")
      return { ok: false, message: "Вход администратора пока не настроен на сервере." };
    return { ok: false, message: "Сервер не подтвердил вход. Повторите попытку." };
  } catch {
    return { ok: false, message: controller.signal.aborted
      ? "Сервер не ответил вовремя. Повторите попытку."
      : "Сеть недоступна. Проверьте соединение." };
  } finally {
    clearTimeout(timer);
  }
}

export async function adminLogout(): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch("/api/admin/logout", {
      ...options, signal: controller.signal, headers: { accept: "application/json" },
    });
    return res.ok && (await res.json())?.ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
