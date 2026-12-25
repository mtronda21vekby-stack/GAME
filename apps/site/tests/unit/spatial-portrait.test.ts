import {flightPath,flightRoll} from "../../src/components/spatial/FlightPath";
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
  it("drives the travelling crest from the crossing and the measured slots, independent of time",()=>{
    const flight=new SpatialFlight(),camera=new PerspectiveCamera(),u=flight.basin.material.uniforms;
    const sample=(z:number,p:number,time:number,reduced=false,stops=[.3,.5,.62,.9])=>{
      camera.position.set(6.1,3,studioZ+z);
      flight.update(camera,time,-1,0,p,stops,reduced);
      return u.uTravel.value.toArray();
    };
    expect(sample(3,.2,1)[0]).toBeCloseTo(.5);
    expect(sample(-6,.25,0)[1]).toBeCloseTo(.5);
    const first=sample(-22,.3,0),strike=sample(-26,.4,2);
    expect(first.slice(0,4)).toEqual([1,1,0,0]);
    expect(strike[3]).toBeCloseTo(1);
    expect(sample(-40,.9,11)[3]).toBe(0);
    expect(sample(-26,.4,8)).toEqual(strike);
    expect(sample(-22,.3,13)).toEqual(first);
    expect(sample(-22,.9,2,false,[.3])).toEqual(first);
    expect(sample(-26,.4,2,true)).toEqual(sample(3,0,0,true));
  });
  it("reflects the lamp across the actual sea level for each eye position",()=>{
    const camera=new PerspectiveCamera(),flight=new SpatialFlight();
    const u=flight.shore.material.uniforms;
    // At a flat facet the reverse view ray, reflected in the water,
    // must lead back to the same point as the visible lamp.
    const normal=new Vector3(0,1,0),lamp=new Vector3(6.42,15.65,-112);
    const eye=new Vector3();
    for(const [x,y,z] of [[5.9,3.9,-7],[6.4,2.2,-22],[4.1,-1.5,-40],[5.9,3.9,-7]]){
      camera.position.set(x,y,z+studioZ);
      flight.update(camera,0,-1,0);
      eye.set(x,y,z);
      expect(u.uSun.value.distanceTo(lamp.clone().sub(eye).normalize())).toBeLessThan(1e-8);
      const ray=u.uMirror.value.clone();
      const t=(seaY-y)/ray.y;
      expect(t).toBeGreaterThan(0);
      const point=eye.clone().addScaledVector(ray,t);
      expect(ray.reflect(normal).distanceTo(lamp.clone().sub(point).normalize())).toBeLessThan(1e-8);
    }
  });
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
  it.each([[320,568],[390,844],[440,812],[844,390],[1440,900]])("retraces the gate and the dive at %i x %i", (width,height)=>{
    for(const projects of [[.2,.344,.488,.632],[.4]]){
      const inspectionEnd=projects[0]*1.44/2.44;
      const stops={intro:projects[0]*.86,inspectionEnd,projects,exit:.787,lab:.92};
      const compact=width<=760||height<=520;
      const {frames,axisHeight}=spatialAxisJourney({width,height,compact,stops,
        slot:{x:width/2,y:height/2,width,height}});
      const path=installationFrames(frames,stops,axisHeight,width/height,height,compact,false);
      expect(path.every((f,i)=>!i||f.progress>path[i-1].progress)).toBe(true);
      const camera=new PerspectiveCamera(36,width/height,.1,240),track=flightPath(camera,path,compact?(height<=520?.9:1.8):0);
      const flight=new SpatialFlight();flight.updateMatrixWorld(true);
      const sample=(progress:number)=>{
        track(progress);camera.rotateZ(flightRoll(progress,projects.at(-1)!,stops.exit,stops.lab));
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
      sample(through(.22));
      flight.update(camera,0,-1,0,0,[],false,compact);
      expect(flight.split.visible&&flight.basin.visible).toBe(true);
      const aperture=sample(through(.37));
      expect(aperture.z).toBeLessThan(studioZ-4.6);
      expect(aperture.z).toBeGreaterThan(studioZ-8);
      expect(aperture.x).toBeCloseTo(gateX);
      expect(sample(through(.56)).z).toBeLessThan(studioZ-11);
      expect(sample(stops.lab).y).toBeLessThan(seaY-4);
      let dives=0;
      for(let i=300;i>=1;i--){
        expect(sample(i/300).equals(points[i])).toBe(true);
        const from=points[i-1],to=points[i];
        if(from.z<=studioZ-3&&from.z>=studioZ-9){
          expect(Math.abs(from.x-gateX-.19*(from.y-3.9))).toBeLessThan(.8);
        }
        if(from.y>=seaY&&to.y<seaY){
          dives++;
          expect(i/300).toBeGreaterThan(projects[projects.length-1]);
          expect(i/300).toBeLessThan(stops.lab);
        }
        // The camera passes through water once, but never through solid walls.
        const ray=new Raycaster(from,to.clone().sub(from).normalize(),0,from.distanceTo(to));
        if(i%3===0||Math.abs(from.y-seaY)<.3||Math.abs(from.z-studioZ+6)<3)
          expect(ray.intersectObjects([flight.split,flight.shore,flight.vault]).map(h=>h.object.name)).toEqual([]);
      }
      expect(dives).toBe(1);
      sample(projects[0]);flight.update(camera,0,-1,0,0,[],false,compact);
      expect(flight.basin.visible).toBe(true);
      const triangles=flight.basin.geometry.index!.count/3;
      expect(triangles).toBeLessThan(compact?16000:44000);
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

it.each([[390,844],[440,812]])("keeps angular and lens changes continuous at the neck, gate and LAB on %i × %i", (width,height)=>{
  const end=height*1.44,first=end+height,span=height*6.98;
  const projects=[first,first+.72*height,first+1.44*height,first+2.16*height].map(y=>y/span);
  const stops={intro:(first-height*.35)/span,inspectionEnd:end/span,projects,exit:5.42*height/span,lab:6.08*height/span};
  const frames=installationFrames([],stops,18.328,width/height,height,true,false);
  const cam=new PerspectiveCamera(36,width/height,.1,240);
  const track=flightPath(cam,frames,1.8);
  const sample=(pixel:number)=>{
    track(pixel/span);
    cam.rotateZ(flightRoll(pixel/span,projects[3],stops.exit,stops.lab));
    return [...cam.position.toArray(),...cam.quaternion.toArray(),cam.fov];
  };
  const diff=(a:number[],b:number[])=>a.map((x,i)=>x-b[i]);
  for(const knot of frames.slice(1,-2)){
    const y=knot.progress*span;
    const a=sample(y-.1),b=sample(y),c=sample(y+.1);
    const left=diff(diff(b,a),diff(a,sample(y-.2)));
    const right=diff(diff(sample(y+.2),c),diff(c,b));
    expect(Math.max(...diff(left,right).map(Math.abs))).toBeLessThan(1e-6);
  }
  let maxTurn=0,maxZoom=0,maxMove=0;
  for(let i=Math.round(end)-30;i<stops.lab*span;i++){
    const step=diff(sample(i+1),sample(i));
    maxTurn=Math.max(maxTurn,Math.hypot(...step.slice(3,7))*360/Math.PI);
    maxZoom=Math.max(maxZoom,Math.abs(step[7]));
    maxMove=Math.max(maxMove,Math.hypot(...step.slice(0,3)));
  }
  expect(maxTurn).toBeLessThan(.082);
  expect(maxZoom).toBeLessThan(.07);
  expect(maxMove).toBeLessThan(.071);
  expect(sample(span)).toEqual(sample(stops.lab*span));
});
