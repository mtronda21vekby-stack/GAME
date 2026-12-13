import type { CameraKeyframe } from "../../experience/camera/CameraKeyframes";
import type { SpatialJourneyStops } from "./SpatialAxis";

// The studio, cliff edge and pressure chamber use a common world origin. Keep
// the end of the flight above z=0 for the existing project and cloth rays.
export const studioZ=70;
export const seaY=-3;
export const gateX=5.8;
export const stillDepth=(axis:number)=>axis*2.55;
export const gateSlope=.19;
// Hang the model with the last vertebra at the opening's elevation. Moving
// along the rake of the steel also preserves the opening portrait exactly.
export function sculptureMount(axis:number) {
  const y=axis*.5+3.9;
  return {x:gateSlope*y,y};
}

export function installationFrames(frames:CameraKeyframe[], stops:SpatialJourneyStops, axis:number, aspect:number, height:number, compact:boolean, reduced:boolean) {
  const first=stops.projects[0];
  if(!first)return frames;
  const offset=compact?height<=520?.9:1.8:0;
  const depth=Math.max(aspect>=.92?1.02:1.242,.556/aspect)*axis;
  const pose=(progress:number,x:number,y:number,z:number,dx:number,dy:number,fov:number):CameraKeyframe=>({
    progress,position:[x,y,studioZ+z-offset],target:[x+dx,y+dy,studioZ+z-10],fov,
  });
  const mount=sculptureMount(axis);
  const start=pose(0,mount.x,mount.y+axis*.345,depth,0,-.38*axis/depth,35);
  const wide=Math.min(1,Math.max(0,(aspect-.55)*1.1));
  const view=51-wide*9;
  const gallery=stops.projects.map((at,i)=>{
    const t=stops.projects.length===1?.43:i/(stops.projects.length-1);
    return pose(at,4.2+2.2*Math.cos(5.4*t)-2.6*t,2.2-3.75*t,-22-18*t,
      -1.05+2.7*t,-.75+.9*t,view-5+3*Math.sin(t*Math.PI));
  });
  // Use the measured final project, including the case of one filtered result.
  const last=gallery[gallery.length-1].progress;
  const leave=(t:number)=>last+(stops.exit-last)*t;
  const dive=(t:number)=>stops.exit+(stops.lab-stops.exit)*t;
  const lab=pose(stops.lab,14,-8.7,-58,0,0,42);
  const still=(frame:CameraKeyframe,progress:number)=>({...frame,progress});
  if(reduced){
    // Keep both ends inside the clear area between the header and title.
    // This fixed camera reuses the same mesh, shader and texture set.
    const whole=pose(0,mount.x+axis*.026,mount.y-axis*.124,stillDepth(axis),0,0,35);
    const open=pose(first,6.4,2.2,-22,-1.05,-.75,view-5);
    return [whole,still(whole,first*.45),still(open,first*.78),still(open,leave(.35)),still(lab,dive(.1)),still(lab,1)];
  }
  // Native layout supplies the exact length of the inspection, including on
  // viewport changes. Keep the last viewport of travel for the steel and water.
  const end=stops.inspectionEnd??0;
  const through=(t:number)=>end+(first-end)*t;
  const close=(fraction:number,y:number,x:number,z:number,aim:number,fov:number)=>
    pose(end*fraction,mount.x+x*axis,mount.y+y*axis,z*axis,(aim-x)*10/z,-.15,fov);
  const inspection=end>0?[
    close(.18,.237,.128,.79,.003,37),
    close(.38,.095,.093,.51,.018,36),
    close(.58,-.095,-.036,.485,.02,35),
    close(.78,-.296,.026,.44,.004,35),
    close(.925,-.426,.108,.409,.012,34),
    close(1,-.469,Math.min(.085,(4.55-mount.x)/axis),.383,.012,34),
  ]:[];
  return [start,...inspection,
    pose(through(.11),4.6,4.17,5.9,(mount.x-4.6)*1.12,-.21,42),
    pose(through(.21),4.9,4.67,4.8,.12,-.97,49),
    pose(through(.3),5.68,4.02,-1.8,.25,-.4,56),
    pose(through(.37),gateX,3.9,-5.9,.25,-.28,59),
    pose(through(.48),5.98,3.65,-11.2,.7,-1.02,60),
    pose(through(.65),7.23,4.08,-16.3,.33,-1.7,view+4),
    ...gallery,
    pose(leave(.36),7.15,-1.68,-43.5,3.4,-.65,view+2),
    pose(leave(.69),11.6,-2.43,-47.2,2.8,-2.04,view+7),
    pose(stops.exit,13.52,-4.4,-51.4,1.54,-2.48,view+6),
    pose(dive(.49),14.62,-7.36,-55.65,-.59,-.67,view-1),
    lab,still(lab,1),
  ];
}
