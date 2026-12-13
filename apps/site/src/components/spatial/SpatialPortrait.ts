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
  // Approach from one side on the final descent. A fixed penultimate
  // lateral offset used to cross the tip twice, especially at wide aspect.
  const tipX=Math.min(.085,(4.55-mount.x)/axis);
  const inspection=end>0?[
    close(.20,.225,.105,.848,.004,36.5),
    close(.40,.076,.079,.608,.018,36),
    close(.58,-.095,-.012,.511,.016,35.4),
    close(.78,-.296,tipX*.43,.458,.008,34.7),
    close(.916,-.42,tipX*.93,.421,.01,34.05),
    close(1,-.469,tipX,.383,.012,34),
  ]:[];
  return [start,...inspection,
    // Carry the downward velocity past the last vertebra before turning.
    // The gaze leaves the tip before the camera reaches the steel.
    pose(through(.12),4.54,4.02,4.84+(axis-18.33)*.197,-1.25,-.09,37.12),
    pose(through(.24),5.2,3.91,.11+(axis-18.33)*.055,-.36,.015,42.5-wide*2),
    pose(through(.37),gateX,3.9,-5.57,.096,.12,47.55-wide*5),
    pose(through(.56),6.38,3.76,-12.24,.05,.045,view-.18),
    pose(through(.76),6.67,3.23,-17.64,-.56,-.38,view-1.77),
    ...gallery,
    // Follow the inner wall of the flooded oculus, then level out facing LAB.
    pose(leave(.32),6.68,-1.68,-43.3,2.77,-.82,view-1.15),
    pose(leave(.63),10.3,-2.28,-47,2.66,-2.16,view+2.72),
    pose(stops.exit,13.38,-4.42,-51.54,1.02,-2.6,view+2.46),
    pose(dive(.48),14.04,-7.1,-55.79,.06,-1.1,view-3.33+wide*2),
    lab,still(lab,1),
  ];
}
