import * as THREE from "three";
import {seaY} from "./SpatialPortrait";
import {waterFragment,waterVertex} from "./OceanShader";
import {surfaceAt} from "./Swell";
import {WaveField} from "./WaveField";

// A camera-relative patch with world-anchored phases. Resolution follows
// projected area. The far rows are for the narrow strip near the horizon.
function patch(compact:boolean){
  const nx=compact?88:168,ny=compact?88:128;
  // Build directly into the GPU upload arrays on the first visible frame.
  const xyz=new Float32Array((nx+1)*(ny+1)*3),index=new Uint16Array(nx*ny*6);
  let cursor=0;
  for(let j=0;j<=ny;j++){
    const f=j/ny,d=-1.65+15*f+128*f**4;
    const span=(compact?2.6:5)+Math.max(0,d)*(compact?.88:1.44);
    for(let i=0;i<=nx;i++){
      const k=i+j*(nx+1);
      xyz[k*3]=(2*i/nx-1)*span;xyz[k*3+1]=d;
      if(i<nx&&j<ny){
        index[cursor++]=k;index[cursor++]=k+1;index[cursor++]=k+nx+1;
        index[cursor++]=k+nx+1;index[cursor++]=k+1;index[cursor++]=k+nx+2;
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.BufferAttribute(xyz,3));
  geo.setIndex(new THREE.BufferAttribute(index,1));
  return geo;
}

function droplets(clock:THREE.IUniform){
  const g=new THREE.BufferGeometry(),count=320;
  const source=new THREE.BufferAttribute(new Float32Array(4*count),4).setUsage(THREE.DynamicDrawUsage);
  const v=new Float32Array(3*count);
  for(let i=0;i<count;i++){
    source.setW(i,-30);
    const a=2.4*i,r=.39+1.84*((i*71%113)/113);
    v.set([Math.sin(a)*r,2.3+3.2*((i*103%127)/127),Math.cos(a)*r],i*3);
  }
  g.setAttribute("position",new THREE.BufferAttribute(v,3));
  g.setAttribute("source",source);
  const m=new THREE.ShaderMaterial({
    uniforms:{uClock:clock},
    vertexShader:`
      attribute vec4 source;
      uniform float uClock;
      varying float alpha;
      void main(){
        float t=clamp(uClock-source.w,0.,1.2);
        vec3 p=source.xyz+t*position;
        p.y-=4.905*t*t;
        alpha=smoothstep(-.2,.07,p.y-source.y)*(1.-smoothstep(.35,1.,t));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((9.+position.y*3.)/max(.1,-eye.z),1.,8.);
      }`,
    fragmentShader:`
      varying float alpha;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float glow=1.-smoothstep(.0,.25,dot(uv,uv));
        gl_FragColor=vec4(.46,.92,1.,alpha*glow);
        #include <colorspace_fragment>
      }`,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,
  });
  const group=new THREE.Points(g,m);
  group.frustumCulled=false;group.name="Breaking spray";group.visible=false;
  return group;
}

export class TidalOcean {
  readonly surface:THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
  readonly spray:THREE.Points<THREE.BufferGeometry,THREE.ShaderMaterial>;
  private readonly field=new WaveField();
  private readonly direction=new THREE.Vector3();
  private readonly point=new THREE.Vector3();
  private readonly last=new THREE.Vector3();
  private touch=-100;
  private offset=0;
  private clock=0;
  private compact?:boolean;
  get responding(){return this.surface.visible&&this.clock-this.touch<1.2;}
  constructor(uniforms:Record<string,THREE.IUniform>){
    const material=new THREE.ShaderMaterial({
      uniforms:{...uniforms,uWidth:{value:1},uWake:{value:this.field.texture},uBounds:{value:this.field.bounds}},
      vertexShader:waterVertex,fragmentShader:waterFragment,side:THREE.DoubleSide,toneMapped:false,
    });
    const empty=new THREE.BufferGeometry();
    empty.setAttribute("position",new THREE.Float32BufferAttribute([],3));
    this.surface=new THREE.Mesh(empty,material);
    this.surface.frustumCulled=false;
    this.surface.name="Open water";this.surface.renderOrder=-8;this.surface.visible=false;
    this.spray=droplets(uniforms.uClock);
  }
  update(eye:THREE.Vector3,time:number,reduced:boolean,compact:boolean,camera:THREE.PerspectiveCamera){
    // The sea is already in view down the narrow gap before the camera
    // reaches the doors. Start behind them, under the gate's shadow.
    this.surface.visible=eye.z<9&&eye.y>seaY-3.8;
    const dt=time-this.clock;this.clock=time;
    const uniforms=this.surface.material.uniforms;
    uniforms.uFreeboard.value=eye.y-(Math.abs(eye.y-seaY)<1.4?
      surfaceAt(eye.x,eye.z,eye,time,uniforms.uTravel.value,uniforms.uRelief.value):seaY);
    if(this.surface.visible){
      const horizontal=camera.aspect*Math.tan(THREE.MathUtils.degToRad(camera.fov*.5));
      camera.getWorldDirection(this.direction);
      const yaw=Math.abs(this.direction.x);
      const width=(horizontal+yaw+.15)/Math.max(.27,-this.direction.z-yaw*horizontal);
      this.surface.material.uniforms.uWidth.value=Math.max(.66,width/(compact?.88:1.44));
    }
    if(this.surface.visible&&this.compact!==compact){
      this.surface.geometry.dispose();
      this.surface.geometry=patch(compact);
      this.compact=compact;
    }
    if(!this.surface.visible||reduced){
      if(this.touch!==-100){
        const sources=this.spray.geometry.getAttribute("source");
        for(let i=0;i<sources.count;i++)sources.setW(i,-30);
        sources.needsUpdate=true;
      }
      this.field.clear();
      this.touch=-100;
    }else this.field.advance(dt);
    this.spray.visible=this.responding&&!reduced;
  }
  contact(camera:THREE.PerspectiveCamera,x:number,y:number,down:boolean,pressed:boolean){
    const eye=this.surface.material.uniforms.uEye.value as THREE.Vector3;
    if(!this.surface.visible||eye.y<seaY+.34||eye.z> -10)return false;
    const d=this.direction.set(x,y,.5).unproject(camera).sub(camera.position).normalize();
    if(d.y>=0)return false;
    const distance=(seaY-eye.y)/d.y;
    if(distance>32)return false;
    const uniforms=this.surface.material.uniforms;
    // Find the first crossing of the actual swell near the flat-plane hit.
    let lo=Math.max(.22,distance+1.14/d.y),hi=distance-1.14/d.y;
    const clearance=(a:number)=>eye.y+d.y*a-surfaceAt(eye.x+d.x*a,eye.z+d.z*a,
      eye,this.clock,uniforms.uTravel.value,uniforms.uRelief.value);
    const stride=(hi-lo)/10;
    for(let i=0;i<10;i++){
      if(clearance(lo+stride)<=0){hi=lo+stride;break;}
      lo+=stride;
    }
    for(let i=0;i<5;i++){
      const mid=(lo+hi)/2;
      if(clearance(mid)>0)lo=mid;else hi=mid;
    }
    const hit=this.point.copy(eye).addScaledVector(d,(lo+hi)/2);
    const gap=hit.distanceTo(this.last);
    if(!down&&gap<.145&&this.clock-this.touch<.17)return false;
    const r=THREE.MathUtils.clamp(distance*.11,.65,2.25);
    const drag=!down&&this.clock-this.touch<.16&&gap<4;
    const count=drag?Math.min(6,Math.max(1,Math.ceil(gap/(.39*r)))):1;
    const strength=down?.71:pressed?.26:.13;
    let hitWater=false;
    for(let i=1;i<=count;i++){
      const f=i/count;
      if(this.field.displace(this.last.x+(hit.x-this.last.x)*f,this.last.z+(hit.z-this.last.z)*f,
        r*(down?1.38:1),strength))hitWater=true;
    }
    if(!hitWater)return false;
    const sources=this.spray.geometry.getAttribute("source");
    for(let i=0;i<(down?94:pressed?9:3);i++){
      sources.setXYZW(this.offset,hit.x,hit.y+.075,hit.z,this.clock);
      this.offset=(this.offset+1)%sources.count;
    }
    sources.needsUpdate=true;
    this.last.copy(hit);this.touch=this.clock;
    return true;
  }
  dispose(){
    this.field.texture.dispose();
    this.spray.geometry.dispose();
    this.spray.material.dispose();
  }
}
