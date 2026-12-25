import { useEffect, useRef, useState } from "react";
import { prefersStaticPlatform } from "../platform/usePlatformParallax";
import { platformGames } from "../../lib/platformGames";
import { SPATIAL_CATEGORIES } from "./spatialNavigation";
import { DecodedText } from "./DecodedText";

function PhoneDisplay({ close }: { close: () => void }) {
  const [failed, setFailed] = useState(false);
  const active = !!document.fullscreenElement;
  const installed = matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
  if (!matchMedia("(any-pointer: coarse)").matches || (installed && !active)) return null;

  const icon = <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={active ? "M2 7h5V2M13 2v5h5M2 13h5v5M13 18v-5h5" : "M2 7V2h5M13 2h5v5M2 13v5h5M13 18h5v-5"} />
  </svg>;

  // iPhone has no element fullscreen in Safari. Only offer an action if
  // the current browser actually supports it, and only on an explicit tap.
  if (!active && !document.fullscreenEnabled && CSS.supports("-webkit-touch-callout: none")) {
    return <details className="spatialDisplay">
      <summary>{icon}Как открыть на весь экран</summary>
      <p>Если видишь крестик вверху, нажми компас внизу справа, чтобы перейти в Safari.</p>
      <p>В Safari открой «Поделиться» через кнопку «…» или значок со стрелкой вверх. Выбери «Показать больше» → «Добавить на экран „Домой“».</p>
      <p>Включи «Открыть как веб-приложение», нажми «Добавить» и открой BlackCrown с новой иконки.</p>
    </details>;
  }
  if (!active && !document.fullscreenEnabled) return null;
  async function toggle() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen({ navigationUI: "hide" });
      close();
    } catch {
      setFailed(true);
    }
  }
  return <div className="spatialDisplay">
    <button type="button" onClick={toggle}>{icon}{active ? "Выйти из полноэкранного режима" : "На весь экран"}</button>
    {failed && <p role="status">Браузер не разрешил переключить режим. Попробуй открыть сайт в отдельной вкладке.</p>}
  </div>;
}

