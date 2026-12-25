import React from "react";
import { SiteHeader } from "../../components/SiteHeader";
import { openTelegramBot, TELEGRAM_BOT_URL } from "../../lib/telegram";
import "./information.css";

const answers = [
  {
    title: "Где хранится профиль?",
    text: "Ник, статус, аватар и настройки сохраняются в браузере на этом устройстве. В другом браузере локальный профиль нужно настроить заново.",
    links: [["Открыть профиль", "/account"]],
  },
  {
    title: "Почему не открывается игра или лобби?",
    text: "Обнови страницу. На iPhone проверь, что для сайта разрешены всплывающие окна и выключен режим энергосбережения. Если проблема осталась, напиши в поддержку и укажи модель устройства и браузер.",
    links: [["Каталог игр", "/games/"], ["Лобби", "/lobby/"]],
  },
  {
    title: "Как открыть AI-Coach?",
    text: "Нажми «Написать в Telegram». AI-Coach и поддержка работают в одном боте. Если Telegram не установлен, можно воспользоваться веб-версией.",
  },
  {
    title: "Где найти купленный предмет?",
    text: "Открой «Коллекцию» в профиле и нажми «Обновить». Если заказ оформлен, а предмета нет, отправь номер заказа в поддержку. Оплата пока тестовая, деньги не списываются.",
    links: [["Моя коллекция", "/account#gear-title"], ["Корзина", "/cart"], ["Магазин", "/store"]],
  },
];

function Question({ answer, index }: { answer: typeof answers[number]; index: number }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <div className="bcQuestion">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="bcInfoIndex" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {answer.title}
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M2 11h18" />
            <path d="M11 2v18" />
          </svg>
        </button>
      </h3>
      <div className="bcAnswer" id={id} hidden={!open}>
        <p>{answer.text}</p>
        {answer.links && (
          <div className="bcInfoActions">
            {answer.links.map(([name, href]) => (
              <a key={href} href={href}>{name} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// A single folded sheet. Each facet catches the same light at a different angle.
function PaperPlane() {
  return (
    <svg className="bcLetter" viewBox="0 0 380 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bcWing" x1="58" y1="108" x2="290" y2="141" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--wing-edge)" />
          <stop offset=".61" stopColor="#af9be2" />
          <stop offset="1" stopColor="#574398" />
        </linearGradient>
        <linearGradient id="bcWingNear" x1="279" y1="37" x2="219" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--wing-edge)" />
          <stop offset=".47" stopColor="#d4c4ff" />
          <stop offset=".94" stopColor="#8169ca" />
          <stop offset="1" stopColor="#675396" />
        </linearGradient>
        <linearGradient id="bcPleat" x1="184" y1="105" x2="240" y2="183" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c142e" />
          <stop offset="1" stopColor="#9572f4" />
        </linearGradient>
      </defs>
      <path fill="url(#bcWing)" d="M20 133 355 24 137 166Z" />
      <path fill="url(#bcPleat)" d="M137 166 355 24 168 268Z" />
      <path fill="#4d3679" d="m168 268 9-89 58 33Z" />
      <path fill="url(#bcWingNear)" d="M177 179 355 24 292 246Z" />
      <path stroke="var(--wing-edge)" strokeWidth="1.1" d="m20 133 335-109-178 155 115 67" />
    </svg>
  );
}

export function Support() {
  const [copy, setCopy] = React.useState<"idle" | "copied" | "manual">("idle");
  React.useEffect(() => {
    if (copy !== "copied") return;
    const id = window.setTimeout(() => setCopy("idle"), 2500);
    return () => window.clearTimeout(id);
  }, [copy]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(TELEGRAM_BOT_URL);
      setCopy("copied");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <div className="bcInfo">
      <SiteHeader active="support" />
      <main className="bcInfoSheet">
        <section className="bcHelp" aria-labelledby="bcHelpTitle">
          <h1 id="bcHelpTitle">Поддержка</h1>
          <p>Опиши, что произошло, в какой игре или разделе и на каком устройстве. Если есть снимок экрана, приложи его к сообщению.</p>
          <div className="bcInfoActions">
            <button type="button" className="bcInfoPriority" onClick={openTelegramBot}>
              Написать в Telegram <span aria-hidden="true">↗</span>
            </button>
            <button type="button" className="bcInfoCopy" onClick={copyAddress} title="Скопировать ссылку на бота">
              <svg viewBox="0 0 20 20" height="18" width="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {copy === "copied" ? <path d="m2 10 5 5L18 4" /> : <path d="M7 7h10v10H7zM3 14V3h11" />}
              </svg>
              <span aria-live="polite">{copy === "copied" ? "Ссылка скопирована" : "Скопировать ссылку"}</span>
            </button>
          </div>
          {copy === "manual" && (
            <label className="bcManualCopy">
              Скопируй ссылку вручную
              <input value={TELEGRAM_BOT_URL} readOnly onFocus={e => e.currentTarget.select()} />
            </label>
          )}
          <PaperPlane />
        </section>
        <section className="bcInfoColumns" aria-labelledby="bcQuestionsTitle">
          <h2 id="bcQuestionsTitle">Частые вопросы</h2>
          <div>{answers.map((answer, index) => <Question key={answer.title} answer={answer} index={index} />)}</div>
        </section>
      </main>
    </div>
  );
}
