import {describe,expect,it} from "vitest";
import {PerspectiveCamera,Vector3} from "three";
import {CameraRig} from "../../src/experience/camera/CameraRig";
import {INITIAL_SCROLL_SNAPSHOT} from "../../src/experience/types";
import {DoubleSide,FrontSide,Group,Mesh,MeshStandardMaterial,Raycaster} from "three";
import {finishHeroMaterials} from "../../src/components/spatial/SpatialHeroMaterial";
import {spatialAxisJourney} from "../../src/components/spatial/SpatialAxis";
import {SpatialFlight} from "../../src/components/spatial/SpatialFlight";
import {gateX,installationFrames,seaY,studioZ,sculptureMount} from "../../src/components/spatial/SpatialPortrait";

describe("BLACKCROWN flight",()=>{
  it("keeps the open mobile tip and leaves the head and desktop finish alone",()=>{
    for(const mobile of [false,true]){
      const parent=new Group();
      const surfaces=["CROWN","SKULL","SPINE"].map(name=>{
        const m=new MeshStandardMaterial();
        m.name="BLACKCROWN_"+name+"_PBR";parent.add(new Mesh(undefined,m));return m;
      });
      finishHeroMaterials(parent,mobile);
      expect(surfaces.map(m=>m.side)).toEqual([FrontSide,FrontSide,mobile?DoubleSide:FrontSide]);
      expect(surfaces.some(m=>m.transparent)).toBe(false);
    }
  });
  it.each([[320,568],[390,844],[440,812],[844,390],[1440,900]])("retraces both physical openings at %i x %i", (width,height)=>{
    for(const projects of [[.2,.344,.488,.632],[.4]]){
      const inspectionEnd=projects[0]*1.44/2.44;
      const stops={intro:projects[0]*.86,inspectionEnd,projects,exit:.787,lab:.92};
      const compact=width<=760||height<=520;
      const {frames,axisHeight}=spatialAxisJourney({width,height,compact,stops,
        slot:{x:width/2,y:height/2,width,height}});
      const path=installationFrames(frames,stops,axisHeight,width/height,height,compact,false);
      expect(path.every((f,i)=>!i||f.progress>path[i-1].progress)).toBe(true);
      const camera=new PerspectiveCamera(36,width/height,.1,240),rig=new CameraRig(camera,path,true);
      const flight=new SpatialFlight();flight.updateMatrixWorld(true);
      const sample=(progress:number)=>{
        rig.update({...INITIAL_SCROLL_SNAPSHOT,progress,viewportWidth:width,viewportHeight:height},{x:0,y:0},0);
        camera.updateMatrixWorld();
        return camera.position.clone();
      };
      const points=Array.from({length:301},(_,i)=>sample(i/300));
      const mount=sculptureMount(axisHeight);
      const top=sample(0),mid=sample(inspectionEnd*.5),tip=sample(inspectionEnd);
      expect(top.y-tip.y).toBeGreaterThan(axisHeight*.8);
      expect(mid.z).toBeLessThan(top.z);
      expect(tip.z).toBeGreaterThan(studioZ);
      expect(Math.abs(mid.y-mount.y)).toBeLessThan(.04*axisHeight);
      const bottom=new Vector3(mount.x,mount.y-.5*axisHeight,studioZ).project(camera);
      expect(Math.abs(bottom.x)).toBeLessThan(.55);
      expect(bottom.y).toBeGreaterThan(-.6);
      expect(bottom.y).toBeLessThan(.2);
      for(let i=1;i<=80;i++){
        const prior=sample(inspectionEnd*(i-1)/80);
        const now=sample(inspectionEnd*i/80);
        expect(now.y).toBeLessThan(prior.y);
        expect(now.z).toBeLessThan(prior.z);
      }
      const through=(t:number)=>inspectionEnd+(projects[0]-inspectionEnd)*t;
      const aperture=sample(through(.37));
      expect(aperture.z).toBeLessThan(studioZ-4.6);
      expect(aperture.z).toBeGreaterThan(studioZ-8);
      expect(aperture.x).toBeCloseTo(gateX);
      expect(sample(through(.56)).z).toBeLessThan(studioZ-11);
      expect(sample(stops.lab).y).toBeLessThan(seaY-4);
      for(let i=300;i>=1;i--){
        expect(sample(i/300).equals(points[i])).toBe(true);
        const from=points[i-1],to=points[i];
        if(from.z<=studioZ-3&&from.z>=studioZ-9){
          expect(Math.abs(from.x-gateX-.19*(from.y-3.9))).toBeLessThan(.8);
        }
        if(from.y>=seaY&&to.y<seaY){
          expect(((from.x-13.32)/3.68)**2+((from.z-studioZ+51.87)/5.46)**2).toBeLessThan(.88);
        }
        // The entire centre line fits through the actual triangles.
        const ray=new Raycaster(from,to.clone().sub(from).normalize(),0,from.distanceTo(to));
        if(i%3===0||Math.abs(from.y-seaY)<.3||Math.abs(from.z-studioZ+6)<3)
          expect(ray.intersectObject(flight).map(h=>h.object.name)).toEqual([]);
      }
      sample(projects[0]);flight.update(camera,0,-1,0);
      expect(flight.split.visible).toBe(false);
      sample(stops.lab);flight.update(camera,0,-1,0);
      expect(flight.basin.visible||flight.shore.visible).toBe(false);
      expect(flight.vault.visible).toBe(true);
    }
  },20000);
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

it("keeps one clear path without animation under Reduce Motion",()=>{
  const s={intro:.13,projects:[.2,.344,.488,.632],exit:.787,lab:.92};
  const path=installationFrames([],s,18,390/844,844,true,true);
  expect(new Set(path.map(k=>String(k.position))).size).toBe(3);
  const camera=new PerspectiveCamera(36,390/844,.1,240);
  const rig=new CameraRig(camera,path,true),mount=sculptureMount(18);
  rig.update({...INITIAL_SCROLL_SNAPSHOT,progress:0,viewportWidth:390,viewportHeight:844,reducedMotion:true},{x:0,y:0},0);
  camera.updateMatrixWorld();
  for(const dy of [-9,9]){
    const point=new Vector3(mount.x,mount.y+dy,studioZ).project(camera);
    expect(point.y).toBeGreaterThan(-.55);
    expect(point.y).toBeLessThan(.8);
  }
  expect(path.every((f,i)=>!i||f.progress>path[i-1].progress)).toBe(true);
});
