import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useShowcase } from "./feed";
import { Arrow } from "./ProjectArt";
import { countLabel } from "./model";
import { exposureAt } from "./transfer";
import "./portal.css";

export function StudioPortal({ children, paused }: { children: React.ReactNode; paused: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [index, setIndex] = useState(0);
  const { items } = useShowcase(near);
  // Lead with the warm arch when it is next to the crown. New work comes first.
  const collection =
    items[0]?.id === "blackcrown" && items[1]?.id === "forma" ? [...items.slice(1), items[0]] : items;
  const n = collection.length;
  const front = n ? index % n : 0;
  const project = collection[front];

  useEffect(() => {
    if (!rail.current || near) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150% 0px" }
    );
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, [near]);

  useLayoutEffect(() => {
    const el = rail.current;
    if (!el) return;
    const pin = el.querySelector<HTMLElement>(".bcStudioPin")!;
    const lab = el.querySelector<HTMLElement>(".spatialMaterial")!;
    const presentation = el.querySelector<HTMLElement>(".bcPortal")!;
    const browser = el.querySelector<HTMLElement>(".bcPortalBrowser");
    const surface = el.querySelector<HTMLElement>(".spatialClothControl")!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0,
      from = 0,
      previous = -1;
    const setInert = (node: HTMLElement, value: boolean) => {
      if (node.inert !== value) node.inert = value;
    };
    const draw = () => {
      const t =
        distance > 1
          ? window.scrollY - from >= distance - 1
            ? 1
            : Math.max(0, (window.scrollY - from) / distance)
          : 0;
      if (t === previous) return;
      previous = t;
      const { lab: opacity, title, stack, html } = exposureAt(t);
      el.dataset.transfer = String(t);
      el.style.setProperty("--lab-alpha", String(opacity));
      el.style.setProperty("--paper-title", String(title));
      el.style.setProperty("--paper-image", String(html));
      el.style.setProperty("--paper-fan", String(stack));
      el.style.setProperty("--paper-veil", String(t));
      const overlapped = distance > 1;
      if (browser) setInert(browser, overlapped && t < 0.66);
      setInert(surface, overlapped && t > 0.1);
      setInert(lab, overlapped && t > 0.34);
      setInert(presentation, overlapped && t < 0.48);
    };
    const measure = () => {
      const linear =
        media.matches ||
        document.documentElement.dataset.reducedMotion === "1" ||
        window.matchMedia("(max-height:490px), (min-width:550px) and (max-width:760px) and (max-height:750px)")
          .matches;
      el.toggleAttribute("data-linear", linear);
      // Start at the top of the printed sheet even if a small landscape
      // viewport or enlarged text has made it taller than one screen.
      el.style.setProperty("--studio-sheet-height", presentation.offsetHeight + "px");
      from = el.getBoundingClientRect().top + window.scrollY;
      distance = el.offsetHeight - pin.offsetHeight;
      previous = -1;
      draw();
    };
    const preferences = new MutationObserver(measure);
    preferences.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduced-motion"] });
    let measuring = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(measuring);
      measuring = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(el);
    observer.observe(pin);
    observer.observe(presentation);
    measure();
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", measure);
    media.addEventListener("change", measure);
    return () => {
      preferences.disconnect();
      observer.disconnect();
      cancelAnimationFrame(measuring);
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", measure);
      if (browser) browser.inert = false;
      surface.inert = lab.inert = presentation.inert = false;
    };
  }, [paused, !!project]);

  const url = project ? "/sites/?project=" + project.id : "/sites/";
  return (
    <div ref={rail} className="bcStudioBridge" id="spatial-lab" data-freeze={paused || undefined}>
      <span id="spatial-sites" aria-hidden="true" />
      <div className="bcStudioPin">
        {children}
        <section className="bcPortal" aria-labelledby="bcPortalTitle">
          <div className="bcPortalCopy">
            <p className="spatialEyebrow">05 / BLACKCROWN STUDIO</p>
            <h2 id="bcPortalTitle">
              Сайты
              <br />
              <span>и шаблоны</span>
            </h2>
            <a href="/sites/" className="bcPortalOpen">
              Все работы <Arrow />
            </a>
          </div>
          {project && (
            <div className="bcPortalBrowser">
              <div className="bcPortalPapers">
                {near &&
                  collection.slice(0, Math.min(n, 3)).map((_, i) => {
                    const work = collection[(front + i) % n];
                    return (
                      <span key={work.id} className="bcPortalPaper" data-layer={i} aria-hidden="true">
                        <img src={work.cover} alt="" draggable="false" decoding="async" />
                      </span>
                    );
                  })}
                <a href={url} className="bcPortalTarget" aria-label={"Посмотреть проект " + project.title} />
              </div>
              <div className="bcPortalBar">
                <a href={url}>
                  <small>
                    {countLabel(front + 1)} / {countLabel(n)}
                  </small>
                  <span aria-live="polite">{project.title}</span>
                  <Arrow />
                </a>
                {n > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Предыдущая работа"
                      onClick={() => setIndex((front + n - 1) % n)}
                    >
                      <Arrow side="left" />
                    </button>
                    <button type="button" aria-label="Следующая работа" onClick={() => setIndex((front + 1) % n)}>
                      <Arrow side="right" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
