import * as THREE from "three";
import { flightFinish } from "./FlightMaterial";
import { studioZ, seaY, gateX, gateSlope } from "./SpatialPortrait";

import {TidalOcean} from "./TidalOcean";
import {seaRelief} from "./WaveField";

const lamp=new THREE.Vector3(6.42,15.65,-112);
const mirror=lamp.clone();
mirror.y=2*seaY-lamp.y;

type V=[number,number,number];
type Paint=[number,number,number,number];
const steel=(gray:number,cold=0,gold=0):Paint=>[gray,cold,gold,0];
const copper=(rough:number,glow=0,rim=0):Paint=>[rough,glow,rim,4];

// Batch each volume once. No loaded textures, instanced draw loops, second
// camera, screen-space wipes or reflection passes.
class Hull {
  private xyz:number[]=[];
  private finish:number[]=[];
  tri(a:V,b:V,c:V,colour:Paint){
    this.xyz.push(...a,...b,...c);this.finish.push(...colour,...colour,...colour);
  }
  quad(a:V,b:V,c:V,d:V,colour:Paint){
    this.tri(a,b,c,colour);this.tri(c,d,a,colour);
  }
  mesh(name:string,material:THREE.ShaderMaterial,order:number){
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(this.xyz,3));
    g.setAttribute("finish",new THREE.Float32BufferAttribute(this.finish,4));
    const m=new THREE.Mesh(g,material);m.name=name;m.renderOrder=order;
    return m;
  }
}

function foundry(){
  const shell=new Hull();
  // The aperture goes all the way through. The lens passes between these
  // two sloped reveals, both of which stay still as the eye changes sides.
  for(const side of [-1,1]){
    const at=(r:number,z:number,y:number):V=>[gateX+side*r+gateSlope*(y-3.9),y,z];
    const panel=(a:number,z:number,b:number,w:number,m:Paint)=>{
      shell.quad(at(a,z,-32),at(b,w,-32),at(b,w,72),at(a,z,72),m);
    };
    panel(1.55,-4,1.46,-4.025,steel(.54,1));
    panel(1.46,-4.025,1.04,-4.44,steel(.5,.35));
    panel(1.04,-4.44,.98,-4.64,steel(.7,1.2));
    panel(.98,-4.64,.98,-5.39,steel(.05));
    panel(.98,-5.39,.98,-5.44,steel(.15,0,1.72));
    panel(.98,-5.44,1.17,-6.46,steel(.78,.1));
    panel(1.17,-6.46,1.17,-6.51,steel(.9,.9));
    panel(1.17,-6.51,1.25,-7.32,steel(.2));
    panel(1.25,-7.32,1.56,-8.01,steel(.93,1.3));
    let r=1.55;
    for(let i=0;i<12;i++){
      const span=i===1||i===4?2.9:1.2;
      const z=-4+Math.min(i,6)*.74;
      panel(r,z,r+span-.085,z+.004,steel(.19+.17*Math.sin(i*4)));
      panel(r+span-.085,z+.004,r+span,z+.08,steel(.43,.24));
      panel(r+span,z+.08,r+span,-4+Math.min(i+1,6)*.74,steel(.02,.01,i===0||i===5?.65:.07));
      r+=span;
    }
    panel(r,.44,90,.44,steel(.1));
  }
  return shell;
}
function horizon(){
  const sky=new Hull();
  sky.quad([-235,-138,-118],[235,-138,-118],[235,138,-118],[-235,138,-118],[0,0,0,1]);
  return sky;
}

function chamber(){
  const room=new Hull();
  const at=(a:number,r:number,y:number):V=>[14+Math.sin(a)*r,y,-57-Math.cos(a)*r*1.68];
  for(let i=0;i<34;i++){
    if(i>=12&&i<=22)continue; // rear sectors behind the final camera path
    const phi=(i-.5)*2*Math.PI/34,step=Math.PI*2/34;
    const point=(f:number,r:number,y:number)=>at(phi+step*f,r,y);
    const panel=(a:number,r:number,b:number,s:number,m:Paint,lo=-11.64,hi=seaY-1.1)=>{
      room.quad(point(a,r,lo),point(b,s,lo),point(b,s,hi),point(a,r,hi),m);
    };
    panel(0,7,.05,7.45,copper(.72,.12));
    panel(.05,7.45,.17,7.5,copper(.04,.46));
    panel(.17,7.5,.19,7.25,copper(.4,.17,.43));
    panel(.19,7.25,.43,6.9,copper(.85));
    panel(.43,6.9,.98,7,copper(.15));
    panel(.98,7,1,7,copper(.48,.38));
    for(const y of [-11.53,-4.88,-4.76])panel(0,6.8,1,6.8,copper(.5,1,.47),y,y+.044);
    room.tri([14,-11.64,-57],point(0,7.6,-11.64),point(1,7.6,-11.64),[0,0,0,5]);
  }
  return room;
}

export class SpatialFlight extends THREE.Group {
  private readonly relief=seaRelief();
  private readonly finish=flightFinish(this.relief);
  readonly split=foundry().mesh("Black steel / cut",this.finish,-9);
  readonly ocean=new TidalOcean(this.finish.uniforms);
  readonly basin=this.ocean.surface;
  readonly shore=horizon().mesh("Horizon / waterline",this.finish,-7);
  readonly vault=chamber().mesh("Copper / chamber",this.finish,-9);
  constructor(){
    super();this.position.z=studioZ;
    // Shade the sky and sea only where the opaque sculpture left depth open.
    this.renderOrder=1;
    this.add(this.split,this.basin,this.shore,this.vault,this.ocean.spray);
  }
  dispose(){
    this.ocean.dispose();
    this.relief.dispose();
  }
  setDaylight(amount:number){
    this.finish.uniforms.uDay.value=amount;
  }
  mount(x:number,y:number){
    this.finish.uniforms.uMount.value.set(x,y);
  }
  update(camera:THREE.PerspectiveCamera,time:number,wave:number,detail:number,progress=0,projects:readonly number[]=[],reduced=false,compact=false){
    const u=this.finish.uniforms;
    const eye=u.uEye.value as THREE.Vector3;
    eye.copy(camera.position);eye.z-=studioZ;
    u.uSun.value.copy(lamp).sub(eye).normalize();
    u.uMirror.value.copy(mirror).sub(eye).normalize();
    // The gate follows the physical crossing. One reversible stroke
    // per measured interval carries a crest to the eye.
    const cut=reduced?0:THREE.MathUtils.smoothstep(10-eye.z,0,14);
    const open=reduced?1:THREE.MathUtils.smoothstep(2-eye.z,0,16);
    let slot=0;
    if(!reduced)for(let i=1;i<projects.length;i++){
      slot+=THREE.MathUtils.smoothstep(progress,projects[i-1],projects[i]);
    }
    const sweep=slot%1;
    u.uTravel.value.set(cut,open,sweep,16*sweep*sweep*(1-sweep)*(1-sweep));
    u.uClock.value=time;u.uWave.value=wave;u.uDetail.value=detail;
    this.split.visible=eye.z>-9;
    this.ocean.update(eye,time,reduced,compact,camera);
    this.vault.visible=eye.y<seaY+1.2;
    this.shore.visible=eye.y>-8;
  }
}
