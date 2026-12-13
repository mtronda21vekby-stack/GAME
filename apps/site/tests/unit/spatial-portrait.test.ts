import {describe,expect,it} from "vitest";
import {PerspectiveCamera,Vector3} from "three";
import {CameraRig} from "../../src/experience/camera/CameraRig";
import {INITIAL_SCROLL_SNAPSHOT} from "../../src/experience/types";
import {spatialAxisJourney} from "../../src/components/spatial/SpatialAxis";
import {createPortraitVault,portraitFrames} from "../../src/components/spatial/SpatialPortrait";

describe("Handset portrait and vaults",()=>{
  it.each([[320,568],[390,844],[430,932]])("retraces the near and far planes at %i x %i", (width,height)=>{
    const stops={about:.15,intro:.25,projects:[.29,.39,.49,.59],exit:.72,lab:.87};
    const {frames,axisHeight}=spatialAxisJourney({width,height,compact:true,stops,
      slot:{x:width/2,y:height/2,width,height}});
    const path=portraitFrames(frames,stops,axisHeight,width/height,height);
    expect(path.filter(f=>f.progress>=stops.intro)).toEqual(frames.filter(f=>f.progress>=stops.intro));
    expect(path.every((f,i)=>!i||f.progress>path[i-1].progress)).toBe(true);
    const camera=new PerspectiveCamera(36,width/height,.1,100),rig=new CameraRig(camera,path,true);
    const sample=(t:number)=>{
      rig.update({...INITIAL_SCROLL_SNAPSHOT,progress:t*stops.intro,viewportWidth:width,viewportHeight:height},{x:0,y:0},0);
      camera.updateMatrixWorld();
      const near=new Vector3(-2.74,2.99,5.15).project(camera);
      const spine=new Vector3(0,2.2,0).project(camera);
      return [...camera.position.toArray(),camera.fov,...near.toArray(),...spine.toArray()];
    };
    const poses=Array.from({length:101},(_,i)=>sample(i/100));
    expect(poses[0][0]).toBeGreaterThan(7);
    expect(poses[55][0]).toBeLessThan(-4);
    expect(poses[0][2]-poses[55][2]).toBeGreaterThan(4);
    expect(poses[0][1]-poses[100][1]).toBeGreaterThan(4);
    // Measured separation between the top of the near arch and a vertebra.
    const gap=(i:number)=>poses[i][5]-poses[i][8];
    expect(Math.abs(gap(40)-gap(65))).toBeGreaterThan(.2);
    for(let i=100;i>=0;i--){
      expect(poses[i].every(Number.isFinite)).toBe(true);
      expect(sample(i/100)).toEqual(poses[i]);
    }
  });
  it("packs the static fluted profiles into a single draw",()=>{
    const arch=createPortraitVault();
    expect(arch.material.forceSinglePass).toBe(true);
    expect(arch.geometry.index!.count/3).toBeLessThan(1000);
    expect(arch.geometry.groups).toHaveLength(0);
    arch.geometry.dispose();arch.material.dispose();
  });
});
