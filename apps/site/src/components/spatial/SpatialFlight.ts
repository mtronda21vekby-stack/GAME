import * as THREE from "three";
import { beacon, flightFinish } from "./FlightMaterial";
import { studioZ, seaY, gateX, gateSlope } from "./SpatialPortrait";

// Reflect the same distant lamp in the horizontal plane of the basin.
const lamp=new THREE.Vector3(beacon.x,15.65,-112);
const mirror=lamp.clone();
mirror.y=2*seaY-lamp.y;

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
  turn(x:number,z:number,angle:number){
    const c=Math.cos(angle),s=Math.sin(angle);
    for(let i=0;i<this.xyz.length;i+=3){
      const a=this.xyz[i]-x,b=this.xyz[i+2]-z;
      this.xyz[i]=x+c*a+s*b;this.xyz[i+2]=z+c*b-s*a;
    }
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

  // A true open water well. Only the annulus contains triangles. The
  // near lip, the throat and the far lip pass the eye at different times.
  const point=(i:number,r:number,y:number):V=>{
    const a=2*Math.PI*i/40;
    return [13.32+3.68*r*Math.sin(a),y,-51.87+5.46*r*Math.cos(a)];
  };
  for(let i=0;i<40;i++){
    const band=(a:number,y:number,b:number,h:number,m:Paint)=>
      sky.quad(point(i,a,y),point(i+1,a,y),point(i+1,b,h),point(i,b,h),m);
    band(1.13,seaY,36,seaY,[0,0,0,2]);
    band(1.13,seaY,1.04,-2.982,copper(.39,i%4===0?.24:.08));
    band(1.04,-2.982,1,-3.03,copper(.34,.61,.29));
    band(1,-3.03,.98,-3.25,copper(.33,.08));
    band(.98,-3.25,.98,-3.28,copper(.22,1,.43));
    band(.98,-3.28,.98,-3.85,copper(i%4===0?.81:.39));
    band(.98,-3.85,1.04,-4.36,copper(.16,.14));
  }
  sky.quad([-165,-17,-120],[165,-17,-120],[165,118,-120],[-165,118,-120],[0,0,0,1]);
  return sky;
}
// The lighthouse, causeways and headlands share one opaque draw. Keep
// neighbouring silhouettes irregular but repeat the same tide marks.
function coast(){
  const basin=new Hull();
  const oxide=(light:number,inlay=0):Paint=>[light,inlay,0,6];
  const pier=(x:number,z:number,w:number,d:number,b:number,h:number,l:number,inlay=0)=>{
    const front:V=[x-w,b,z],right:V=[x+w,b,z],top:V=[x+w,h,z],left:V=[x-w,h,z];
    const a:V=[x-w,h,z-d],c:V=[x+w,h,z-d];
    basin.quad(front,right,top,left,oxide(l,inlay));
    // Facing sides only. From the entire camera path the far station
    // is seen from its right, the two near moles from the channel.
    if(inlay)return;
    if(h<4)basin.quad(left,top,c,a,oxide(.84));
    if(z>-62&&x>6)basin.quad(front,left,a,[x-w,b,z-d],oxide(.67));
    else basin.quad(top,right,[x+w,b,z-d],c,oxide(x<6?.72:.1));
  };
  const {x,y,z,r}=beacon;
  // A hollow bronze sight set into the piers. Its stepped inner surface
  // occludes the sun as the lens changes azimuth during the crossing.
  const at=(i:number,k:number,depth:number):V=>{
    const a=Math.PI*i/24;
    return [x+Math.sin(a)*k,y+Math.cos(a)*k,z+depth];
  };
  for(let i=0;i<48;i++){
    const light=.5+.5*Math.cos(i*Math.PI/36+.65);
    const panel=(a:number,u:number,b:number,v:number,l:number,metal=0)=>{
      basin.quad(at(i,a,u),at(i+1,a,u),at(i+1,b,v),at(i,b,v),oxide(l,metal));
    };
    panel(r+.95,-2.5,r+.82,.18,1-light);
    panel(r+.82,.18,r-.04,.18,.08+light*.2);
    panel(r-.04,.18,r-.18,0,.2,.47);
    panel(r-.18,0,r-.18,-2.5,light*.75,light*.22);
    panel(r-1.12,-2.64,r-1.21,-2.7,.55,.74);
    if(i%12===0)panel(r-1.15,-2.62,r+.26,.19,.37);
  }
  // A recessed iris bolted to the bronze ring. All sixteen vanes live
  // inside the existing coast buffer, behind its two stationary lips.
  for(let i=0;i<16;i++){
    const j=i*3;
    const outer=at(j,6.82,-2.79),next=at(j+3,6.82,-2.79);
    const tip=at(j+2,5.73,-2.82),edge=at(j+5,5.73,-2.82);
    const face=.38+.21*Math.sin(i*2.4);
    basin.quad(outer,next,edge,tip,[face,.0,0,7]);
    basin.quad(tip,edge,at(j+5,5.61,-2.82),at(j+2,5.61,-2.82),[.16,.75,0,7]);
    basin.quad(at(j+.06,6.82,-2.76),at(j+.24,6.82,-2.76),at(j+2.24,5.73,-2.8),at(j+2.06,5.73,-2.8),[.18,.49,0,7]);
  }
  // Flood stairs and a narrow, sunlit spillway below the eye.
  for(const side of [-1,1]){
    pier(x+side*5.1,z+.15,4.85,4,seaY-.1,y-r-.37,.19);
    for(let j=0;j<11;j++){
      const a=x+side*(.56+j*.67);
      const h=y-Math.sqrt((r+.82)**2-(a-x)**2);
      pier(a,z+.57,.30,2.4,seaY,h+.34,.11+.34*j/11);
    }
    for(let j=0;j<7;j++){
      const h=y+6.4-(6-j)*1.12+side*.62;
      pier(x+side*(r+.57+j*.55),z+1.02-j*.46,.221,3.3,seaY,h,.23+j*.04);
    }
    for(let j=0;j<8;j++){
      const f=.73+j*.49;
      pier(x+side*(5.24+f*.09),z+f,4.87+f*.086,1,seaY-.035,y-r-2.64-.48*j,.09+.03*j);
    }
    pier(x+side*.31,z+.18,.055,1,seaY,y-r-.47,.3,.84);
  }
  basin.turn(x,z,beacon.turn);
  for(const side of [-1,1]){
    // Two unequal moles break the mirror into foreground and middle ground.
    for(let j=0;j<4;j++){
      const a=x+side*(5.73+.93*j),b=-24-j*5.68+(side<0?-1.45:0);
      const deck=-2.29+.11*Math.sin(j*5);
      pier(a,b,1.39,5.9,seaY-.24,deck,.16);
      pier(a,b,1.42,5.9,deck,deck+.085,.45);
      const h=side<0?(j===1?11.47:j===0?4.06:1.56):(j===3?6.42:j===0?6.65:2.84);
      for(let k=0;k<(j<2?2:1);k++){
        const off=.97*k;
        const head=deck+h*(1-.18*k);
        pier(a-side*.71,b-.6-off,.19,.38,deck,head,.12+k*.055);
        pier(a-side*.71,b-.59-off,.19,.39,head,head+.072,.57,.51);
      }
    }
  }
  // The near and far abutments slide past the lens at different speeds.
  for(const side of [-1,1]){
    const a=x+side*(side<0?2.75:2.69),b=side<0?-18.6:-21.25;
    for(let j=0;j<3;j++){
      const h=side<0?6.07-1.26*j:2.34-.61*j;
      const q=a+side*.39*j;
      pier(q,b-j*.48,.164,1.4,seaY-.05,h,.13+j*.06);
      pier(q,b-j*.48,.169,1.42,h,h+.041,.74,.47);
      pier(q,b-j*.48+.018,.167,.024,seaY+.38,seaY+.43,.7,.64);
    }
  }
  let seed=1733;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let row=0;row<2;row++){
    const point=(i:number):V=>{
      const a=i*5.8-104,b=Math.abs(a-x);
      const d=.13+.87*THREE.MathUtils.smoothstep(b,4,52);
      const h=(8+row*5+Math.sin(a*.11+row*7)*4+Math.sin(a*.47)*1.3+rnd()*2.67)*d;
      return [a,seaY+h,-81-row*13-rnd()*3.7];
    };
    let prev=point(0);
    for(let i=1;i<38;i++){
      const next=point(i);
      basin.quad([prev[0],seaY-.1,prev[2]+4],prev,next,[next[0],seaY-.1,next[2]+4],stone(.21+row*.13+.06*rnd()));
      prev=next;
    }
  }
  return basin;
}

