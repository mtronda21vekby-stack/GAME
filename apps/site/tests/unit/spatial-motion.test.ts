import { describe, expect, it } from "vitest";
import { PerspectiveCamera, Vector3 } from "three";
import { DampedScalar, ScrollJourney, SurfaceMotion } from "../../src/components/spatial/spatialMotion";
import { applySculptureParallax, spatialAxisJourney,spatialAxisTurn } from "../../src/components/spatial/SpatialAxis";
import { CameraRig } from "../../src/experience/camera/CameraRig";
import { INITIAL_SCROLL_SNAPSHOT } from "../../src/experience/types";

describe("Home sculpture camera",()=>{
  const width=1440,height=900;
  const stops={about:.13,intro:.22,projects:[.32,.46,.6,.74],exit:.82,lab:.93};
  const slot={x:width*.67,y:height*.52,width:720,height:702};
  const {frames,axisHeight}=spatialAxisJourney({compact:false,width,height,slot,stops});
  const camera=new PerspectiveCamera(38,width/height,.1,100);
  const rig=new CameraRig(camera,frames,true);
  const pose=(progress:number,x=0,y=0)=>{
    rig.update({...INITIAL_SCROLL_SNAPSHOT,progress,viewportWidth:width,viewportHeight:height},{x:0,y:0},0);
    applySculptureParallax(camera,{x,y},progress,stops);
    camera.updateMatrixWorld();
    return camera.matrixWorldInverse.toArray();
  };

  it("keeps the skull in its layout slot at both ends of the opening lens change",()=>{
    for(const frame of frames.slice(0,2)){
      pose(frame.progress);
      const head=new Vector3(0,axisHeight*.35,0).project(camera);
      expect((1+head.x)*width/2).toBeCloseTo(slot.x,6);
      expect((1-head.y)*height/2).toBeCloseTo(slot.y,6);
    }
  });

  it("moves the eye and separates near and far geometry across a stationary focal point",()=>{
    pose(0);
    const origin=camera.position.clone();
    const screenX=(z:number)=>new Vector3(origin.x,origin.y,z).project(camera).x*width/2;
    pose(0,.425,-.325);
    expect(camera.position.x-origin.x).toBeGreaterThan(2);
    expect(camera.position.y-origin.y).toBeGreaterThan(1);
    expect(camera.position.z).toBe(origin.z);
    expect(screenX(0)).toBeCloseTo(0,6);
    expect(screenX(3)).toBeLessThan(-16);
    expect(screenX(-6)).toBeGreaterThan(25);
    pose(0,-.425,.325);
    expect(screenX(3)).toBeGreaterThan(16);
    expect(screenX(-6)).toBeLessThan(-25);
  });

  it("retraces the same offset on reverse without leaking into collection or LAB",()=>{
    const journey=[0,.03,.11,.17,.215,stops.intro,...stops.projects,stops.exit,stops.lab,1];
    const forward=journey.map(progress=>pose(progress,.4,-.3));
    for(let i=journey.length-1;i>=0;i--){
      const progress=journey[i];
      expect(pose(progress,.4,-.3)).toEqual(forward[i]);
      if(progress>=stops.intro)expect(pose(progress)).toEqual(forward[i]);
    }
    expect(pose(0)).not.toEqual(forward[0]);
    const before=pose(stops.intro-1e-5,.4,-.3);
    pose(stops.intro-1e-5).forEach((value,i)=>expect(value).toBeCloseTo(before[i],5));
  });
});

