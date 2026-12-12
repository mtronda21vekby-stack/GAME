import { useEffect, useRef } from "react";
import { prefersStaticPlatform } from "../platform/usePlatformParallax";

/** The accessible text never changes. The brief visual decode always resolves in 240ms. */
export function DecodedText({text,token}:{text:string;token:string}){
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const node=ref.current;
    if(!node)return;
    const query=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(prefersStaticPlatform(query)){node.textContent=text;return;}
    const start=performance.now();
    let frame=0,last=-1;
    const paint=(now:number)=>{
      if(prefersStaticPlatform(query)||now-start>=240){node.textContent=text;return;}
      const phase=Math.max(0,(now-start)/240),step=Math.floor(phase*8);
      if(step!==last){
        last=step;
        node.textContent=[...text].map((c,i)=>c===" "||i<text.length*phase?c:"/·+—"[(i+step)%4]).join("");
      }
      frame=requestAnimationFrame(paint);
    };
    frame=requestAnimationFrame(paint);
    // React may have committed the next label already. Never restore an old
    // label from cleanup, especially when motion has just been disabled.
    return()=>cancelAnimationFrame(frame);
  },[text,token]);
  return <span aria-label={text}><span aria-hidden="true" ref={ref}>{text}</span></span>;
}
