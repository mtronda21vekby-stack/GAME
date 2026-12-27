type LoginResult = { ok: true } | { ok: false; message: string; badPassword?: true };

export async function adminLogin(password: string): Promise<LoginResult> {
  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ password }),
      credentials: "include",
      cache: "no-store"
    });

    if (res.ok) return { ok: true };
    if (res.status === 401 || res.status === 403) {
      const verdict = res.status === 401 && await res.json().catch(() => null);
      if (verdict?.reason === "bad_password")
        return { ok: false, badPassword: true, message: "Доступ запрещён: неверный пароль." };
      return { ok: false, message: "Сервер отклонил запрос на вход." };
    }
    if (res.status === 503) return { ok: false, message: "Админка не настроена (нет пароля/секрета в env)." };
    return { ok: false, message: "Не удалось войти. Повтори ещё раз." };
  } catch {
    return { ok: false, message: "Сеть недоступна. Проверь соединение." };
  }
}

export async function adminLogout(): Promise<boolean> {
  try {
    const res = await fetch("/api/admin/logout", {
      method: "POST",
      headers: { accept: "application/json" },
      credentials: "include",
      cache: "no-store"
    });
    return res.ok;
  } catch {
    return false;
  }
}
