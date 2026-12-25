import React from "react";
import { SiteHeader } from "../../components/SiteHeader";
import { platformGames } from "../../lib/platformGames";
import { ProjectArt } from "../../studio/ProjectArt";
import { editions } from "../../studio/model";

function Mirror() {
  const [split,setSplit]=React.useState(50);
  return <figure className="bcAboutMirror" style={{"--split":split+"%"} as React.CSSProperties}>
    <div>
      <ProjectArt project={editions[0]}/>
      <input aria-label="Граница между Арисой и короной" aria-valuetext={"Ариса "+split+" процентов"} type="range"
        value={split} min={0} max={100} onChange={event=>setSplit(+event.target.value)}/>
      <span aria-hidden="true">↔</span>
    </div>
    <figcaption><a href="/" data-replay="intro">Ариса ↗</a><a href="/#spatial-start">Корона ↗</a></figcaption>
  </figure>;
}

export function About() {
  return (
    <main className="platAbout">
      <SiteHeader active="about" />
      <div className="platContainer">
        <section className="platAboutHero" aria-labelledby="about-title">
          <div>
            <p className="platEyebrow">О проекте / BLACKCROWN</p>
            <h1 id="about-title" className="platAboutTitle">Игры и сайты.<br/><span>Один мир.</span></h1>
            <p className="platAboutLead">BLACKCROWN объединяет браузерные игры, авторские сайты и эксперименты с 3D. На входе тебя встречает Ариса. За разбитым стеклом начинается путь к короне.</p>
            <div className="bcAboutActions">
              <a className="platButton platButtonPrimary" href="/games/">Выбрать игру <span aria-hidden="true">↗</span></a>
              <a className="platTextLink" href="/sites/">Сайты и шаблоны <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <Mirror/>
        </section>
        <section className="platAboutGrid" aria-label="Платформа BLACKCROWN">
          <div className="platAboutBlock">
            <p className="platEyebrow">01 / Лаборатория</p>
            <h2 className="platSectionTitle">Жидкий металл</h2>
            <p>Проведи по полотну, чтобы поднять волну. Прокрути страницу дальше, и на месте короны появится первая работа из витрины.</p>
            <a className="platTextLink" href="/#spatial-lab">К полотну <span aria-hidden="true">↗</span></a>
          </div>
          <div className="platAboutBlock">
            <p className="platEyebrow">02 / Студия</p>
            <h2 className="platSectionTitle">Сайты и шаблоны</h2>
            <p>Рассмотри проект на большом экране и в мобильном формате. Открой сам сайт в новой вкладке, чтобы попробовать его в действии.</p>
            <a className="platTextLink" href="/sites/">Смотреть работы <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="platAboutGames" aria-labelledby="about-games-title">
          <p className="platEyebrow">Найти свой мир</p>
          <h2 id="about-games-title" className="platSectionTitle">Игры BLACKCROWN</h2>
          <div className="platAboutGameList">
            {platformGames.map((game) => (
              <a key={game.id} href={game.href}>
                <span>{game.title}</span>
                <span className="platAboutGameDetail">{game.genre} · {game.status}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <a className="platAboutSupport" href="/support">Обратиться в поддержку <span aria-hidden="true">↗</span></a>
        </section>
      </div>
    </main>
  );
}
