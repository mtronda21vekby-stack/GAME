import * as THREE from "three";

// All distances are in sculpture heights. The same metal folds into view at
// the tip of the spine, without another render target or a second canvas.
export const horizonDepth=-.34;
const smooth=THREE.MathUtils.smoothstep;
export function tideState(passage:number,toLab:number,quiet:boolean) {
  const opening=1-smooth(passage,.49,.75);
  const landing=smooth(toLab,0,.34)*(1-smooth(toLab,.68,1));
  const lab=passage>=1;
  const pass=quiet?0:smooth(passage,.045,.64);
  return {lab,amount:lab?landing:opening,pass,
    rise:lab?-.512-.17*toLab:.209+.139*pass,
    radius:lab?.156+.36*toLab:.201+.105*pass,
    reach:lab?.192+.83*toLab:.186+.62*pass,
    twist:quiet?0:lab?toLab*2.7-.7:pass*1.8,
    disc:lab?landing:1-smooth(passage,.29,.59)};
}

const discVertex=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const finish=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const discFragment=`
varying vec2 vUv;
uniform float uPower,uClock,uWave,uSlide,uLow;
void main(){
 vec2 q=(vUv-.5)*2.;
 float d=length(q);
 float r=d-.645;
 float edge=1.-smoothstep(-.003,.003,r);
 float ripple=1.-smoothstep(.0,.064,abs(d-uWave*1.21));
 float soft=1.-smoothstep(.0,.35,abs(r));
 float sweep=.6+uSlide*3.4+.26*sin(uClock*.52);
 float k=dot(q,vec2(-cos(sweep),sin(sweep)));
 float bright=smoothstep(-.28,.64,k);
 float streak=sin(24.*q.y+7.*q.x+.5*sin(q.x*13.-uClock*.32));
 float veil=1.-smoothstep(.0,.29,abs(r+.072));
 float silver=1.-smoothstep(.0,.003,abs(r));
 float thread=1.-smoothstep(.0,.0025,abs(r-.032));
 vec3 cold=vec3(.18,.44,.56),amber=vec3(.42,.169,.066);
 vec3 tint=mix(amber,cold,smoothstep(-.57,.05,k));
 vec3 colour=vec3(.0017,.0031,.006)*edge;
 colour+=tint*(.011+.29*bright)*pow(soft,3.);
 colour+=tint*(.045+.85*bright)*veil*veil*edge*(.93+.07*streak);
 colour+=tint*(.065+.91*bright)*exp(-abs(r)*42.);
 colour+=vec3(.59,.83,.97)*silver*(.16+bright*1.8);
 colour+=tint*thread*(.11+.58*bright)*smoothstep(.04,.57,k);
 colour=mix(colour,vec3(.009,.027,.039)*edge+colour*.3,uLow);
 colour+=vec3(.28,.75,.96)*ripple;
 gl_FragColor=vec4(colour,(edge+(1.-edge)*soft)*uPower);`+finish;

