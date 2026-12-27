import {describe,expect,it} from "vitest";
import {ScrollJourney} from "../../src/components/spatial/spatialMotion";
import {exhibitionPose} from "../../src/components/spatial/SpatialGalleryStage";

describe("native scroll synchronisation",()=>{
  it("tracks a slow pan at the same distance across display cadences",()=>{
    const positions=[30,60,120].map(hz=>{
      const journey=new ScrollJourney();
      for(let step=1;step<=hz;step++) journey.follow(step/hz*.04,1000/hz,5000);
      return journey.value*5000;
    });
    expect(Math.max(...positions)-Math.min(...positions)).toBeLessThan(.01);
    expect(positions[0]).toBeCloseTo(194.4,2);
  });
  it.each([30,60,120])("bounds drift, brakes immediately and settles after a reversal at %i Hz",hz=>{
    const path=new ScrollJourney(),span=5891,dt=1000/hz;
    let y=0;
    const step=(px:number)=>{
      y+=px;
      const value=path.follow(y/span,dt,span)*span;
      expect(Math.abs(y-value)).toBeLessThanOrEqual(18.00001);
      return value;
    };
    for(let n=0;n<hz/2;n++)step(750/hz);
    const first=step(200);
    expect(step(-3)).toBeLessThanOrEqual(first);
    const second=step(-240);
    expect(second).toBeLessThan(first);
    expect(step(4)).toBeGreaterThanOrEqual(second);
    for(let n=0;n<hz*.16;n++)step(0);
    expect(Math.abs(y-path.value*span)).toBeLessThan(.05);
    expect(path.follow(.72,390,span)).toBeCloseTo(.72,5);
    path.snap(.1);
    expect(path.follow(.2,0,span)).toBe(.1);
  });
  it("keeps both speeds continuous at the near plane and either neighbour",()=>{
    for(const aspect of [390/844,440/812,1024/640])
      for(const first of [false,true])for(const last of [false,true]){
        const at=(d:number)=>Object.values(exhibitionPose(d,first,last,aspect));
        for(const d of [-1,-.74,-.46,0,.46,.74,1]){
          const h=.000001,a=at(d-h),b=at(d),c=at(d+h);
          for(const [i,value] of b.entries())
            expect(Math.abs((a[i]-value)-(value-c[i]))/h).toBeLessThan(.0001);
        }
      }
  });
});
