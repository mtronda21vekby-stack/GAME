import { describe,it,expect } from "vitest";
import { labGesture,labSurface } from "../../src/components/spatial/labSurface";
import { SpatialCloth } from "../../src/components/spatial/SpatialCloth";

describe("LAB belongs to the native surface only",()=>{
  for(const [width,height] of [[320,568],[440,812],[768,1024],[1440,900]]){
    it("leaves the stage with the button at "+width,()=>{
      const body=Math.min(width-48,480);
      const sheet=(y:number)=>({left:24,top:y,width:body,height:body});
      for(const hostTop of [0,-20,-120,-height]){
        const host={left:0,top:hostTop,width,height};
        expect(labSurface(sheet(-body),host,height)).toBeUndefined();
        expect(labSurface(sheet(height),host,height)).toBeUndefined();
        expect(labSurface(sheet(36),host,height)).toEqual({x:24+body*.5,y:36+body*.5-hostTop,width:body,height:body});
      }
    });
  }
  it("allows vertical scrolling and starts only a deliberate horizontal pull",()=>{
    expect(labGesture(6,5)).toBe("pending");
    expect(labGesture(-15,22)).toBe("scroll");
    expect(labGesture(-21,-6)).toBe("drag");
  });
  it("settles and clears the contact field on pause or departure",()=>{
    const cloth=new SpatialCloth(true);
    cloth.touch(.33,.75,.05);cloth.grab(.33,.75,.16,0);cloth.update(.12);
    expect(cloth.drag.value.z).toBeGreaterThan(.05);
    cloth.release();
    for(let i=1;i<=30;i++)cloth.update(.12+i*.05);
    expect(cloth.drag.value.z).toBeCloseTo(0,4);
    cloth.setHover(.2,.3,1);cloth.update(1.7);cloth.resetInteraction();
    expect(cloth.hover.value.z).toBe(0);
    expect(cloth.hits.value.every(h=>h.w===0)).toBe(true);
    cloth.dispose();
  });
});
