import * as THREE from "three";

import {seaLight,skyShader} from "./OceanShader";

// One program for all of the architecture. The integer is a surface finish,
// not a scroll section. Visibility, silhouettes and occlusion are geometric.
const vertex=`
attribute vec4 finish;
varying vec4 vFinish;
varying vec3 vP;
void main(){
  vFinish=finish;vP=position;
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(vP,1.);
}`;

const fragment=`
varying vec4 vFinish;
varying vec3 vP;
uniform vec3 uEye,uSun,uMirror;
uniform vec4 uTravel;
uniform vec2 uMount;
uniform float uClock,uWave,uDetail,uDay;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float streak(float x,float width){return 1./(1.+sq(x/width));}
float noise2(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
${seaLight}
${skyShader}
vec3 foundry(vec3 p,vec3 d,vec3 m){
  float r=p.x-.19*(p.y-3.9)-5.8;
  float span=abs(r);
  float f=m.x;
  float pitch=sin(r*15.+p.z*.77);
  float shine=streak(p.y-3.93+1.05*r-.93*d.x,1.6);
  float gleam=streak(p.y-4.42-.81*r+d.x*3.,.8);
  float bevel=streak(span-1.05,.26);
  float cut=smoothstep(-5.4,-.4,p.z);
  vec3 iron=vec3(.044,.039,.073)*(.44+f)+vec3(.145,.117,.255)*shine*(.24+.65*f);
  iron+=vec3(.34,.247,.59)*bevel*(.4+.6*shine);
  iron+=vec3(.43,.405,.645)*m.y*(.32+gleam+.6*shine);
  iron+=vec3(.96,.49,.55)*m.z*(.17+.64*gleam+.23*shine);
  iron+=.014*pitch*f;
  iron+=.22*vec3(.51,.397,.92)*cut*shine;
  float h=p.y+uMount.y-3.9;
  float bounce=streak(h+.48*r-.32,.85)+.28*streak(h-1.1*r,2.5);
  float seam=streak(span-1.51,.065);
  iron+=vec3(.232,.174,.434)*(bounce*(.17+f)+.42*m.y)*streak(span-1.55,2.21);
  iron+=vec3(.87,.475,.74)*(seam*.54+.076*bounce+streak(p.z+4.47,.08)*m.y*.23);
  // Carry the cold glint along the real splayed reveals and into
  // the copper bevel. No screen plane, timer or bloom pass.
  if(uTravel.x>0.&&uTravel.x<1.){
    float line=h-4.4+8.1*uTravel.x+.48*r+.79*(p.z+4.);
    float pass=4.*uTravel.x*(1.-uTravel.x);
    vec3 glow=mix(vec3(.58,.44,1.),vec3(1.,.52,.16),smoothstep(.34,.77,uTravel.x));
    iron+=glow*pass*(1.45*streak(line,.21)+.46*streak(line,1.12))*(m.y+.57*m.z+.26*f+.42*bevel);
  }
  if(uWave>=0.)iron+=vec3(.72,.57,1.)*streak(length(p.xy-vec2(0.,6.))-uWave*15.,.53);
  // The highlights track the same machined panels and cut as the night shot.
  if(uDay>0.){
    float facet=clamp(.715+.504*f-.18*shine+.128*gleam,.42,.989);
    vec3 pearl=vec3(.972,.965,.998)*facet;
    pearl+=vec3(.066,.048,.009)*streak(h+r*.53-2.,3.);
    pearl=mix(pearl,vec3(.415,.378,.579)+vec3(.407,.309,.223)*gleam,clamp(m.y*.72,0.,.62));
    pearl+=vec3(.042,.027,.031)*bevel;
    pearl=mix(pearl,vec3(.46,.372,.568)+vec3(.225,.126,.096)*gleam,clamp(m.z*.57,0.,1.));
    pearl-=vec3(.194,.201,.12)*cut*shine;
    pearl+=.012*pitch*f+.27*seam;
    if(uWave>=0.)pearl+=vec3(.76,.51,.24)*streak(length(p.xy-vec2(0.,6.))-uWave*15.,.53);
    iron=mix(iron,pearl+.085*iron,uDay);
  }
  return iron;
}
vec3 vault(vec3 p,vec3 d,vec3 m){
  float a=atan(p.x-14.,(-p.z-57.)/1.68);
  float y=p.y+8.7;
  float rib=abs(sin(17.*a+1.06));
  float c=sin(3.*a+y*.3);
  float light=streak(rib,.105);
  float band=streak(y+.16+2.4*cos(a*1.7),.26);
  float side=streak(abs(a)-.194,.048);
  float pool=streak(abs(a)-.49,.072);
  vec3 tint=mix(vec3(1.,.37,.226),vec3(.63,.412,1.),smoothstep(0.,.82,-a+.54+.18*sin(y)));
  vec3 base=vec3(.028,.015,.024)+vec3(.052,.038,.094)*m.x;
  vec3 copper=tint*(.045+.06*light+.1*band+.25*side+.14*pool)*(.23+m.x);
  float spec=streak(c+.15,.18);
  vec3 sheen=vec3(.245,.153,.32)*spec;
  vec3 lit=tint*(.32+.85*spec+.36*side)+vec3(.166,.067,.128);
  float caustic=streak(y-3.94-.39*sin(a*7.+uClock*.73),.25);
  copper+=vec3(.265,.127,.378)*caustic*(.15+m.x);
  float poolLight=.58+.42*smoothstep(.13,.9,abs(a));
  return base+(copper+sheen*(m.x+.14)+lit*m.y+vec3(.8,.64,.51)*m.z)*poolLight;
}
void main(){
  vec3 p=vP,d=normalize(vP-uEye);
  vec3 m=vFinish.xyz;
  float kind=vFinish.w;
  vec3 c;
  if(kind<.5){
    c=foundry(p-vec3(uMount,0.),d,m);
  }else if(kind<1.5){
    c=sky(d);
  }else if(kind<4.5){
    c=vault(p,d,m);
  }else{
    vec3 mirror=vec3(p.x,-23.28-p.y,p.z);
    float r=length(p.xz-vec2(14.,-58.));
    float a=atan(p.x-14.,-p.z-58.);
    c=vault(mirror,d,vec3(.42,.02,.0))*.48;
    c+=vec3(.57,.26,.46)*streak(sin(17.*a+1.),.17)*smoothstep(1.7,6.,r)*.48;
  }
  float shadow=1.-.49*smoothstep(-11.,2.,uEye.z);
  if(kind>.5)c*=mix(1.,shadow,smoothstep(.5,1.,kind)*(1.-uDay*.9));
  if(kind>2.5){
    vec3 porcelain=vec3(.71,.694,.826)+vec3(.1,.094,.079)*m.x;
    porcelain+=c*vec3(.396,.428,.32);
    c=mix(c,porcelain,uDay);
    if(uEye.y>level-4.5)c=mix(c,scatter(d),smoothstep(-4.5,.26,uEye.y-level));
  }
  c*=1.-.42*uDetail;
  c+=.012*(noise2(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(max(c,vec3(0.))*max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
}`;

export function flightFinish(relief:THREE.Texture){
  return new THREE.ShaderMaterial({
    uniforms:{uDay:{value:0},uTravel:{value:new THREE.Vector4(0,1,0,0)},uRelief:{value:relief},uFreeboard:{value:0},
      uMount:{value:new THREE.Vector2()},uEye:{value:new THREE.Vector3()},uSun:{value:new THREE.Vector3()},uMirror:{value:new THREE.Vector3()},uClock:{value:0},uWave:{value:-1},uDetail:{value:0}},
    vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide,toneMapped:false,
  });
}
