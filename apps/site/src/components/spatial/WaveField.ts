import * as THREE from "three";

// One world-space domain for the whole passage. A camera move must never
// advect a wake. The edge cells are a lossy sponge, not reflecting walls.
const w=192,h=256,cell=.22,left=6-w*cell*.5,back=-41-h*cell*.5;
const step=1/60;
export class WaveField {
  private a=new Float32Array(w*h);
  private b=new Float32Array(w*h);
  private readonly loss=new Float32Array(w*h);
  private readonly pigment=new Uint8Array(w*h*4);
  private life=0;
  private remainder=0;
  readonly bounds=new THREE.Vector4(left,back,1/(w*cell),1/(h*cell));
  readonly texture=new THREE.DataTexture(this.pigment,w,h);
  constructor(){
    this.texture.minFilter=this.texture.magFilter=THREE.LinearFilter;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;
      this.loss[i]=.974-.35*Math.max(0,1-Math.min(x,y,w-1-x,h-1-y)/10)**2;
      this.pigment.fill(128,i*4,i*4+3);
    }
    this.texture.needsUpdate=true;
  }
  get active(){return this.life>0;}
  // A displaced volume with a raised lip. Sustained input is bounded
  // independently of the browser's pointer event frequency.
  displace(x:number,z:number,radius:number,force:number){
    const u=(x-left)/cell-.5,v=(z-back)/cell-.5,r=radius/cell;
    if(u<3||v<3||u>w-4||v>h-4)return false;
    for(let y=Math.max(1,Math.floor(v-r));y<=Math.min(h-2,v+r);y++)
      for(let x=Math.max(1,Math.floor(u-r));x<=Math.min(w-2,u+r);x++){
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
    while(this.remainder>=step){
      this.remainder-=step;
      const {a,b,loss}=this;
      // Central differences, c*dt/dx = sqrt(.32) below 1/sqrt(2).
      for(let y=1;y<h-1;y++)for(let i=y*w+1;i<(y+1)*w-1;i++){
        const lap=a[i-1]+a[i+1]+a[i-w]+a[i+w]-4*a[i];
        b[i]=a[i]+(a[i]-b[i]+.32*lap)*loss[i];
      }
      this.b=a;this.a=b;
    }
    const {a,pigment:p}=this;
    for(let y=1;y<h-1;y++)for(let i=y*w+1;i<(y+1)*w-1;i++){
      const s=i*4,gx=a[i+1]-a[i-1],gz=a[i+w]-a[i-w];
      p[s]=Math.round(128+127*THREE.MathUtils.clamp(a[i],-1,1));
      p[s+1]=Math.round(128+127*THREE.MathUtils.clamp(gx,-1,1));
      p[s+2]=Math.round(128+127*THREE.MathUtils.clamp(gz,-1,1));
      p[s+3]=Math.min(255,(Math.abs(a[i]-this.b[i])+.37*(Math.abs(gx)+Math.abs(gz)))*1160);
    }
    this.texture.needsUpdate=true;
  }
  clear(){
    if(!this.active)return;
    this.life=this.remainder=0;
    this.a.fill(0);this.b.fill(0);
    this.pigment.fill(128);
    for(let i=3;i<this.pigment.length;i+=4)this.pigment[i]=0;
    this.texture.needsUpdate=true;
  }
}

// Bake a tile of band-limited fractal relief and its slope once. The same
// mip chain feeds small capillary ripples, foam and distant silhouettes.
export function seaRelief(){
  const size=256,relief=new Float32Array(size*size),pixels=new Uint8ClampedArray(size*size*4);
  let seed=1234;
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const cubic=(x:number)=>x*x*(3-2*x);
  for(let n=8,gain=.46;n<=256;n*=2,gain*=.59){
    const lattice=Float32Array.from({length:n*n},random);
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const u=i*n/size,v=j*n/size,x=u|0,y=v|0,a=cubic(u-x),b=cubic(v-y);
      const col=(row:number)=>lattice[x+n*row]*(1-a)+lattice[(x+1)%n+n*row]*a;
      relief[i+j*size]+=(col(y)*(1-b)+col((y+1)%n)*b-.5)*gain;
    }
  }
  for(let i=0;i<relief.length;i++){
    const dx=relief[i%size===size-1?i-size+1:i+1]-relief[i%size===0?i+size-1:i-1];
    const dy=relief[(i+size)&65535]-relief[(i-size)&65535];
    pixels[4*i]=128+relief[i]*310;
    pixels[4*i+1]=128+dx*1320;
    pixels[4*i+2]=128+dy*1320;
    pixels[4*i+3]=random()*255;
  }
  const t=new THREE.DataTexture(new Uint8Array(pixels.buffer),size,size);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.needsUpdate=true;
  return t;
}
