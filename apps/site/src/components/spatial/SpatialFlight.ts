import * as THREE from "three";
import { flightFinish } from "./FlightMaterial";
import { studioZ, seaY, gateX, gateSlope } from "./SpatialPortrait";

type V=[number,number,number];
type Paint=[number,number,number,number];
const stone=(light:number):Paint=>[.04+.51*light,.09+.61*light,.143+.615*light,3];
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
function climate(){
  const sky=new Hull();
  sky.quad([-165,-17,-120],[165,-17,-120],[165,118,-120],[-165,118,-120],[0,0,0,1]);
  // A true open water well. Only the annulus contains triangles. The
  // near lip, the throat and the far lip pass the eye at different times.
  const point=(i:number,r:number,y:number):V=>{
    const a=2*Math.PI*i/52;
    return [13.32+3.68*r*Math.sin(a),y,-51.87+5.46*r*Math.cos(a)];
  };
  for(let i=0;i<52;i++){
    const band=(a:number,y:number,b:number,h:number,m:Paint)=>
      sky.quad(point(i,a,y),point(i+1,a,y),point(i+1,b,h),point(i,b,h),m);
    band(1.075,seaY,36,seaY,[0,0,0,2]);
    band(1.075,seaY,1.05,-2.982,copper(.3,.41,.7));
    band(1.05,-2.982,1.008,-2.982,copper(.91,.05));
    band(1.008,-2.982,1,-3.03,copper(.34,.66,.20));
    band(1,-3.03,.98,-3.25,copper(.33,.08));
    band(.98,-3.25,.98,-3.28,copper(.22,1,.43));
    band(.98,-3.28,1,-3.55,copper(.87));
  }
  return sky;
}
function coast(){
  let seed=1733;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const islands=new Hull();
  for(let row=0;row<3;row++){
    const step=3.55+row*.93;
    let last:V=[-21*step,seaY,-62];
    for(let i=0;i<=40;i++){
      const x=(i-20)*step;
      const z=-67-row*17-4*rnd();
      const h=(1.2+row*2.17+Math.abs(7*Math.sin(x*.077+row))*.62+rnd()*4)*
        (.36+.64*Math.min(1,Math.abs(x-11)*.045));
      const peak:V=[x,seaY+h,z];
      const a:V=[x-step,-3.01,z+2];
      const b:V=[x,-3.01,z+1];
      const toe:V=[x-step*(.45+.22*rnd()),-3.01,z+4];
      islands.tri(last,peak,toe,stone(.38+.43*rnd()));
      islands.tri(a,last,toe,stone(.19+.23*rnd()));
      islands.tri(toe,peak,b,stone(.08+.22*rnd()));
      last=peak;
    }
  }
  const spire=(x:number,z:number,h:number,w:number,lean:number)=>{
    const ring=(i:number,t:number,r:number):V=>{
      const a=i*Math.PI*.25;
      return [x+Math.sin(a)*w*r+t*lean,seaY+t*h,z+Math.cos(a)*w*r];
    };
    const point:V=[x+lean,seaY+h,z];
    for(let i=0;i<8;i++){
      const k=(.5+.5*Math.sin(i*Math.PI*.25-.62))**3;
      const left=ring(i,.65+.18*Math.sin(i*Math.PI*.25),.58);
      const right=ring(i+1,.65+.18*Math.sin((i+1)*Math.PI*.25),.58);
      islands.quad(ring(i,-.001,1),ring(i+1,-.001,1),right,left,stone(k*.72+.065*rnd()));
      islands.tri(left,right,point,stone(k*.68+.22*rnd()));
    }
  };
  // A fractured black massif at each side, then a cluster of floating
  // octahedra across the water. They are landmarks fixed in the world.
  for(const [x,z,h,w,lean] of [[1,-21,12,2.6,-2],[-4,-33,16,2.3,1.8],[14,-30,13,3,-2.9],[10.7,-29,8,1.1,-1],[17,-39,9,2.4,-2],[-6,-42,16,2.5,3],[6,-56,8,2.4,-1.8],[21,-60,17,3.5,-5],[-10,-53,11,3,2]]){
    spire(x,z,h,w,lean);
    for(let i=0;i<2;i++)spire(x+w*(rnd()-.5)*3,z+3*rnd(),h*(.12+rnd()*.42),w*(.14+.28*rnd()),lean*.47);
  }
  for(const [x,y,z,w,h] of [[8.7,4.5,-41,1.52,5.9],[6.53,3.4,-40,.56,3],[10.4,5.32,-42,.64,3.9],[-1.2,5.87,-52,1.9,6.32],[15.14,2.5,-61,1.52,4.32]]){
    const a:V=[x-w,y,z],b:V=[x+w,y,z],c:V=[x-.41*w,y-.67*w,z+1.2*w];
    const top:V=[x+.42*w,y+h,z],tip:V=[x-.31*w,y-h*.94,z];
    islands.tri(a,top,c,stone(.11));islands.tri(c,top,b,stone(.62));
    islands.tri(a,tip,c,stone(.05));islands.tri(b,c,tip,stone(.26));
    islands.tri(a,c,[x-w,y+.043,z],[.97,.97,.94,3]);
  }
  return islands;
}
function chamber(){
  const room=new Hull();
  const at=(a:number,r:number,y:number):V=>[14+Math.sin(a)*r,y,-57-Math.cos(a)*r*1.68];
  for(let i=0;i<34;i++){
    if(i>=15&&i<=19)continue; // rear sectors behind the well and the entire final camera path
    const phi=(i-.5)*2*Math.PI/34,step=Math.PI*2/34;
    const point=(f:number,r:number,y:number)=>at(phi+step*f,r,y);
    const panel=(a:number,r:number,b:number,s:number,m:Paint,lo=-11.64,hi=seaY)=>{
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
  private readonly finish=flightFinish();
  readonly split=foundry().mesh("Black steel / cut",this.finish,-9);
  readonly basin=coast().mesh("Glacier / shards",this.finish,-8);
  readonly shore=climate().mesh("Horizon / waterline",this.finish,-7);
  readonly vault=chamber().mesh("Copper / chamber",this.finish,-9);
  constructor(){
    super();this.position.z=studioZ;
    this.add(this.split,this.basin,this.shore,this.vault);
  }
  mount(x:number,y:number){
    this.finish.uniforms.uMount.value.set(x,y);
  }
  update(camera:THREE.PerspectiveCamera,time:number,wave:number,detail:number){
    const u=this.finish.uniforms;
    const eye=u.uEye.value as THREE.Vector3;
    eye.copy(camera.position);eye.z-=studioZ;
    u.uClock.value=time;u.uWave.value=wave;u.uDetail.value=detail;
    this.split.visible=eye.z>-9;
    this.basin.visible=eye.y>seaY-3.5;
    this.vault.visible=eye.z<10;
    this.shore.visible=eye.y>-8;
  }
}
