import {MathUtils, type DataTexture, type Vector3, type Vector4} from "three";
import {seaY} from "./SpatialPortrait";

// Direction, wavelength (m), amplitude (m), steepness, phase and envelope.
// Use one spectrum for GPU displacement, spray placement and the lens.
const spectrum=[
  [.6,.8,15.5,.30,1.24,1.6,"sea"],
  [-.3846,.9231,8.2,.23,1.21,.1,"influence"],
  [-.9165,.4,5.4,.136,1.08,2.3,"influence"],
  [.141,.99,3.14,.088,1.04,1.13,"near"],
  [.8,-.6,1.76,.046,.94,4.2,"near"],
  [.447,.894,.93,.021,.79,1,"near"],
] as const;

export const spectrumGLSL=spectrum.map(([dx,dz,len,amp,q,phase,env])=>
  `swell(x,vec2(${dx},${dz}),${len},${amp}*${env},${q},${phase.toFixed(2)},p,tx,tz);`
).join("\n");

// Resolve the fixed dispersion terms only once, outside the raycast loop.
const waves=spectrum.map(([dx,dz,len,amp,q,phase,env])=>{
  const k=Math.PI*2/len;
  return {dx,dz,k,frequency:Math.sqrt(9.81*k),amp,q,phase,env};
});

// Invert the horizontal component of the trochoids at a sampled point.
// This estimates the primary surface; don't make a new input chase its own wake.
export function surfaceAt(x:number,z:number,eye:Vector3,t:number,travel:Vector4,relief:DataTexture){
  const data=relief.image.data as Uint8Array;
  let u=x,v=z,height=seaY;
  for(let i=0;i<3;i++){
    const depth=eye.z-v,near=1-MathUtils.smoothstep(depth,20,75);
    const row=Math.floor((v*.019+t*.004)*256)&255,col=Math.floor((u*.019+t*.004)*256)&255;
    const influence=.63+.52*data[(row*256+col)*4]/255;
    let a=0,b=0;
    height=seaY;
    for(const {dx,dz,k,frequency,amp,q,phase,env} of waves){
      const angle=k*(u*dx+v*dz)-frequency*t+phase;
      const size=amp*(env==="influence"?influence:env==="near"?near:1);
      if(i<2){
        const offset=q*size*Math.cos(angle);
        a+=dx*offset;b+=dz*offset;
      }else height+=size*Math.sin(angle);
    }
    if(i===2){
      const front=depth+.34*(u-eye.x)-(19-18*travel.z);
      height+=.65*travel.w/(1+(front*1.56)**2);
    }
    u=x-a;v=z-b;
  }
  return height;
}
