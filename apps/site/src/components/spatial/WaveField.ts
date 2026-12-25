import * as THREE from "three";

// One world-space domain for the whole passage. A camera move must never
// advect a wake. The edge cells are a lossy sponge, not reflecting walls.
const w=192,h=256,cell=.22,left=6-w*cell*.5,back=-41-h*cell*.5;
const step=1/60;
const edgeLoss=Array.from({length:11},(_,i)=>.974-.35*(1-i/10)**2);
export class WaveField {
  private a=new Float32Array(w*h);
  private b=new Float32Array(w*h);
  private readonly loss=new Float32Array(w*h);
  private readonly pigment=new Uint8Array(w*h*4);
  private life=0;
  private remainder=0;
  // The stencil can reach one more cell per fixed step. Both time slices
  // are exactly zero outside this rectangle, even between pointer samples.
  private x0=w;
  private x1=0;
  private y0=h;
  private y1=0;
  private dirty=false;
  readonly bounds=new THREE.Vector4(left,back,1/(w*cell),1/(h*cell));
  readonly texture=new THREE.DataTexture(this.pigment,w,h);
  constructor(){
    this.texture.minFilter=this.texture.magFilter=THREE.LinearFilter;
    for(let y=0;y<h;y++){
      const edge=Math.min(y,h-1-y,10),row=y*w;
      this.loss.fill(edgeLoss[edge],row+edge,row+w-edge);
      for(let x=0;x<edge;x++)this.loss[row+x]=this.loss[row+w-1-x]=edgeLoss[x];
    }
    this.neutral();
    this.texture.needsUpdate=true;
  }
  get active(){return this.life>0;}
  // A displaced volume with a raised lip. Sustained input is bounded
  // independently of the browser's pointer event frequency.
  displace(x:number,z:number,radius:number,force:number){
    const u=(x-left)/cell-.5,v=(z-back)/cell-.5,r=radius/cell;
    if(!Number.isFinite(u+v+r+force)||r<=0||u<3||v<3||u>w-4||v>h-4)return false;
    const x0=Math.max(1,Math.floor(u-r)),x1=Math.min(w-2,Math.floor(u+r));
    const y0=Math.max(1,Math.floor(v-r)),y1=Math.min(h-2,Math.floor(v+r));
    this.x0=Math.min(this.x0,x0);this.x1=Math.max(this.x1,x1);
    this.y0=Math.min(this.y0,y0);this.y1=Math.max(this.y1,y1);
    this.dirty=true;
    for(let y=y0;y<=y1;y++)
      for(let x=x0;x<=x1;x++){
        const i=y*w+x,d=((x-u)**2+(y-v)**2)/(r*r);
        if(d>=1)continue;
        const delta=force*(1-d)**3*(5*d-1);
        this.a[i]=THREE.MathUtils.clamp(this.a[i]+delta,-.8,.8);
        this.b[i]=THREE.MathUtils.clamp(this.b[i]+delta*.84,-.8,.8);
      }
    this.life=3.8;
    return true;
  }
  advance(dt:number){
    if(!this.active)return;
    if(dt<0||dt>=this.life){this.clear();return;}
    this.life-=dt;
    this.remainder+=Math.min(step*4,dt);
    // On high refresh displays the previous texture is still correct until
    // the next 60 Hz step, unless fresh input displaced the water.
    if(!this.dirty&&this.remainder<step)return;
    this.dirty=false;
    while(this.remainder>=step){
      this.remainder-=step;
      this.x0=Math.max(1,this.x0-1);this.x1=Math.min(w-2,this.x1+1);
      this.y0=Math.max(1,this.y0-1);this.y1=Math.min(h-2,this.y1+1);
      const {a,b,loss}=this;
      // Central differences, c*dt/dx = sqrt(.32) below 1/sqrt(2).
      for(let y=this.y0;y<=this.y1;y++)for(let i=y*w+this.x0,end=y*w+this.x1;i<=end;i++){
        const lap=a[i-1]+a[i+1]+a[i-w]+a[i+w]-4*a[i];
        b[i]=a[i]+(a[i]-b[i]+.32*lap)*loss[i];
      }
      this.b=a;this.a=b;
    }
    // Include the one-cell halo whose slope reaches into the stencil.
    const x0=Math.max(1,this.x0-1),x1=Math.min(w-2,this.x1+1);
    const y0=Math.max(1,this.y0-1),y1=Math.min(h-2,this.y1+1);
    const {a,b,pigment:p}=this;
    for(let y=y0;y<=y1;y++)for(let i=y*w+x0,end=y*w+x1;i<=end;i++){
      const s=i*4,gx=a[i+1]-a[i-1],gz=a[i+w]-a[i-w];
      p[s]=Math.round(128+127*THREE.MathUtils.clamp(a[i],-1,1));
      p[s+1]=Math.round(128+127*THREE.MathUtils.clamp(gx,-1,1));
      p[s+2]=Math.round(128+127*THREE.MathUtils.clamp(gz,-1,1));
      p[s+3]=Math.min(255,(Math.abs(a[i]-b[i])+.37*(Math.abs(gx)+Math.abs(gz)))*1160);
    }
    this.texture.needsUpdate=true;
  }
  clear(){
    if(!this.active)return;
    this.x0=w;this.y0=h;this.x1=this.y1=0;this.dirty=false;
    this.life=this.remainder=0;
    this.a.fill(0);this.b.fill(0);
    this.neutral();
    this.texture.needsUpdate=true;
  }
  private neutral(){
    this.pigment.fill(128);
    for(let i=3;i<this.pigment.length;i+=4)this.pigment[i]=0;
  }
}