type Props={chapterName:"Океан"|"Игры"|null;category:string;onCategory:(category:string)=>void;onGame:(index:number)=>void;disabled:boolean;openSignal:number};
export function SpatialNavigator({chapterName,category,onCategory,onGame,disabled,openSignal}:Props){
  const [open,setOpen]=useState(false),[query,setQuery]=useState("");const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null),opener=useRef<HTMLButtonElement>(null);
  const [chapter,setChapter]=useState("Начало");
  useEffect(()=>{
    let raf=0;const sections=["spatial-start","spatial-worlds","spatial-transition","spatial-lab","spatial-sites","spatial-outro"],names=["Начало",chapterName ?? "Лаборатория","Переход","Лаборатория","Сайты","Продолжение"];
    // Chapter anchors are in document space. Remeasure them only when
    // layout changes, leaving the scroll handler free of layout reads.
    const anchors=sections.map(id=>document.getElementById(id));
    let positions:number[]=[],height=0,bottom=0,active=-1;
    const read=()=>{
      raf=0;
      const y=window.scrollY;
      let index=0;
      for(let i=0;i<positions.length;i++)if(positions[i]<y+height*.42)index=i;
      if(bottom>0&&y>=bottom-2)index=names.length-1;
      if(index!==active){active=index;setChapter(names[index]);}
    };
    const measure=()=>{
      const y=window.scrollY;
      positions=anchors.map(node=>node?.getClientRects().length ? node.getBoundingClientRect().top+y : Infinity);
      height=innerHeight;
      bottom=document.documentElement.scrollHeight-height;
      if(raf)cancelAnimationFrame(raf);
      read();
    };
    const scroll=()=>{if(!raf)raf=requestAnimationFrame(read);};
    const observer=new ResizeObserver(measure);
    observer.observe(document.body);
    for(const anchor of anchors)if(anchor)observer.observe(anchor);
    measure();
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("resize",measure);
    return()=>{
      observer.disconnect();
      window.removeEventListener("scroll",scroll);
      window.removeEventListener("resize",measure);
      cancelAnimationFrame(raf);
    };
  },[chapterName]);
  function close(){setOpen(false);dialog.current?.close();opener.current?.focus({preventScroll:true});}
  useEffect(()=>{if(disabled&&open)close();},[disabled]);
  useEffect(()=>{if(openSignal)setOpen(true);},[openSignal]);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(disabled||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;if((e.key.toLowerCase()==="k"&&(e.metaKey||e.ctrlKey))||e.key==="/"){e.preventDefault();setOpen(true);}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key);},[disabled]);
  useEffect(()=>{if(open){dialog.current?.showModal();if(!matchMedia("(pointer: coarse)").matches)input.current?.focus();}else dialog.current?.close();},[open]);
  const matches=platformGames.flatMap((g,index)=>(category==="Все игры"||category===g.genre)&&[g.title,g.genre,g.description,g.detail].join(" ").toLocaleLowerCase("ru").includes(query.trim().toLocaleLowerCase("ru"))?[{g,index}]:[]);
  const jump=(id:string)=>{close();document.getElementById(id)?.scrollIntoView({behavior:prefersStaticPlatform(window.matchMedia("(prefers-reduced-motion: reduce)"))?"instant":"smooth",block:"start"});};
  return <>
    <nav className="spatialSceneNav" aria-label="Навигация по сцене" hidden={disabled}><button ref={opener} type="button" onClick={()=>setOpen(true)} aria-label="Открыть навигатор и поиск игр"><span className="spatialNavLabel">Меню</span><svg viewBox="0 0 24 14" width="24" height="14" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M0 3H24M0 11H24"/></svg><span className="spatialNavChapter">/ {chapter}</span></button><a href="#spatial-lab">LAB</a></nav>
    <dialog ref={dialog} className="spatialIndex" aria-label="Навигатор BLACKCROWN" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}>
      <div className="spatialIndexFrame"><header><span>BLACKCROWN / НАВИГАЦИЯ</span><button type="button" onClick={close} aria-label="Закрыть навигатор">×</button></header>
        <nav aria-label="Главы сайта"><button type="button" onClick={()=>jump("spatial-start")}>Начало</button>{chapterName && <button type="button" onClick={()=>jump("spatial-worlds")}>{chapterName}</button>}<button type="button" onClick={()=>jump("spatial-lab")}>Лаборатория</button><button type="button" onClick={()=>jump("spatial-sites")}>Сайты</button></nav>
        <nav aria-label="Разделы BLACKCROWN"><a href="/games/">Каталог игр</a><a href="/sites/">Все сайты</a><a href="/store">Магазин</a><a href="/about">О проекте</a><a href="/account">Профиль ↗</a></nav>
        {open && <PhoneDisplay close={close} />}
        <label className="spatialSearchLabel">Какой мир ищешь?<input ref={input} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Игра, жанр или настроение" autoComplete="off"/></label>
        <div className="spatialIndexCategories" role="group" aria-label="Категории навигатора">{SPATIAL_CATEGORIES.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>onCategory(c)}>{c==="Все игры"?"Все":c}</button>)}</div>
        <p className="spatialIndexCount" role="status"><DecodedText text={"Найдено: "+matches.length} token={query+category}/></p>
        <div className="spatialIndexResults">{matches.map(({g,index})=><button type="button" key={g.id} onClick={()=>{close();onGame(index);}}><img src={open ? g.image : undefined} alt="" width="96" height="60"/><span><strong>{g.title}</strong><small>{g.genre} / {g.status}</small></span><span aria-hidden="true">↗</span></button>)}</div>
        {!matches.length&&<p className="spatialSearchEmpty">Другие миры найдутся по названию или жанру. <button type="button" onClick={()=>{setQuery("");onCategory("Все игры");}}>Сбросить поиск</button></p>}
        <footer>Поиск по играм BLACKCROWN<a href="/support">Помощь ↗</a></footer>
      </div>
    </dialog>
  </>;
}
