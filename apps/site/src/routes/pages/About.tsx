import React, { lazy, Suspense, useState } from "react";
import { usePlatformParallax } from "../../components/platform/usePlatformParallax";
import { SiteHeader } from "../../components/SiteHeader";
import { ProjectArt } from "../../studio/ProjectArt";
import { editions } from "../../studio/model";
import "./about.css";

const CrownVisual = lazy(() => import("../../components/platform/CrownVisual"));
const chapters = [
  { name: "Нора", copy: "Потяни за границу кадра. По одну сторону стекла — Нора, по другую — корона." },
  {
    name: "Корона",
    copy: "Объёмная корона собрана из металлических граней. Открой 3D-сцену, чтобы увидеть её в движении."
  },
  {
    name: "Металл",
    copy: "Логотип нанесён на гибкое полотно. Потяни за край в лаборатории и посмотри, как волна меняет отражение."
  }
];

export function About() {
  const [split, setSplit] = useState(50);
  const [chapter, setChapter] = useState(0);
  const scene = React.useRef<HTMLDivElement>(null);
  usePlatformParallax(scene, String(chapter), chapter !== 1);
  return (
    <div className="bcStory" ref={scene}>
      <a className="platSkip" href="#story">
        К содержимому
      </a>
      <SiteHeader active="about" />
      <main id="story">
        <header>
          <h1>О проекте</h1>
          <p>
            BLACKCROWN — авторская студия браузерных игр и сайтов. Здесь можно увидеть, как устроены три сцены на
            главной.
          </p>
        </header>
        <div className="bcStoryPicker" role="group" aria-label="Сцены BLACKCROWN">
          {chapters.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={chapter === i} onClick={() => setChapter(i)}>
              <span aria-hidden="true">0{i + 1}</span>
              {name}
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <p aria-live="polite">{chapters[chapter].copy}</p>
        <figure
          className="bcAboutMirror"
          key={chapter}
          style={
            { "--split": split + "%", "--tilt": Math.min(split, 100 - split, 8) + "%" } as React.CSSProperties
          }
        >
          <div data-parallax-scene={chapter === 1 ? "hero" : undefined}>
            {chapter === 0 ? (
              <React.Fragment>
                <ProjectArt project={editions[0]} />
                <input
                  aria-label="Граница между Норой и короной"
                  aria-valuetext={"Нора " + split + " процентов"}
                  type="range"
                  value={split}
                  min={0}
                  max={100}
                  onChange={(event) => setSplit(+event.target.value)}
                />
                <span aria-hidden="true">↔</span>
              </React.Fragment>
            ) : chapter === 1 ? (
              <Suspense fallback={null}>
                <CrownVisual />
              </Suspense>
            ) : (
              <img
                className="bcStoryMetal"
                src="/studio/chapters/metal.webp"
                alt="Серебристая корона на волне металлической ткани"
              />
            )}
          </div>
          <figcaption>
            {chapter === 0 ? (
              <>
                <a href="/" data-replay="intro">
                  Нора ↗
                </a>
                <a href="/#spatial-start">Корона ↗</a>
              </>
            ) : chapter === 1 ? (
              <a href="/nexus-lab">Открыть 3D-сцену ↗</a>
            ) : (
              <a href="/#spatial-lab">В лабораторию ↗</a>
            )}
          </figcaption>
        </figure>
      </main>
    </div>
  );
}