function chamber(){
  const room=new Hull();
  const at=(a:number,r:number,y:number):V=>[14+Math.sin(a)*r,y,-57-Math.cos(a)*r*1.68];
  for(let i=0;i<34;i++){
    if(i>=12&&i<=22)continue; // rear sectors behind the well and the entire final camera path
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
  readonly basin=coast().mesh("Tidal observatory / moles",this.finish,-8);
  readonly shore=climate().mesh("Horizon / waterline",this.finish,-7);
  readonly vault=chamber().mesh("Copper / chamber",this.finish,-9);
  constructor(){
    super();this.position.z=studioZ;
    // Shade the sky and sea only where the opaque sculpture left depth open.
    this.renderOrder=1;
    this.add(this.split,this.basin,this.shore,this.vault);
  }
  setDaylight(amount:number){
    this.finish.uniforms.uDay.value=amount;
  }
  mount(x:number,y:number){
    this.finish.uniforms.uMount.value.set(x,y);
  }
  update(camera:THREE.PerspectiveCamera,time:number,wave:number,detail:number,progress=0,projects:readonly number[]=[],reduced=false){
    const u=this.finish.uniforms;
    const eye=u.uEye.value as THREE.Vector3;
    eye.copy(camera.position);eye.z-=studioZ;
    u.uSun.value.copy(lamp).sub(eye).normalize();
    u.uMirror.value.copy(mirror).sub(eye).normalize();
    // The gate follows the physical crossing. One reversible stroke
    // per measured interval opens the iris and carries a wake to the eye.
    const cut=reduced?0:THREE.MathUtils.smoothstep(10-eye.z,0,14);
    const open=reduced?1:THREE.MathUtils.smoothstep(2-eye.z,0,16);
    let slot=0;
    if(!reduced)for(let i=1;i<projects.length;i++){
      slot+=THREE.MathUtils.smoothstep(progress,projects[i-1],projects[i]);
    }
    const sweep=slot%1;
    const angle=(1-open)*1.32-slot*.87;
    u.uRotor.value.set(Math.cos(angle),Math.sin(angle));
    u.uTravel.value.set(cut,open,sweep,16*sweep*sweep*(1-sweep)*(1-sweep));
    u.uClock.value=time;u.uWave.value=wave;u.uDetail.value=detail;
    this.split.visible=eye.z>-9;
    this.basin.visible=eye.y>seaY-3.5;
    // The water hides the chamber until the rim fills the sight line.
    this.vault.visible=eye.z<-23;
    this.shore.visible=eye.y>-8;
  }
}
