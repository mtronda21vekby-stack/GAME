import type { PlatformGame } from "../../lib/platformGames";
import { fighterCrop } from "./detailTransition";
import { platformGames } from "../../lib/platformGames";

type Props = { loadCovers?: boolean; game: PlatformGame; index: number; selected: boolean; onOpen: () => void };

/** One plane per game. The media rectangle is also the source quad for GameDetail. */
export function GamePanel({ loadCovers = true, game, index, selected, onOpen }: Props) {
  const title = "spatial-panel-" + game.id;
  const crop=game.id==="ballcrown" ? {
    width:fighterCrop.width*100+"%", height:"auto", maxWidth:"none", left:fighterCrop.left*100+"%",
    aspectRatio:"1440 / 900", transform:"translateY("+fighterCrop.top*100+"%)",
  }:undefined;
  return <article className="spatialGamePanel" role="listitem" data-game-id={game.id} data-selected={selected} aria-labelledby={title}
    onFocus={event=>{
      // Tabbing onto a distant plane brings its native slot into reading range.
      if(!event.target.matches(":focus-visible")||event.target.dataset.returnFocus||
        event.currentTarget.closest("[data-case-chrome-held]"))return;
      const box=event.currentTarget.getBoundingClientRect();
      if(Math.abs(box.top+box.height/2-innerHeight/2)>box.height*.32)
        event.currentTarget.scrollIntoView({block:"center",behavior:"instant"});
    }}>
    <div className="spatialPanelSurface">
      <figure className="spatialPanelMedia">
        <img style={crop} src={loadCovers ? game.image : undefined} alt={game.imageAlt} width="1280" height="720" decoding="async" loading={index<2?"eager":"lazy"} {...{fetchpriority:"low"}}/>
        <figcaption className="spatialPanelTitle">
          <span className="spatialPanelState">{game.status}</span>
          <h3 id={title}>{game.title}</h3>
        </figcaption>
      </figure>
      <div className="spatialPanelHeader">
        <span>0{index+1} / {game.genre}</span>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M2 11V2H11M17 2H26V11M26 17V26H17M11 26H2V17M8 14H20M14 8V20"/>
        </svg>
      </div>
      <div className="spatialPanelBody">
        <button className="spatialPanelPrimary" type="button" aria-label={"Об игре " + game.title} aria-haspopup="dialog" aria-controls="spatial-game-detail" onClick={onOpen}>Об игре</button>
        <a className="spatialPanelLaunch" href={game.href} aria-label={(game.id === "crown-front" ? "Открыть альфу " : "Запустить ") + game.title}>{game.id === "crown-front" ? "Открыть альфу" : "Играть"} ↗</a>
      </div>
    </div>
  </article>;
}

type GridProps = { loadCovers?:boolean; selected: number; visible: readonly number[]; onOpen: (index: number) => void };
export function GamePanelGrid({ loadCovers, selected, visible, onOpen }: GridProps) {
  return <div className="spatialGameGrid" role="list" aria-label="Игры BLACKCROWN">{visible.map(index => <GamePanel loadCovers={loadCovers} key={platformGames[index].id} game={platformGames[index]} index={index} selected={selected === index} onOpen={() => onOpen(index)}/>)}</div>;
}
