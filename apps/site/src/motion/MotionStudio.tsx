import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { demo, useMotionStudio } from "./useMotionStudio";
import "./studio.css";

const samplePhotos = [6, 54, 5, 7, 9].map((id) => "/motion/preview/c" + id + ".jpg");

function ActionIcon({ upload = false }: { upload?: boolean }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none">
      {upload ? (
        <path
          d="M4 16v4h16v-4M12 3v12m-6-6 6-6 6 6"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M6 3.9c0-.9 1-1.45 1.76-1l13 8.1a1.19 1.19 0 0 1 0 2l-13 8.1a1.16 1.16 0 0 1-1.76-1z"
          fill="currentColor"
        />
      )}
    </svg>
  );
}
function MotionLabel() {
  return (
    <div className="bcMotionLabel">
      <i /> BLACKCROWN MOTION
    </div>
  );
}

function Comparison({ ready }: { ready: boolean }) {
  const [cut, setCut] = useState(47);
  return (
    <div className="bcMix" style={{ "--cut": cut + "%" } as React.CSSProperties}>
      <img
        className="bcMixPhoto"
        src={ready ? "/motion/frame354.jpg" : undefined}
        loading="lazy"
        decoding="async"
        alt="Range Rover в подземном гараже"
      />
      <div className="bcMixLeft">
        <img
          className="bcMixPhoto"
          src={ready ? "/motion/frame310.jpg" : undefined}
          loading="lazy"
          decoding="async"
          alt="Цифровой силуэт Range Rover"
        />
      </div>
      <div className="bcMixTags">
        <span>GENESIS</span>
        <span>UNDERGROUND</span>
      </div>
      <div className="bcMixBar">
        <span>
          <i />
          <i />
          <i />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={cut}
        aria-label="Сравнить GENESIS и UNDERGROUND"
        aria-valuetext={cut + "% GENESIS, " + (100 - cut) + "% UNDERGROUND"}
        onChange={(event) => setCut(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

type Studio = ReturnType<typeof useMotionStudio>;

function PhotoPicker({ studio }: { studio: Studio }) {
  const { choose, input, rename, error, build } = studio;
  const picker = useRef<HTMLInputElement>(null);
  const [thumbnails, setThumbnails] = useState<string[]>([]);
  useEffect(() => {
    const urls = input.files.map((file) => URL.createObjectURL(file));
    setThumbnails(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [input.files]);
  return (
    <>
      <p>
        Выбери 5–10 фото одной машины. Добавь общий план, профиль, вид спереди и детали.
        Файлы обрабатываются на этом устройстве.
      </p>
      <input
        type="file"
        hidden
        ref={picker}
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => {
          choose(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      <button
        type="button"
        className="bcDrop"
        onClick={() => picker.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          choose(event.dataTransfer.files);
        }}
      >
        {!thumbnails.length ? (
          <>
            <ActionIcon upload />
            Выбрать фотографии<small>JPG, PNG, WebP · до 25 МБ за фото</small>
          </>
        ) : (
          <>
            <span>
              {thumbnails.map((url) => (
                <img key={url} src={url} alt="" decoding="async" />
              ))}
            </span>
            Заменить фото ({thumbnails.length})
          </>
        )}
      </button>
      <label className="bcName">
        Название в титрах
        <input
          type="text"
          value={input.title}
          maxLength={24}
          autoComplete="off"
          placeholder="Например, BMW M4"
          onChange={(event) => rename(event.currentTarget.value)}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button
        type="button"
        disabled={!input.files.length}
        className="bcMake"
        onClick={() => build(input)}
      >
        <ActionIcon />
        Создать ролик
      </button>
    </>
  );
}

const titles = {
  idle: "",
  select: "Твои снимки",
  working: "Собираем ролик",
  finished: "Ролик готов",
  error: "Сборка прервана"
};

function MovieDialog({
  studio,
  onBusy
}: {
  studio: Studio;
  onBusy: (busy: boolean) => void;
}) {
  const { input, view, close, progress, preview, movie, error, build, pick } = studio;
  const dialog = useRef<HTMLDialogElement>(null);
  const working = view === "working";
  useLayoutEffect(() => {
    const node = dialog.current!;
    const overflow = document.body.style.overflow;
    const origin = document.activeElement;
    onBusy(true);
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      if (origin instanceof HTMLElement && origin.isConnected)
        origin.focus({ preventScroll: true });
      onBusy(false);
    };
  }, [onBusy]);
  useLayoutEffect(() => {
    dialog.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);
  return createPortal(
    <dialog
      ref={dialog}
      className="bcMaker"
      aria-labelledby="bcCreateTitle"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <button
        type="button"
        className="bcExit"
        onClick={close}
        aria-label={working ? "Остановить сборку и закрыть" : "Закрыть"}
      >
        ×
      </button>
      {(working || view === "finished") && (
        <div className="bcScreen">
          {working ? (
            <canvas ref={preview} width="270" height="480" aria-hidden="true" />
          ) : (
            <video
              src={movie}
              controls
              playsInline
              autoPlay
              loop
              preload="auto"
              aria-label="GENESIS × UNDERGROUND"
            />
          )}
        </div>
      )}
      <div className="bcBuild">
        <MotionLabel />
        <h2 id="bcCreateTitle" aria-live="polite">
          {titles[view]}
        </h2>
        {view === "select" && <PhotoPicker studio={studio} />}
        {working && (
          <>
            <p className="bcStageText" role="status">
              {progress.stage}
            </p>
            <progress max="100" value={progress.value} aria-label="Прогресс сборки" />
            <div className="bcPercent">{progress.value}%</div>
            <p>
              Оставь вкладку открытой до конца экспорта. Обработка на устройстве может
              занять несколько минут.
            </p>
            <button type="button" className="bcPick" onClick={close}>
              Остановить
            </button>
          </>
        )}
        {view === "finished" && (
          <>
            <p>
              {input.files.length
                ? input.title.trim() || "BLACKCROWN"
                : "Range Rover P530 SE"}{" "}
              · {input.files.length || 10} фото
              <br />
              26,5 с · 720 × 1280 · 30 кадров/с
            </p>
            <a
              className="bcMake"
              href={movie}
              download="BLACKCROWN-GENESIS-UNDERGROUND.mp4"
            >
              Скачать MP4
            </a>
            <button type="button" className="bcAgain" onClick={() => build(input)}>
              Собрать заново
            </button>
            {!!input.files.length && (
              <button type="button" className="bcAgain" onClick={() => build(demo)}>
                Создать демо Range Rover
              </button>
            )}
            <p className="bcTip">Сохрани ролик до перезагрузки страницы.</p>
          </>
        )}
        {view === "error" && (
          <>
            <p role="alert">{error}</p>
            <button type="button" className="bcMake" onClick={() => build(input)}>
              Повторить
            </button>
            {!!input.files.length && (
              <button type="button" className="bcAgain" onClick={pick}>
                Выбрать другие фото
              </button>
            )}
          </>
        )}
      </div>
    </dialog>,
    document.body
  );
}

export function MotionStudio({ onBusy }: { onBusy: (busy: boolean) => void }) {
  const studio = useMotionStudio();
  const stage = useRef<HTMLDivElement>(null);
  // Safari may eagerly fetch even loading="lazy" images during the Nora intro.
  // Reserve their aspect ratio and start the two plates as the camera approaches.
  const [near, setNear] = useState(
    () => location.hash === "#spatial-worlds" || !("IntersectionObserver" in window)
  );
  useEffect(() => {
    if (near || !stage.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "65% 0px" }
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [near]);
  return (
    <>
      <div
        ref={stage}
        className="bcMotionStage"
        data-near={near || undefined}
        onFocusCapture={() => setNear(true)}
      >
        <div className="bcMotionGrid">
          <div className="bcMotionText">
            <MotionLabel />
            <h2>
              GENESIS <em>×</em>
              <br />
              UNDERGROUND
            </h2>
            <p>
              От цифрового силуэта до ночного паркинга. Нейросеть отделит машину от фона,
              а студия соберёт клип в ритм трека.
            </p>
            <div className="bcButtons">
              <button
                type="button"
                className="bcMake"
                onClick={studio.openMovie}
                aria-haspopup="dialog"
              >
                <ActionIcon />
                {studio.movie ? "Открыть ролик" : "Создать демо"}
              </button>
              <button
                type="button"
                className="bcPick"
                onClick={studio.pick}
                aria-haspopup="dialog"
              >
                <ActionIcon upload />
                Свои фото
              </button>
            </div>
            <div className="bcTime">
              26,5 с <b /> 9:16 <b /> MP4 <b /> 720 × 1280
            </div>
          </div>
          <div className="bcProof">
            <Comparison ready={near} />
            <div className="bcPhotoRow">
              <div>
                {samplePhotos.map((path) => (
                  <img
                    key={path}
                    loading="lazy"
                    decoding="async"
                    src={near ? path : undefined}
                    alt=""
                  />
                ))}
                <span>+5</span>
              </div>
              <p>
                Range Rover P530 SE<small>10 фото · Chicago Motor Cars</small>
              </p>
            </div>
          </div>
        </div>
      </div>
      {studio.view !== "idle" && <MovieDialog studio={studio} onBusy={onBusy} />}
    </>
  );
}