const stripVertex=`
varying vec2 vUv;
varying vec3 vEye,vSurface;
uniform float uClock,uWind,uWide,uReach,uLow,uPower,uWave;
vec3 form(float phi,float h){
 float c=cos(phi),s=sin(phi);
 float t=phi+uWind;

 float roll=1.35*sin(2.*t-.58)+.44*cos(3.*t+.6)+.31*sin(t+uClock*.55);
 float width=(.053+.022*cos(3.*t+1.26))*(1.+.57*uLow)*(.67+.33*uPower);
 float crest=sin(t*3.-.7+uClock*.24);
 float flash=1.-smoothstep(.0,.6,abs(t-uWind-3.*uWave+1.5));
 float radius=h*width*sin(roll)+.008*crest+.005*cos(4.*t-uClock*.33)+.008*flash;
 vec3 p=vec3(s*(uWide+radius),
 .053*sin(t+.12)+.031*sin(2.*t-.77)+.013*crest+width*h*cos(roll),
 c*(uReach+radius));
 p.y+=.034*sin(2.*phi+uWind*2.)*uLow;
 return p;
}
void main(){
 float phi=(uv.x-.5)*6.2831853;
 float h=uv.y-.5;
 vec3 p=form(phi,h);
 // Tangents from the parametric surface keep the highlights continuous
 // across our small, fixed tessellation. This work runs per vertex.
 vec3 tangent=form(phi+.006,h)-form(phi-.006,h);
 vec3 across=form(phi,h+.01)-p;
 vSurface=normalize(normalMatrix*cross(tangent,across));
 vec4 view=modelViewMatrix*vec4(p,1.);
 vEye=view.xyz;vUv=uv;
 gl_Position=projectionMatrix*view;
}`;
const stripFragment=`
varying vec2 vUv;
varying vec3 vEye,vSurface;
uniform float uClock,uPower,uWave,uLow;
void main(){
 vec3 n=normalize(vSurface);
 vec3 view=normalize(vEye);
 float t=(vUv.x-.5)*6.2831853;
 float u=vUv.y;
 float flute=sin(u*96.+sin(7.*t+uClock*.5)*1.35);
 vec3 ray=reflect(view,n);
 float k=ray.y*.74+ray.x*.39+.13*sin(5.*t-2.*u+.42*uClock)+.18*sin(7.*u+t*2.)+.008*flute;
 float stripe=sin(7.8*k+.48*sin(t*3.+uClock*.64));
 float foil=smoothstep(.38,.96,stripe);
 float line=1.-smoothstep(.015,.12,abs(stripe-.14));
 float rim=1.-smoothstep(.004,.038,min(u,1.-u));
 float fres=1.-abs(dot(n,view));
 float pulse=1.-smoothstep(.01,.52,abs(t-3.*uWave+1.5));
 vec3 ink=mix(vec3(.005,.012,.026),vec3(.05,.13,.19),smoothstep(-1.,1.,ray.z));
 vec3 silver=mix(vec3(.35,.57,.72),vec3(.98,.78,.52),smoothstep(-.1,.72,ray.x));
 vec3 light=ink+silver*(foil*foil*1.13+line*.32+.16*fres*fres+rim*.76+.016*flute);
 light+=vec3(.46,.91,1.3)*pulse;
 light+=vec3(.48,.63,.72)*pow(foil,6.)*smoothstep(.04,.64,ray.x);
 gl_FragColor=vec4(light,uPower);`+finish;

export class SilverTide extends THREE.Group {
 private uniforms={uPower:{value:1},uClock:{value:0},uWave:{value:-1},uLow:{value:0},
   uReach:{value:.18},uWind:{value:0},uWide:{value:.2},uSlide:{value:0}};
 private power={value:1};
 readonly horizon=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({
   uniforms:{...this.uniforms,uPower:this.power},vertexShader:discVertex,fragmentShader:discFragment,
   transparent:true,depthWrite:false
 }));
 readonly strip=new THREE.Mesh(new THREE.PlaneGeometry(1,1,90,4),new THREE.ShaderMaterial({
   uniforms:this.uniforms,vertexShader:stripVertex,fragmentShader:stripFragment,
   transparent:true,side:THREE.DoubleSide,depthWrite:true,
 }));
 constructor(){
   super();this.name="Silver tide";this.strip.material.forceSinglePass=true;
   this.strip.frustumCulled=false;this.horizon.renderOrder=-5;this.strip.renderOrder=-1;
   this.add(this.horizon,this.strip);
 }
 setAxis(axis:number){this.scale.setScalar(axis);}
 update(passage:number,toLab:number,clock:number,wave:number,quiet:boolean){
   const state=tideState(passage,toLab,quiet);
   this.visible=state.amount>.002||state.disc>.002;
   if(!this.visible)return;
   this.strip.visible=state.amount>.002;this.horizon.visible=state.disc>.002;
   const u=this.uniforms;
   u.uClock.value=quiet?0:clock;u.uSlide.value=state.pass;u.uLow.value=+state.lab;
   u.uPower.value=state.amount;u.uWind.value=state.twist;u.uReach.value=state.reach;
   u.uWide.value=state.radius;u.uWave.value=wave;this.power.value=state.disc;
   this.strip.position.y=state.rise;
   this.horizon.scale.setScalar(state.lab?1.16:.66);
   this.horizon.position.set(state.lab?0:.01,state.lab?-.736:.36,horizonDepth);
 }
}
