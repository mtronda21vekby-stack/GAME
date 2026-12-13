import type { CameraKeyframe } from "../../experience/camera/CameraKeyframes";
import type { SpatialJourneyStops } from "./SpatialAxis";

// Keep a little distance around the silhouette so the near plane can cross it.
const openingFov=35;
const openingY=.345;
const distance=(aspect:number)=>Math.max(aspect>=.92?1.02:1.242,.556/aspect);

export function installationFrames(frames:CameraKeyframe[], stops:SpatialJourneyStops, axis:number, aspect:number, height:number, compact:boolean, reduced:boolean) {
  const first = stops.projects[0];
  if(!first) return frames;
  const offset = compact ? height <= 520 ? .9 : 1.8 : 0;
  const pose = (progress:number,x:number,y:number,z:number,aimX=0,aimY=y):CameraKeyframe => ({
    progress,position:[x*axis,y*axis,z*axis-offset],target:[aimX*axis,aimY*axis,0],fov:openingFov,
  });
  const wide = Math.min(1,Math.max(.5,aspect));
  const start = pose(0,0,openingY,distance(aspect),0,.307);
  const gallery = stops.projects.map((at,i) => {
    const t=i/Math.max(1,stops.projects.length-1);
    const side=i%2===0?1:-1;
    // Look across the same spine from successive sides, in the open gap
    // beside the projected work. Keep the deeper projects clear of the lens.
    return pose(at,side*.085,.084-t*.42,.565+.06*wide,-.055*wide);
  });
  const entrance = reduced ? [start,{...start,progress:first*.54}] : [
    start,
    pose(first*.145,.14,.327,1.02,.008,.315),
    pose(first*.32,.34,.286,.762,.012,.273),
    pose(first*.55,.26,.167,.549,-.005,.17),
    pose(first*.78,-.055,.132,.559,-.058*wide),
  ];
  return [...entrance,...gallery,...frames.filter(frame=>frame.progress>=stops.exit)];
}