// Bake a tile of band-limited fractal relief and its slope once. The same
// mip chain feeds small capillary ripples, foam and distant silhouettes.
const size=256;
let bakedTile:Uint8Array|undefined;
let pendingTile:Generator<void,Uint8Array>|undefined;
let cancelWarmup:(()=>void)|undefined;

// Keep the PRNG and all interpolation state in a single resumable job.
// A direct visit can finish the same job synchronously without a blank sea.
function* bakeTile():Generator<void,Uint8Array>{
  const relief=new Float32Array(size*size),pixels=new Uint8ClampedArray(size*size*4);
  const lattice=new Float32Array(size*size);
  let seed=1234;
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const cubic=(x:number)=>x*x*(3-2*x);
  for(let n=8,gain=.46;n<=256;n*=2,gain*=.59){
    for(let i=0;i<n*n;i++){
      lattice[i]=random();
      if((i&2047)===2047)yield;
    }
    for(let j=0;j<size;j++){
      const v=j*n/size,y=v|0,b=cubic(v-y);
      const top=n*y,bottom=n*((y+1)%n);
      for(let i=0;i<size;i++){
        const u=i*n/size,x=u|0,x1=(x+1)%n,a=cubic(u-x);
        const above=lattice[x+top]*(1-a)+lattice[x1+top]*a;
        const below=lattice[x+bottom]*(1-a)+lattice[x1+bottom]*a;
        relief[i+j*size]+=(above*(1-b)+below*b-.5)*gain;
      }
      if((j&7)===7)yield;
    }
  }
  for(let i=0;i<relief.length;i++){
    const dx=relief[i%size===size-1?i-size+1:i+1]-relief[i%size===0?i+size-1:i-1];
    const dy=relief[(i+size)&65535]-relief[(i-size)&65535];
    pixels[4*i]=128+relief[i]*310;
    pixels[4*i+1]=128+dx*1320;
    pixels[4*i+2]=128+dy*1320;
    pixels[4*i+3]=random()*255;
    if((i&2047)===2047)yield;
  }
  return new Uint8Array(pixels.buffer);
}

function advanceTile(){
  const result=(pendingTile??=bakeTile()).next();
  if(!result.done)return false;
  bakedTile=result.value;
  pendingTile=undefined;
  cancelWarmup?.();
  return true;
}

export function warmSeaRelief(signal:AbortSignal){
  if(bakedTile||signal.aborted||cancelWarmup||typeof requestAnimationFrame==="undefined")return;
  let frame:number;
  function stop(){
    cancelAnimationFrame(frame);
    signal.removeEventListener("abort",stop);
    cancelWarmup=undefined;
    pendingTile=undefined;
  }
  function tick(){
    if(cancelWarmup!==stop)return;
    const deadline=performance.now()+1.2;
    do{
      if(advanceTile())return;
    }while(performance.now()<deadline);
    frame=requestAnimationFrame(tick);
  }
  cancelWarmup=stop;
  signal.addEventListener("abort",stop,{once:true});
  frame=requestAnimationFrame(tick);
}

export function seaRelief(){
  // Reuse only the baked bytes. Each renderer owns and disposes its texture.
  while(!bakedTile)advanceTile();
  const t=new THREE.DataTexture(bakedTile.slice(),size,size);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.needsUpdate=true;
  return t;
}
