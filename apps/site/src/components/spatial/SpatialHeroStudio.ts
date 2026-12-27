import { DataTexture, EquirectangularReflectionMapping, FloatType, LinearSRGBColorSpace, RGBAFormat, type WebGLRenderer } from "three";
import { PMREMGenerator } from "three/src/extras/PMREMGenerator.js";

/** A dark photographic studio, captured once. No visible cards or extra props. */
export function createHeroStudio(renderer:WebGLRenderer,compact:boolean) {
  const width=compact?256:512,height=width/2,pixels=new Float32Array(width*height*4);
  // Each softbox is separable. Keep both curves in double precision and
  // round only once, when the final radiance is written into the HDR map.
  const light=(u:number,v:number,sx:number,sy:number)=>{
    const horizontal=new Float64Array(width),vertical=new Float64Array(height);
    for(let x=0;x<width;x++){
      const gap=Math.abs((x+.5)/width-u),dx=Math.min(gap,1-gap)/sx;
      horizontal[x]=Math.exp(-2*dx*dx);
    }
    for(let y=0;y<height;y++){
      const dy=((y+.5)/height-v)/sy;
      vertical[y]=Math.exp(-2*dy*dy);
    }
    return {horizontal,vertical};
  };
  const a=light(.858,.64,compact?.067:.05,.23),b=light(.55,.57,.026,.29);
  const c=light(.971,.56,.023,.29),d=light(.76,.86,.22,.09);
  const e=light(.73,.55,.18,.26),f=light(.18,.51,.047,.22);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4;
    const key=a.horizontal[x]*a.vertical[y]*(compact?7.8:6.9);
    const cyan=b.horizontal[x]*b.vertical[y]*5.8;
    const violet=c.horizontal[x]*c.vertical[y]*3.75;
    const ceiling=d.horizontal[x]*d.vertical[y]*.8;
    const bounce=e.horizontal[x]*e.vertical[y]*(compact?.62:.52);
    const counter=f.horizontal[x]*f.vertical[y]*2.16;
    pixels[i]=.018+key+cyan*.5+violet*.88+ceiling*.82+bounce*.72+counter;
    pixels[i+1]=.024+key*.96+cyan*.64+violet*.53+ceiling*.91+bounce*.78+counter*.58;
    pixels[i+2]=.033+key*.91+cyan+violet+ceiling+bounce+counter*.39;
    pixels[i+3]=1;
  }
  const texture=new DataTexture(pixels,width,height,RGBAFormat,FloatType);
  texture.mapping=EquirectangularReflectionMapping;texture.colorSpace=LinearSRGBColorSpace;texture.needsUpdate=true;
  const pmrem=new PMREMGenerator(renderer);
  try{return pmrem.fromEquirectangular(texture);}
  finally{texture.dispose();pmrem.dispose();}
}
