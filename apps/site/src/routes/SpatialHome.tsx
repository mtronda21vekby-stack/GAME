import React from "react";
import { MotionStudio } from "../motion/MotionStudio";
import { mountOrbitControl } from "../motion/orbitControl";
import { mountTiltControl } from "../motion/tiltControl";
import "../motion/tilt.css";
import { canStartAtrium, isAtriumCovered, observeAtriumCover, startNoraIntro } from "../noraIntro";
import { PlatformHeader } from "../components/platform/PlatformHeader";
import { SpatialPoster, SculpturePlate } from "../components/spatial/SpatialPoster";
import { GameDetail, type PanelOrigin } from "../components/spatial/GameDetail";
import { GamePanelGrid } from "../components/spatial/GamePanel";
import type { SpatialSceneHandle } from "../components/spatial/SpatialScene";
import { isSpatialGameLaunch, nextWorldIndex } from "../components/spatial/spatialState";
import { platformGames } from "../lib/platformGames";
import { readSpatialReturn, rememberSpatialReturn, spatialReturnForGame, type SpatialReturn } from "../components/spatial/spatialNavigation";
import "../styles/spatial.css";
import "../styles/installation.css";
import { StudioPortal } from "../studio/StudioPortal";
import { Arrow } from "../studio/ProjectArt";
import { clearSpatialCase, hasSpatialCaseEntry, spatialCaseIndex, spatialCaseOrigin, writeSpatialCase } from "../components/spatial/spatialHistory";
import { SpatialNavigator } from "../components/spatial/SpatialNavigator";

const SpatialScene = React.lazy(() => import("../components/spatial/SpatialScene"));