describe("Interruptible spatial motion", () => {
  it.each([false,true])("keeps the scroll-owned turn monotone and bounded (compact=%s)",compact=>{
    let previous=-.12;
    for(let i=0;i<=1000;i++){
      const turn=spatialAxisTurn(i/1000,compact);
      expect(turn).toBeGreaterThanOrEqual(previous-1e-12);
      expect(turn).toBeGreaterThanOrEqual(-.12);
      expect(turn).toBeLessThanOrEqual(compact?.201:.321);
      previous=turn;
    }
    expect(spatialAxisTurn(.18,compact)-spatialAxisTurn(0,compact)).toBeGreaterThan(.25);
    const positions=[0,.02,.07,.12,.17,.26,.56,.8,1];
    const forward=positions.map(p=>spatialAxisTurn(p,compact));
    expect([...positions].reverse().map(p=>spatialAxisTurn(p,compact))).toEqual([...forward].reverse());
    expect(positions.map(p=>spatialAxisTurn(p,compact,true))).toEqual(positions.map(()=>-.12));
  });

  it("integrates forward/reverse gestures equally at 30, 60 and 120Hz without overshoot",()=>{
    const runs=[30,60,120].map(fps=>{
      const motion=new ScrollJourney(),ends:number[]=[];
      for(const target of [.8,.15,.9,0]){
        for(let frame=0;frame<fps;frame++){
          const before=motion.value,after=motion.update(target,1000/fps);
          expect(after).toBeGreaterThanOrEqual(Math.min(before,target)-1e-12);
          expect(after).toBeLessThanOrEqual(Math.max(before,target)+1e-12);
        }
        ends.push(motion.value);
      }
      return ends;
    });
    runs.forEach(run=>run.forEach((value,index)=>expect(value).toBeCloseTo(runs[0][index],12)));
  });

  it("holds the journey through modal/pause time, then resumes without a pose jump",()=>{
    const motion=new ScrollJourney();motion.snap(.45);
    expect(motion.update(0,5000,{detailOpen:true})).toBe(.45);
    expect(motion.update(.9,5000,{paused:true})).toBe(.45);
    expect(motion.update(.8,0)).toBe(.45);
    expect(motion.update(.8,16.67)).toBeGreaterThan(.45);
    expect(motion.value).toBeLessThan(.5);
    expect(motion.update(.2,16.67,{reduced:true})).toBe(.2);
  });

  it("starts and finishes a surface at rest, including every transform channel", () => {
    const motion = new SurfaceMotion([30,80,.5,.5,.25]);
    const end = [0,0,1,1,1];
    motion.moveTo(end,1280,100);
    motion.sample(100);
    expect(motion.value).toEqual([30,80,.5,.5,.25]);
    expect(motion.velocity).toEqual([0,0,0,0,0]);
    motion.sample(740);
    expect(motion.value[2]).toBeCloseTo(.75);
    motion.sample(1380);
    expect(motion.value).toEqual(end);
    expect(motion.velocity).toEqual([0,0,0,0,0]);
    expect(motion.active).toBe(false);
  });

  it("retains position and velocity when open/close is reversed mid-flight", () => {
    const motion = new SurfaceMotion([0]);
    motion.moveTo([1],1280,0);
    motion.sample(500);
    const position = motion.value[0], velocity = motion.velocity[0];
    expect(velocity).toBeGreaterThan(0);
    motion.moveTo([0],1040,500);
    motion.sample(500);
    expect(motion.value[0]).toBe(position);
    expect(motion.velocity[0]).toBeCloseTo(velocity,12);
    motion.sample(500.01);
    expect(motion.velocity[0]).toBeCloseTo(velocity,6);
    motion.sample(1540);
    expect(motion.value[0]).toBe(0);
    expect(motion.velocity[0]).toBe(0);
  });

  it("excludes paused time and keeps a reduced-motion rebase stable", () => {
    const motion = new SurfaceMotion([0]);
    motion.moveTo([1],1280,0);
    motion.sample(400);
    const before = motion.value[0];
    motion.delay(5000);
    motion.sample(5400);
    expect(motion.value[0]).toBeCloseTo(before,12);
    motion.rebase([0]);
    motion.finish();
    motion.sample(10000);
    expect(motion.value).toEqual([0]);
  });

  it("keeps a spring continuous on a new selection and independent of frame subdivision", () => {
    const whole = new DampedScalar(0,1120), split = new DampedScalar(0,1120);
    whole.update(1,100);
    for (let i=0;i<10;i++) split.update(1,10);
    expect(split.value).toBeCloseTo(whole.value,12);
    expect(split.velocity).toBeCloseTo(whole.velocity,12);
    const position = whole.value, velocity = whole.velocity;
    whole.update(-1,0);
    expect(whole.value).toBeCloseTo(position,12);
    expect(whole.velocity).toBeCloseTo(velocity,12);
    whole.update(-1,.01);
    expect(whole.value).toBeCloseTo(position,4);
    for (let i=0;i<180;i++) whole.update(-1,16.67);
    expect(whole.value).toBeCloseTo(-1,4);
  });
});

