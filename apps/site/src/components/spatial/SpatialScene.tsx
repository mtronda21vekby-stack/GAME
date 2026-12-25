import { forwardRef, useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import { compactSculpture, downloadSculpture, type SculptureDownload } from "./sculptureDownload";
import { isNoraStriking, observeAtriumCover } from "../../noraIntro";
import { warmSeaRelief } from "./WaveField";
import type { OrbitPose } from "../../motion/orbitPose";
import { SpatialSceneRuntime } from "./SpatialSceneRuntime";

export type SpatialSceneHandle = { setOrbit:(pose:OrbitPose,immediate?:boolean)=>void; crownHit:(x:number,y:number)=>boolean; strike:()=>void; dispose: () => void; touchCloth:(x?:number,y?:number)=>boolean; setDetailOpen:(open:boolean)=>void;setPaused:(paused:boolean)=>void;syncScroll:()=>void };
type Props = { crownMetal:boolean; stageRef: RefObject<HTMLElement>; worldIndex: number; visibleGames: readonly number[]; paused: boolean; detailOpen: boolean; detailFocus: boolean; onStatus: (status: "ready" | "fallback") => void; onProgress: (complete: number, total: number,phase?:"download"|"prepare"|"complete") => void };

const SpatialScene = forwardRef<SpatialSceneHandle, Props>(function SpatialScene({ crownMetal, stageRef, worldIndex, visibleGames, paused, detailOpen, detailFocus, onStatus, onProgress }, ref) {
  const hostRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<SpatialSceneRuntime | null>(null);
  const settings = useRef({ crownMetal, worldIndex, visibleGames, paused, detailOpen, detailFocus });
  settings.current = { crownMetal, worldIndex, visibleGames, paused, detailOpen, detailFocus };
  useImperativeHandle(ref, () => ({ setOrbit(pose,immediate){runtimeRef.current?.setOrbit(pose,immediate);},crownHit(x,y){return runtimeRef.current?.crownHit(x,y)??false;},strike(){runtimeRef.current?.strike();},dispose() { runtimeRef.current?.dispose(); runtimeRef.current = null; },touchCloth(x,y){return runtimeRef.current?.touchCloth(x,y)??false;},setDetailOpen(open){runtimeRef.current?.setDetailOpen(open);},setPaused(value){runtimeRef.current?.setPaused(value);},syncScroll(){runtimeRef.current?.syncScroll();} }), []);
  useEffect(() => {
    let alive = true, pending = 0;
    let download: SculptureDownload | undefined;
    let unsubscribe: (() => void) | undefined;
    const initialize = () => {
      if (!alive || !hostRef.current || !stageRef.current || runtimeRef.current) return;
      if (isNoraStriking()) {
        // Start one transfer now, even if the player is paused during a punch.
        if (!download) {
          download = downloadSculpture(window.matchMedia(compactSculpture).matches, onProgress);
          warmSeaRelief(download.controller.signal);
        }
        unsubscribe ??= observeAtriumCover(() => {
          // Nora dispatches the tracking cue inside her own draw. Give that
          // frame to the compositor before opening a second WebGL context.
          if (isNoraStriking()) return;
          unsubscribe?.();
          unsubscribe = undefined;
          pending = requestAnimationFrame(initialize);
        });
        return;
      }
      unsubscribe?.();
      unsubscribe = undefined;
      try {
        const runtime = new SpatialSceneRuntime({ host: hostRef.current, stage: stageRef.current, onStatus: status => { if (alive) onStatus(status); }, onProgress }, download);
        download = undefined;
        runtimeRef.current = runtime;
        const current = settings.current;
        runtime.setCrownMetal(current.crownMetal,true);
        runtime.setWorld(current.worldIndex, current.visibleGames); runtime.setPaused(current.paused); runtime.setDetailOpen(current.detailOpen); runtime.setDetailFocus(current.detailFocus);
      } catch(error) { download?.controller.abort(); download = undefined; console.warn("BLACKCROWN scene initialization failed",error);onStatus("fallback"); }
    };
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) initialize(); };
    initialize(); window.addEventListener("pageshow", onPageShow);
    return () => { alive = false; cancelAnimationFrame(pending); unsubscribe?.(); download?.controller.abort(); window.removeEventListener("pageshow", onPageShow); runtimeRef.current?.dispose(); runtimeRef.current = null; };
  }, [stageRef, onStatus, onProgress]);
  useEffect(() => { runtimeRef.current?.setCrownMetal(crownMetal,settings.current.paused); }, [crownMetal]);
  useEffect(() => { runtimeRef.current?.setWorld(worldIndex, visibleGames); }, [worldIndex, visibleGames]);
  useEffect(() => { runtimeRef.current?.setPaused(paused); }, [paused]);
  useEffect(() => { runtimeRef.current?.setDetailOpen(detailOpen); }, [detailOpen]);
  useEffect(() => { runtimeRef.current?.setDetailFocus(detailFocus); }, [detailFocus]);
  return <div ref={hostRef} className="spatialSceneHost" aria-hidden="true" />;
});

export default SpatialScene;
