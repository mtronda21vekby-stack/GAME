import React, { useEffect, useRef, useState } from "react";
import { minimalMotion } from "../appearance/daylight";
import { PlatformHeader } from "../components/platform/PlatformHeader";
import { platformGames, type PlatformGame } from "../lib/platformGames";
import type { mountCatalogSea } from "../components/spatial/CatalogSea";
import "../styles/catalog.css";

function Sea({ index, playing }: { index: number; playing: boolean }) {
  const node = useRef<HTMLCanvasElement>(null);
  const current = useRef({ index, playing });
  const sea = useRef<ReturnType<typeof mountCatalogSea>>(undefined);
  useEffect(() => {
    current.current = { index, playing };
    sea.current?.update(index, playing);
  }, [index, playing]);
  useEffect(() => {
    let stale = false;
    import("../components/spatial/CatalogSea")
      .then(({ mountCatalogSea }) => {
        if (node.current && !stale)
          sea.current = mountCatalogSea(node.current, current.current.index, current.current.playing);
      })
      .catch(() => {
        /* Navigating and launching games work without WebGL. */
      });
    return () => {
      stale = true;
      sea.current?.dispose();
      sea.current = undefined;
    };
  }, []);
  return <canvas className="bcGameSea" ref={node} aria-hidden="true" />;
}

function Feature({
  game,
  change,
  onPlayback
}: {
  game: PlatformGame;
  change: (step: number) => void;
  onPlayback: (playing: boolean) => void;
}) {
  const [mode, setMode] = useState<"cover" | "clip" | "failed">("cover");
  const video = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (mode === "clip") dismiss.current?.focus({ preventScroll: true });
    if (mode === "failed") trigger.current?.focus({ preventScroll: true });
    // Removing a playing video does not reliably dispatch pause.
    if (mode === "clip") return () => onPlayback(false);
  }, [mode, onPlayback]);
  function close() {
    setMode("cover");
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    const pause = () => {
      if (document.hidden) video.current?.pause();
    };
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);
  return (
    <article
      className="bcGameFeature"
      data-game={game.id}
      aria-labelledby="game-title"
      onKeyDown={(e) => {
        if (e.key === "Escape" && mode === "clip") close();
      }}
    >
      <div
        className="bcGameCover"
        onPointerDown={(e) => {
          if (e.isPrimary && mode !== "clip" && !(e.target as Element).closest("a,button"))
            start.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          const p = start.current;
          start.current = null;
          if (!p || !e.isPrimary) return;
          const dx = e.clientX - p.x;
          if (Math.abs(dx) > Math.max(45, Math.abs(e.clientY - p.y) * 1.5)) change(-Math.sign(dx));
        }}
      >
        {mode === "clip" ? (
          <>
            <video
              ref={video}
              autoPlay
              controls
              muted
              playsInline
              preload="auto"
              src={"/media/game-previews/" + game.id + ".webm"}
              aria-label={"Игровая запись " + game.title + " без звука"}
              onPlaying={() => onPlayback(true)}
              onPause={() => onPlayback(false)}
              onEnded={() => onPlayback(false)}
              onError={() => setMode("failed")}
            />
            <button type="button" className="bcGameClose" ref={dismiss} aria-label="Закрыть видео" onClick={close}>
              ×
            </button>
          </>
        ) : (
          <>
            <img src={game.image} alt={game.imageAlt} draggable={false} />
            <div className="bcGameInFrame">
              <span>{game.status}</span>
              <button
                type="button"
                ref={trigger}
                aria-label={"Смотреть запись " + game.title}
                onClick={() => setMode("clip")}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 1L15 8 3 15Z" fill="currentColor" />
                </svg>
                {mode === "failed" ? "Повторить" : "Геймплей"}
              </button>
            </div>
          </>
        )}
      </div>
      <div className="bcGameIntro">
        <h2 id="game-title" aria-live="polite">
          {game.title}
        </h2>
        <p>{mode === "failed" ? "Видео недоступно. Игру можно открыть напрямую." : game.description}</p>
        <a href={game.href}>
          {game.id === "crown-front" ? "К запуску" : "Играть"}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
const genres = ["Все жанры", ...new Set(platformGames.map((game) => game.genre))];
export default function GamesCatalog() {
  const [id, setId] = useState(() => location.hash.slice(1));
  const [playing, setPlaying] = useState(false);
  const [genre, setGenre] = useState(genres[0]);
  const [query, setQuery] = useState("");
  function reset() {
    setGenre(genres[0]);
    setQuery("");
  }
  useEffect(() => {
    function jump() {
      reset();
      setId(location.hash.slice(1));
    }
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  const games = platformGames.filter(
    (game) =>
      (genre === genres[0] || game.genre === genre) &&
      (game.title + " " + game.description).toLocaleLowerCase("ru").includes(query.trim().toLocaleLowerCase("ru"))
  );
  const game = games.find((item) => item.id === id) ?? games[0];
  const choose = (key: string) => {
    setId(key);
    history.replaceState(history.state, "", "#" + key);
  };
  function chooseFromList(key: string) {
    choose(key);
    if (!matchMedia("(max-width:810px)").matches) return;
    requestAnimationFrame(() => {
      const feature = document.querySelector(".bcGameFeature");
      if (feature && feature.getBoundingClientRect().top < -40) {
        feature.scrollIntoView({ block: "start", behavior: minimalMotion() ? "instant" : "smooth" });
      }
    });
  }
  const move = (step: number) => choose(games[(games.indexOf(game) + step + games.length) % games.length].id);
  return (
    <div className="bcLibrary">
      <a className="platSkip" href="#main">
        К содержимому
      </a>
      <Sea index={Math.max(0, platformGames.indexOf(game))} playing={playing} />
      <PlatformHeader active="games" />
      <main id="main">
        <header className="bcGameHead">
          <h1>Игры</h1>
          <div className="bcGameTools">
            <label>
              <svg
                width="21"
                height="21"
                viewBox="0 0 22 22"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="6.8" />
                <path d="m14 14 6 6" />
              </svg>
              <input
                type="search"
                aria-label="Поиск игры"
                placeholder="Найти игру"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              <select aria-label="Жанр игры" value={genre} onChange={(e) => setGenre(e.target.value)}>
                {genres.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <svg width="14" height="8" viewBox="0 0 14 8" aria-hidden="true">
                <path d="M1 1L7 7L13 1" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </label>
          </div>
        </header>
        {game ? (
          <div className="bcGameDeck">
            <div className="bcGameRoster" role="group" aria-label="Выбери игру">
              {games.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={game === item}
                  onClick={() => chooseFromList(item.id)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                    e.preventDefault();
                    const step = e.key === "ArrowUp" ? -1 : 1;
                    const at = (games.indexOf(item) + step + games.length) % games.length;
                    choose(games[at].id);
                    e.currentTarget.parentElement?.querySelectorAll("button")[at]?.focus();
                  }}
                >
                  <i aria-hidden="true">{String(platformGames.indexOf(item) + 1).padStart(2, "0")}</i>
                  <span>
                    {item.title}
                    <small>{item.genre}</small>
                  </span>
                  <svg
                    width="30"
                    height="24"
                    viewBox="0 0 30 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M0 12H28M17 1L28 12L17 23" />
                  </svg>
                </button>
              ))}
            </div>
            <Feature game={game} key={game.id} change={move} onPlayback={setPlaying} />
          </div>
        ) : (
          <div className="bcNoGame">
            <h2 role="status">Игр по этому запросу нет</h2>
            <button type="button" onClick={reset}>
              Показать все игры ↗
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