describe.each([{label:"desktop",compact:false},{label:"mobile",compact:true}])("Continuous $label camera path", ({compact}) => {
  const {frames}=spatialAxisJourney({compact,width:compact?390:1160,height:844,slot:{x:compact?195:850,y:compact?700:422,width:compact?342:450,height:compact?300:500}});
  const camera = new PerspectiveCamera();
  const rig = new CameraRig(camera,frames,true);
  const sample = (progress: number) => {
    rig.update({...INITIAL_SCROLL_SNAPSHOT,progress,viewportWidth:1440,viewportHeight:900,reducedMotion:true},{x:0,y:0},0);
    return [...camera.position.toArray(),camera.fov];
  };

  it("ignores pointer position and elapsed time without pitching or rolling the camera",()=>{
    for(const progress of [0,.07,.18,.32,.48,.74,1]){
      sample(progress);
      const before=[...camera.position.toArray(),...camera.quaternion.toArray()];
      rig.update({...INITIAL_SCROLL_SNAPSHOT,progress,viewportWidth:1440,viewportHeight:900},{x:.5,y:-.5},10000);
      [...camera.position.toArray(),...camera.quaternion.toArray()].forEach((value,i)=>expect(value).toBeCloseTo(before[i],12));
      expect(camera.quaternion.x).toBeCloseTo(0,12);
      expect(camera.quaternion.y).toBeCloseTo(0,12);
      expect(camera.quaternion.z).toBeCloseTo(0,12);
    }
  });

  it("keeps velocity continuous through travel keyframes", () => {
    const epsilon = .000001;
    for (const progress of [.18,.32,.48,.74]) {
      const left = sample(progress-epsilon), at = sample(progress), right = sample(progress+epsilon);
      at.forEach((value,axis) => {
        expect((value-left[axis])/epsilon).toBeCloseTo((right[axis]-value)/epsilon,2);
      });
    }
  });

  it("descends along the same axis and returns to each pose exactly on reverse scroll", () => {
    const first=sample(0),middle=sample(.5),last=sample(1);
    expect(first[1]-last[1]).toBeGreaterThan(10);
    expect(middle[1]).toBeLessThan(first[1]);expect(last[1]).toBeLessThan(middle[1]);
    for(let i=0;i<=100;i++){
      const forward=sample(i/100);sample(1);
      sample(i/100).forEach((value,axis)=>expect(value).toBeCloseTo(forward[axis],10));
    }
  });
});

describe.each([false,true])("Document-aligned sculpture journey (compact=%s)",compact=>{
  it.each([{projects:[.25,.42,.59,.76]},{projects:[.38]}])("keeps a straight reversible descent for full and filtered collections",({projects})=>{
    const width=compact?390:1440,height=844;
    const stops={intro:.14,projects,exit:.83,lab:.94};
    const {axisHeight,frames}=spatialAxisJourney({compact,width,height,slot:{x:width*.73,y:height*.5,width:compact?340:570,height:500},stops});
    const camera=new PerspectiveCamera(38,width/height,.1,100),rig=new CameraRig(camera,frames,true);
    const snapshot={...INITIAL_SCROLL_SNAPSHOT,viewportWidth:width,viewportHeight:height};
    let previous=Infinity;
    for(let i=0;i<=500;i++){
      rig.update({...snapshot,progress:i/500},{x:.4,y:-.2},1000);
      expect(camera.position.y).toBeLessThanOrEqual(previous+1e-8);previous=camera.position.y;
      if(i/500>=stops.intro)expect(camera.position.x).toBeCloseTo(0,9);
      expect(camera.quaternion.x).toBeCloseTo(0,9);expect(camera.quaternion.y).toBeCloseTo(0,9);
    }
    for(const progress of projects){
      rig.update({...snapshot,progress},{x:0,y:0},0);const forward=camera.position.toArray();
      rig.update({...snapshot,progress:1},{x:0,y:0},0);rig.update({...snapshot,progress},{x:0,y:0},0);
      expect(camera.position.toArray()).toEqual(forward);
    }
    rig.update({...snapshot,progress:stops.lab},{x:0,y:0},0);camera.updateMatrixWorld();
    expect(new Vector3(0,-axisHeight*.5,0).project(camera).y).toBeGreaterThan(1);
  });
});