export default function SpatialHome({ exhibition = false }: { exhibition?: boolean }) {
  const tiltRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const node = tiltRef.current;
    const host = node?.parentElement;
    if (node && host) return mountTiltControl(node, host, false, display =>
      mountOrbitControl(node, host, display, (pose, immediate) => sceneRef.current?.setOrbit(pose, immediate))
    );
  }, []);
  const stageRef = React.useRef<HTMLElement>(null);
  const sceneRef = React.useRef<SpatialSceneHandle>(null);
  const [initialView] = React.useState(() => (spatialCaseIndex(window.location.hash)!==undefined?spatialCaseOrigin(window.history.state):undefined)??readSpatialReturn(window.history.state, window.location.pathname));
  const [worldIndex, setWorldIndex] = React.useState(initialView?.worldIndex ?? spatialCaseIndex(window.location.hash) ?? 0);
  const [category, setCategory] = React.useState<string>(initialView?.category ?? "Все игры");
  const behindIntro = React.useSyncExternalStore(observeAtriumCover, isAtriumCovered);
  // Once started, retain the same renderer when the intro is replayed.
  const [sceneStarted, setSceneStarted] = React.useState(canStartAtrium);
  React.useEffect(() => {
    if (sceneStarted) return;
    const prepare = () => { if (canStartAtrium()) setSceneStarted(true); };
    const unsubscribe = observeAtriumCover(prepare);
    prepare();
    return unsubscribe;
  }, [sceneStarted]);
  const [crownMetal,setCrownMetal]=React.useState(false);
  const toggleCrown=()=>setCrownMetal(value=>!value);
  const [paused, setPaused] = React.useState(false);
  const [detailIndex,setDetailIndex]=React.useState<number|null>(()=>spatialCaseIndex(window.location.hash)??null);
  React.useEffect(()=>{
    function arrival(event:Event) {
      if((event as CustomEvent).detail?.transfer && scrollY<8)sceneRef.current?.strike();
    }
    window.addEventListener("blackcrown:breach-end",arrival);
    return ()=>window.removeEventListener("blackcrown:breach-end",arrival);
  },[]);
  const replay=()=>{
    window.scrollTo({top:0,behavior:"instant"});
    sceneRef.current?.syncScroll();
    setCrownMetal(false);
    startNoraIntro(true);
  };
  const [labStatus,setLabStatus] = React.useState("");
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [detailFocus, setDetailFocus] = React.useState(false);
  const closingRequested=React.useRef(false);
  const detailCommand=React.useRef<{open:boolean;index:number|null}>({open:false,index:detailIndex});
  const navigationEpoch=React.useRef(0),pendingPopFrame=React.useRef(0);
  const searchAfterClose=React.useRef(false);
  const [navigatorSignal,setNavigatorSignal]=React.useState(0);
  const panelOrigin = React.useRef<PanelOrigin | null>(null);
  const [sceneStatus, setSceneStatus] = React.useState<"loading" | "ready" | "fallback">("loading");
  const [studioOpen, setStudioOpen] = React.useState(false);
  // Keep the closing animation mounted, but don't download a game cover on entry.
  const [detailLoaded, setDetailLoaded] = React.useState(exhibition || detailIndex !== null);
  const [load,setLoad]=React.useState({complete:0,total:0,phase:"download"});
  const onProgress = React.useCallback((complete:number,total:number,phase="download") => setLoad({complete,total,phase}), []);
  const closeDetail = React.useCallback(() => {
    // A direct case link can close without a popstate event.
    closingRequested.current=false;
    detailCommand.current={open:false,index:null};
    sceneRef.current?.setDetailOpen(false);
    setDetailFocus(false);setDetailOpen(false);setDetailIndex(null);
    if(searchAfterClose.current){searchAfterClose.current=false;setNavigatorSignal(value=>value+1);}
  }, []);
  const startClosingDetail = React.useCallback(() => setDetailFocus(false), []);
  const visibleGames = React.useMemo(() => platformGames.flatMap((item, index) => category === "Все игры" || item.genre === category ? [index] : []), [category]);
  const game = platformGames[worldIndex],detailGame=platformGames[detailIndex??worldIndex];
  const detailIndexRef=React.useRef(detailIndex);detailIndexRef.current=detailIndex;
  const step = (direction: number) => {if(closingRequested.current)return;const next=nextWorldIndex(detailIndexRef.current??worldIndex,direction,visibleGames);detailIndexRef.current=next;detailCommand.current.index=next;setDetailIndex(next);writeSpatialCase(window.history,window.location,next,spatialCaseOrigin(window.history.state)??{...view.current,scrollY:pageScroll.current},true);};
  const view = React.useRef({ worldIndex, category, detailOpen });
  view.current = { worldIndex, category, detailOpen };
  const pageScroll = React.useRef(initialView?.scrollY ?? window.scrollY);
  const launchView = React.useRef<SpatialReturn | null>(null);
  const entryPath = React.useRef(window.location.pathname);
  const rememberView = React.useCallback(() => {
    if (window.location.pathname === entryPath.current&&!view.current.detailOpen) rememberSpatialReturn(window.history, entryPath.current, launchView.current ?? { ...view.current, scrollY: pageScroll.current });
  }, []);

  // Dropping to the static exhibition removes the camera runway. Re-align
  // a direct chapter link once, only if the visitor is still at that anchor.
  const linkedChapter=React.useRef<{hash:string;top:number}|null>(null);
  React.useLayoutEffect(()=>{
    if(sceneStatus==="loading"||!linkedChapter.current)return;
    const {hash,top}=linkedChapter.current;
    linkedChapter.current=null;
    if(sceneStatus==="fallback" && location.hash===hash && Math.abs(scrollY-top)<2){
      const target = hash.slice(1);
      document.getElementById(target)?.scrollIntoView({behavior:"instant"});
    }
  },[sceneStatus,exhibition]);
  React.useLayoutEffect(() => {
    let timer = 0;
    const restoration=window.history.scrollRestoration;window.history.scrollRestoration="manual";
    // Restore before the lazy scene samples its initial scroll pose.
    if (initialView) window.scrollTo({ top: initialView.scrollY, behavior: "instant" });
    if(!initialView && ["#spatial-start","#spatial-worlds","#spatial-lab","#spatial-sites"].includes(window.location.hash)){
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({behavior:"instant"});
      linkedChapter.current={hash:window.location.hash,top:scrollY};
    }
    const linkedCase=spatialCaseIndex(window.location.hash);
    if(linkedCase!==undefined){
      detailCommand.current={open:true,index:linkedCase};
      if(!initialView){const panel=document.querySelector(`[data-game-id="${platformGames[linkedCase].id}"]`);panel?.scrollIntoView({block:"center",behavior:"instant"});}
      setDetailFocus(true);setDetailOpen(true);
    }
    pageScroll.current = window.scrollY;
    const onScroll = () => {
      if (view.current.detailOpen || launchView.current) return;
      pageScroll.current = window.scrollY;
      window.clearTimeout(timer);
      // Write after the gesture, without replacing history on every animation frame.
      timer = window.setTimeout(rememberView, 160);
    };
    const onPageShow = (event:PageTransitionEvent) => {
      if(!event.persisted||!launchView.current)return;
      const saved=launchView.current;launchView.current=null;
      const origin=view.current.detailOpen?spatialCaseOrigin(window.history.state):undefined,restored=origin??saved;
      setWorldIndex(restored.worldIndex);setCategory(restored.category);
      window.scrollTo({top:restored.scrollY,behavior:"instant"});pageScroll.current=restored.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", rememberView);
    window.addEventListener("pageshow", onPageShow);
    return () => { window.history.scrollRestoration=restoration;window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); window.removeEventListener("pagehide", rememberView); window.removeEventListener("pageshow",onPageShow); };
  }, [initialView, rememberView]);
  React.useEffect(rememberView, [worldIndex, category, rememberView]);

  React.useEffect(()=>{
    const pop=()=>{
      const epoch=++navigationEpoch.current;cancelAnimationFrame(pendingPopFrame.current);
      closingRequested.current=false;
      if(window.location.pathname!==entryPath.current)return;
      window.history.scrollRestoration="manual";
      const index=spatialCaseIndex(window.location.hash);
      if(index===undefined){detailCommand.current.open=false;const root=readSpatialReturn(window.history.state,entryPath.current);if(root){setWorldIndex(root.worldIndex);setCategory(root.category);pageScroll.current=root.scrollY;window.scrollTo({top:root.scrollY,behavior:"instant"});}setDetailOpen(false);return;}
      const origin=spatialCaseOrigin(window.history.state),hash=window.location.hash;
      if(origin){setWorldIndex(origin.worldIndex);setCategory(origin.category);window.scrollTo({top:origin.scrollY,behavior:"instant"});pageScroll.current=origin.scrollY;}
      pendingPopFrame.current=requestAnimationFrame(()=>{pendingPopFrame.current=0;if(epoch!==navigationEpoch.current||window.location.hash!==hash||window.location.pathname!==entryPath.current)return;const panel=document.querySelector(`.spatialGamePanel[data-game-id="${platformGames[origin?.worldIndex??index].id}"]`),top=panel?.getBoundingClientRect().top;if(top!==undefined&&(top<90||top>innerHeight*.7)){window.scrollTo({top:window.scrollY+top-Math.min(140,innerHeight*.35),behavior:"instant"});pageScroll.current=window.scrollY;}sceneRef.current?.syncScroll();openDetail(index,false);});
    };
    window.addEventListener("popstate",pop);return()=>{++navigationEpoch.current;cancelAnimationFrame(pendingPopFrame.current);window.removeEventListener("popstate",pop);};
  },[]);

  function openDetail(index: number,recordHistory=true) {
    if(recordHistory&&(closingRequested.current||(detailCommand.current.open&&detailCommand.current.index===index)))return;
    ++navigationEpoch.current;cancelAnimationFrame(pendingPopFrame.current);pendingPopFrame.current=0;
    const replacing=detailCommand.current.open;
    closingRequested.current=false;
    const saved=!recordHistory||replacing?spatialCaseOrigin(window.history.state):undefined;
    const originIndex=saved?.worldIndex??index;
    if(recordHistory){const root=saved??{...view.current,worldIndex:index,scrollY:window.scrollY};pageScroll.current=root.scrollY;if(!replacing)rememberSpatialReturn(window.history,entryPath.current,root);writeSpatialCase(window.history,window.location,index,root,replacing);}
    detailCommand.current={open:true,index};detailIndexRef.current=index;
    setDetailLoaded(true);setWorldIndex(originIndex);setDetailIndex(index);
    const panel = [...document.querySelectorAll<HTMLElement>(`.spatialGamePanel[data-game-id="${platformGames[originIndex].id}"]`)].find(element => element.getClientRects().length && getComputedStyle(element).visibility !== "hidden");
    const box = (panel?.querySelector(".spatialPanelMedia") ?? panel)?.getBoundingClientRect();
    panelOrigin.current = box ? { gameId: platformGames[originIndex].id, left: box.left, top: box.top, width: box.width, height: box.height, viewportWidth: window.innerWidth, viewportHeight: window.innerHeight } : null;
    // Freeze before the dialog's layout effect locks scrolling, not in a later passive effect.
    sceneRef.current?.setDetailOpen(true);
    setDetailFocus(true); setDetailOpen(true);
  }
  function requestCloseDetail(){
    if(closingRequested.current)return;closingRequested.current=true;
    if(hasSpatialCaseEntry(window.history.state))window.history.back();
    else{clearSpatialCase(window.history,window.location);setDetailOpen(false);}
  }
  function navigateGame(index:number){
    if (!exhibition) return openDetail(index);
    setWorldIndex(index);requestAnimationFrame(()=>{const el=document.querySelector<HTMLElement>(`[data-game-id="${platformGames[index].id}"]`);el?.scrollIntoView({block:"center",behavior:"instant"});});
  }

  function changeCategory(next: string) {
    setCategory(next);
    if (next !== "Все игры" && game.genre !== next) setWorldIndex(Math.max(0, platformGames.findIndex(item => item.genre === next)));
  }
  function togglePause(){
    const next=!paused;
    // Acknowledge the control in this event, before React's passive prop effects.
    sceneRef.current?.setPaused(next);setPaused(next);
  }
  function releaseBeforeGame(event: React.MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
    if (isSpatialGameLaunch(link.href, window.location.origin)) {
      const pathname=new URL(link.href).pathname;
      const index=platformGames.findIndex(item=>new URL(item.href,window.location.origin).pathname===pathname);
      launchView.current=spatialReturnForGame(index,{...view.current,scrollY:view.current.detailOpen?pageScroll.current:window.scrollY});
      setWorldIndex(launchView.current.worldIndex);setCategory(launchView.current.category);
      rememberSpatialReturn(window.history,entryPath.current,launchView.current);sceneRef.current?.dispose();setSceneStatus("fallback");
    } else rememberView();
  }

  return (
    <div className="spatialPage platPage" data-scene-state={sceneStatus} data-tilt-paused={paused || detailOpen || studioOpen || undefined} data-detail-open={detailOpen} data-site-build={import.meta.env.VITE_APP_COMMIT} onClickCapture={releaseBeforeGame}>
      <a className="platSkip" href="#spatial-main">К содержимому</a>
      <PlatformHeader />
      <div ref={tiltRef} className="bcTilt" hidden />
      <a className="bcMobileSites" href="/sites/">Сайты</a>
      <main id="spatial-main">
        <section className="spatialJourney" ref={stageRef} aria-label={exhibition ? "Игровые миры BLACKCROWN" : "BLACKCROWN"}>
          <div className="spatialCanvasSticky">
            <SpatialPoster />
            {sceneStarted && <React.Suspense fallback={null}><SpatialScene crownMetal={crownMetal} ref={sceneRef} stageRef={stageRef} worldIndex={detailIndex??worldIndex} visibleGames={visibleGames} detailOpen={detailOpen} detailFocus={detailFocus} paused={paused || behindIntro || studioOpen} onStatus={setSceneStatus} onProgress={onProgress} /></React.Suspense>}
            <div className="spatialVignette" aria-hidden="true" />
          </div>
          <div className="spatialJourneyContent">
            <section className="spatialHero" id="spatial-start" aria-labelledby="spatial-title">
              <div className="artifactTitle">
                <h1 id="spatial-title">BLACKCROWN</h1>
              </div>
              {sceneStatus==="ready"&&!paused&&(
                <>
                  <button type="button" className="artifactTouch" onClick={event=>{
                    if(event.detail&&sceneRef.current?.crownHit(event.clientX,event.clientY))toggleCrown();
                    else sceneRef.current?.strike();
                  }} aria-label="Коснуться металла и зажечь свет">
                    <span><svg aria-hidden="true" width="25" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor"><path d="M0 6H7L9 3L12 11L15 1L17 6H25"/></svg>Коснись металла</span>
                  </button>
                  <button type="button" className="crownMode" data-metal={crownMetal} onClick={toggleCrown}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="currentColor">
                      {[3,9,15].flatMap(x=>[3,9,15].map(y=><circle key={20*x+y} cx={x} cy={y} r={crownMetal?1.25:x===9||y===9?1.8:1}/>))}
                    </svg>
                    {crownMetal?"Вернуть точки":"Собрать корону"}
                  </button>
                </>
              )}
              <div className="spatialBrandSlot" aria-hidden="true"><SculpturePlate priority={sceneStarted} /></div>
              <div className="spatialHeroDock">
                <a href="#spatial-worlds" className="enterWorlds">
                  <svg viewBox="0 0 32 54" width="32" height="54" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M16 1V50M2 36L16 51L30 36"/></svg>
                  {exhibition ? "Коллекция игр" : "К океану"}
                </a>
                <button className="bcReplayIntro" type="button" onClick={replay} aria-label="Повторить сцену с Норой">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.2 7.1M3 4v7h7"/><path d="M10 8.5v7l5-3.5z" fill="currentColor" stroke="none"/></svg>
                  Нора
                </button>
                {sceneStatus!=="fallback"&&load.phase!=="complete"
                  ? <div className="spatialLoad" role="status"><span className="installationText">Загрузка скульптуры</span>{load.total?Math.min(99,Math.round(load.complete/load.total*100))+"%":"···"}</div>
                  : exhibition ? <a className="installationPlay" href={platformGames[0].href}>Ballcrown ↗</a>
                  : <a className="installationPlay" href="/games/">Игры ↗</a>}
              </div>
            </section>
            {exhibition ? (
              <section className="spatialGallerySection" id="spatial-worlds" aria-labelledby="spatial-world-title">
                <span id="spatial-games"/><span id="spatial-intro"/>
                <div className="spatialGalleryHead"><h2 className="installationText" id="spatial-world-title">Игры BLACKCROWN</h2></div>
                <GamePanelGrid loadCovers={sceneStarted} selected={worldIndex} visible={visibleGames} onOpen={openDetail}/>
                <div className="spatialGalleryFoot">
                  {category!=="Все игры"&&<button type="button" onClick={()=>changeCategory("Все игры")}>{category} ×</button>}
                  <a href="/games/">Весь каталог ↗</a>
                </div>
              </section>
            ) : (
              <section className="spatialOcean bcOceanHost" id="spatial-worlds" aria-label="Океан">
                <MotionStudio onBusy={setStudioOpen} />
                <span id="spatial-games" /><span id="spatial-intro" />
              </section>
            )}
            <section className="spatialTransition" id="spatial-transition" aria-labelledby="spatial-transition-title">
              <div><h2 id="spatial-transition-title" className="spatialEyebrow">03 &nbsp; / &nbsp; Погружение</h2>
              </div>
            </section>
            <StudioPortal paused={paused || studioOpen}>
            <section className="spatialMaterial" aria-labelledby="spatial-material-title">
              <div className="spatialMaterialCopy">
                <p className="spatialEyebrow">04 / BLACKCROWN LAB</p>
                <h2 id="spatial-material-title">Жидкий металл</h2>
                <p id="spatial-cloth-help">
                  {paused ? "Сцена на паузе." : sceneStatus==="fallback" ? "Статичная поверхность" : <>
                    <span className="labGesture">Коснись или потяни в сторону</span>
                    <span className="labStatic">Движение отключено</span>
                    <span className="labKeys">Enter или пробел — волна</span>
                  </>}
                </p>
                <a className="bcLabNext" href="#spatial-sites">Сайты и шаблоны <Arrow side="right"/></a>
                <span className="installationText spatialClothStatus" role="status">{labStatus}</span>
              </div>
              <button className="spatialClothControl" type="button"
                aria-label="Коснуться металлического полотна" aria-describedby="spatial-cloth-help"
                onClick={event=>{
                  const keyboard=event.detail===0;
                  const accepted=sceneRef.current?.touchCloth(keyboard?undefined:event.clientX,keyboard?undefined:event.clientY);
                  setLabStatus(paused?"Сцена на паузе.":sceneStatus==="fallback"?"Статичная поверхность.":accepted?"Касание принято.":"Движение отключено.");
                }}>
                <span className="spatialClothFallback" aria-hidden="true">
                  <svg viewBox="0 0 100 84" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
                    <path d="M4 23 22 37 50 6 78 37 96 23 88 66H12Z M15 78H85"/>
                  </svg>
                </span>
              </button>
            </section>
            </StudioPortal>
          </div>
        </section>
        <section className="spatialAbout" id="spatial-outro" aria-label="Продолжение">
          <a className="platButton spatialReturnLink" href="#spatial-start">К короне <span aria-hidden="true">↑</span></a>
          <nav className="spatialActions" aria-label="Другие разделы">
            <a className="platTextLink" href="/sites/">Сайты <span aria-hidden="true">↗</span></a>
            <a className="platTextLink" href="/about">О проекте <span aria-hidden="true">↗</span></a>
            <a className="platTextLink" href="/games/">Игры <span aria-hidden="true">↗</span></a>
            <a className="platTextLink" href="/nexus-lab">Сцена короны <span aria-hidden="true">↗</span></a>
          </nav>
        </section>
      </main>
      <SpatialNavigator chapterName={exhibition ? "Игры" : "Океан"} category={category} onCategory={changeCategory} onGame={navigateGame} disabled={detailOpen || studioOpen} openSignal={navigatorSignal}/>
      <button className="spatialMotionToggle" type="button" aria-pressed={paused} aria-label={paused ? "Продолжить движение сцены" : "Пауза движения сцены"} onClick={togglePause}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span><span>{paused ? "Продолжить" : "Пауза"}</span></button>
      {sceneStarted && detailLoaded && <GameDetail exhibition={exhibition} open={detailOpen} origin={panelOrigin.current} game={detailGame} canCycle={visibleGames.length > 1} paused={paused} onTogglePause={togglePause} onClosing={startClosingDetail} onClose={closeDetail} onRequestClose={requestCloseDetail} onSearch={()=>{searchAfterClose.current=true;requestCloseDetail();}} onPrevious={() => step(-1)} onNext={() => step(1)}/>}
    </div>
  );
}
