import React from "react";
import { SiteHeader } from "../../components/SiteHeader";
import { openTelegramBot } from "../../lib/telegram";
import {
  clearTelegramLinkFragment,
  completeTelegramLink,
  getTelegramLinkStatus,
  sanitizeTelegramLinkCode,
  telegramLinkCodeFromLocation,
  type TelegramLinkStatus,
} from "../../lib/telegramLink";
import "../../styles/profile.css";

const EMPTY_STATUS: TelegramLinkStatus = {
  linked: false,
  premium: false,
  entitlements: [],
  linkedAt: null,
  blackCrownUserId: null,
};

type LoadState = "loading" | "ready" | "error";
type SubmitState = "idle" | "submitting" | "success" | "error";

function errorText(reason: string) {
  switch (reason) {
    case "invalid_or_expired_code":
      return "Код недействителен или уже истёк. Создай новый код в Telegram-боте.";
    case "site_already_linked":
      return "Этот аккаунт сайта уже связан с другим Telegram. Сначала отвяжи его через бота.";
    case "telegram_already_linked":
      return "Этот Telegram уже связан с другим аккаунтом BlackCrown. Сначала выполни отвязку в боте.";
    case "auth_required":
      return "Не удалось создать защищённую сессию сайта. Обнови страницу и повтори.";
    default:
      return "Сервис привязки временно недоступен. Повтори через несколько секунд.";
  }
}

function linkLabel(status: TelegramLinkStatus, state: LoadState) {
  if (state === "loading") return "Проверяем статус…";
  if (state === "error") return "Статус недоступен";
  if (status.premium) return "Premium активен";
  return status.linked ? "Аккаунты связаны" : "Аккаунты не связаны";
}

export function TelegramLink() {
  const [code, setCode] = React.useState(() => telegramLinkCodeFromLocation());
  const [status, setStatus] = React.useState<TelegramLinkStatus>(EMPTY_STATUS);
  const [loadState, setLoadState] = React.useState<LoadState>("loading");
  const [submitState, setSubmitState] = React.useState<SubmitState>("idle");
  const [message, setMessage] = React.useState("");

  const refresh = React.useCallback(async (signal?: AbortSignal) => {
    setLoadState("loading");
    try {
      const next = await getTelegramLinkStatus(signal);
      setStatus(next);
      setLoadState("ready");
    } catch {
      if (!signal?.aborted) setLoadState("error");
    }
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, [refresh]);

  const submit = React.useCallback(async () => {
    const normalized = sanitizeTelegramLinkCode(code);
    if (!normalized) {
      setSubmitState("error");
      setMessage(errorText("invalid_or_expired_code"));
      return;
    }

    setSubmitState("submitting");
    setMessage("");
    try {
      const next = await completeTelegramLink(normalized);
      setStatus(next);
      setLoadState("ready");
      setSubmitState("success");
      setMessage(
        next.premium
          ? "Telegram связан. Подписка Premium активна."
          : "Telegram связан. Подписка Premium пока не активна.",
      );
      setCode("");
      clearTelegramLinkFragment();
    } catch (error) {
      const reason = error instanceof Error ? error.message : "link_failed";
      setSubmitState("error");
      setMessage(errorText(reason));
    }
  }, [code]);

  const extras = status.entitlements.filter((item) => item !== "bco_premium");

  return (
    <div className="bcIdentity">
      <SiteHeader active="telegram" />
      <main className="bcIdentityBody bcTelegram">
        <a href="/account">← Профиль</a>
        <div className="bcTelegramHead">
          <h1>Telegram</h1>
          <svg viewBox="0 0 142 128" aria-hidden="true">
            <defs>
              <linearGradient id="bcTelegramFold" x2="0.95" y2="1">
                <stop stopColor="#f7f7ff" />
                <stop offset=".4" stopColor="#d9cfff" />
                <stop offset=".7" stopColor="#a598d3" />
                <stop offset="1" stopColor="#8c79d0" />
              </linearGradient>
            </defs>
            <path d="M2 58 140 2 46 76Z" fill="url(#bcTelegramFold)" />
            <path d="m46 76 94-74-78 104Z" fill="#7562ab" />
            <path d="m62 106 2-33 21 16Z" fill="#57478a" />
            <path d="M64 73 140 2l-24 116Z" fill="url(#bcTelegramFold)" />
          </svg>
        </div>
        <div className="bcTelegramStatus">
          <span role="status">{linkLabel(status, loadState)}</span>
          <button className="bcQuietAction" type="button" onClick={() => void refresh()} disabled={loadState === "loading"}>
            Обновить статус
          </button>
        </div>
        <div className="bcAccountGrid">
          <section>
            <h2>Привязка аккаунта</h2>
            <p id="code-instructions">В меню бота выбери «Premium» → «Связать с сайтом». Скопируй одноразовый код и вставь его сюда.</p>
            <button className="bcQuietAction" type="button" onClick={openTelegramBot}>Открыть Telegram-бота ↗</button>
          </section>
          <form className="bcPassForm" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
            <label className="bcEntry">
              <span>Одноразовый код</span>
              <input
                id="telegram-link-code"
                aria-describedby="code-instructions"
                value={code}
                onChange={(event) => setCode(sanitizeTelegramLinkCode(event.target.value) || event.target.value.trim().slice(0, 128))}
                placeholder="Вставь код из Telegram"
                autoComplete="one-time-code"
                autoCapitalize="none"
                spellCheck={false}
                inputMode="text"
              />
            </label>
            <button type="submit" className="bcIdentityAction" disabled={submitState === "submitting"}>
              {submitState === "submitting" ? "Проверка…" : "Связать аккаунты"}
            </button>
            <div role="status">{message}</div>
          </form>
        </div>
        <div className="bcTelegramInfo">
          <p>Привязка не выдаёт Premium и не списывает деньги. Бот проверит подписку, которую ты уже оформил на сайте.</p>
          {status.linked && extras.length > 0 && (
            <p>Доступно в боте — {extras.join(", ")}</p>
          )}
          <a href="/support">Поддержка ↗</a>
        </div>
      </main>
    </div>
  );
}
