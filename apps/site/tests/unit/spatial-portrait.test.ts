import {describe,expect,it} from "vitest";
import {PerspectiveCamera,Vector3} from "three";
import {CameraRig} from "../../src/experience/camera/CameraRig";
import {INITIAL_SCROLL_SNAPSHOT} from "../../src/experience/types";
import {applySculptureParallax,spatialAxisJourney} from "../../src/components/spatial/SpatialAxis";
import {createInscription,placeInscription,installationFrames,titleDepth} from "../../src/components/spatial/SpatialPortrait";

describe("BLACKCROWN installation",()=>{
  it.each([[320,568],[390,844],[430,932],[844,390],[1440,900]])("retraces the sculpture and inscription at %i x %i", (width,height)=>{
    const stops={intro:.13,projects:[.2,.344,.488,.632],exit:.696,lab:.87};
    const compact=width<=760||height<=520;
    const {frames,axisHeight}=spatialAxisJourney({width,height,compact,stops,
      slot:{x:width/2,y:height/2,width,height}});
    const path=installationFrames(frames,stops,axisHeight,width/height,height,compact,false);
    expect(path.filter(f=>f.progress>=stops.exit)).toEqual(frames.filter(f=>f.progress>=stops.exit));
    expect(path.every((f,i)=>!i||f.progress>path[i-1].progress)).toBe(true);
    const camera=new PerspectiveCamera(36,width/height,.1,100),rig=new CameraRig(camera,path,true);
    const sample=(t:number)=>{
      rig.update({...INITIAL_SCROLL_SNAPSHOT,progress:t*stops.projects[0],viewportWidth:width,viewportHeight:height},{x:0,y:0},0);
      camera.updateMatrixWorld();
      const near=new Vector3(0,.349*axisHeight,0).project(camera);
      const far=new Vector3(0,.349*axisHeight,titleDepth*axisHeight).project(camera);
      return [...camera.position.toArray(),camera.fov,...near.toArray(),...far.toArray()];
    };
    const poses=Array.from({length:101},(_,i)=>sample(i/100));
    expect(poses[0][4]).toBeCloseTo(poses[0][7],6);
    expect(Math.abs(poses[28][4]-poses[28][7])*width/2).toBeGreaterThan(45);
    expect(poses[0][1]-poses[100][1]).toBeGreaterThan(axisHeight*.25);
    for(let i=100;i>=0;i--){
      expect(poses[i].every(Number.isFinite)).toBe(true);
      expect(sample(i/100)).toEqual(poses[i]);
    }
    const title=createInscription();
    placeInscription(title,axisHeight,width/height);
    expect(title.position.z).toBeLessThan(0);
    expect(title.position.clone().add(new Vector3(title.scale.x/2,0,0)).project(camera).x).toBeLessThan(1);
    title.geometry.dispose();title.material.dispose();
    sample(.28);
    const before=camera.quaternion.clone();
    applySculptureParallax(camera,{x:.0001,y:0},.056,stops);
    expect(before.angleTo(camera.quaternion)).toBeLessThan(.0001);
  });
});

import {detailPosterFrame,fighterCrop} from "../../src/components/spatial/detailTransition";
import {exhibitionPose} from "../../src/components/spatial/SpatialGalleryStage";
it("opens Ballcrown from its projected crop to the full source and back",()=>{
  const frame=(a:number)=>detailPosterFrame(300,390,1.6,a,true);
  const start=frame(0),end=frame(1);
  expect(start.width).toBeCloseTo(300*fighterCrop.width);
  expect(start.x*300-start.width*.5).toBeCloseTo(300*fighterCrop.left);
  expect(start.y*390-start.height*.5).toBeCloseTo(fighterCrop.top*start.height);
  expect(end.width).toBeCloseTo(300);
  expect(end.x).toBe(.5);expect(end.y).toBe(.5);
  for(const t of [0,.25,.5,.75,1,.5,0]){
    const pose=frame(t);expect(pose.width/pose.height).toBeCloseTo(1.6);
  }
});

it("keeps the next world clear of the installation and the main plane clear of the spine",()=>{
  const pose=(d:number)=>exhibitionPose(d,false,false,390/844);
  expect(pose(1+1/.72).x).toBeGreaterThan(1.4);
  expect(pose(1).x).toBeLessThan(1);
  expect(pose(1).z).toBeLessThan(0);
  expect(pose(.5).z).toBeGreaterThan(.25);
  expect(pose(0).z).toBeGreaterThan(pose(.5).z);
});
