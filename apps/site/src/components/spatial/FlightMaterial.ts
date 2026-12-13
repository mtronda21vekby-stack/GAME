import * as THREE from "three";

export const beacon={x:6.42,y:11.4,z:-74,r:7.54,turn:.58};

// One program for all of the architecture. The integer is a surface finish,
// not a scroll section. Visibility, silhouettes and occlusion are geometric.
const vertex=`
attribute vec4 finish;
varying vec4 vFinish;
varying vec3 vP;
void main(){
  vFinish=finish;vP=position;
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
}`;

const fragment=`
varying vec4 vFinish;
varying vec3 vP;
uniform vec3 uEye,uSun,uMirror;
uniform vec4 uBeacon;
uniform vec2 uBearing;
uniform vec2 uMount;
uniform float uClock,uWave,uDetail;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float streak(float x,float width){return 1./(1.+sq(x/width));}
float noise2(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
// The glint and its image in the basin use the same world-space source.

vec3 sky(vec3 d){
  float h=max(0.,d.y);
  float r=length(d-uSun);
  vec3 c=mix(vec3(.756,.811,.832),vec3(.28,.453,.579),smoothstep(.012,.24,h));
  c=mix(c,vec3(.025,.066,.102),smoothstep(.18,.63,h));
  float bank=h+.019*sin(d.x*9.+1.)+.007*cos(d.x*31.-1.);
  float wisp=sin(bank*125.+.6*sin(92.*bank-5.*d.x)+2.*sin(d.x*14.));
  c+=smoothstep(.14,.35,h)*(.028*wisp+.052*sin(bank*47.-2.));
  // Keep the horizon silver as the oculus leaves the field of view.
  float glow=streak(r,.117);
  c+=vec3(.43,.131,.011)*glow;
  c+=vec3(.295,.117,.012)*streak(r,.046);
  vec3 limit=mix(vec3(.993,.864,.729),vec3(1.04,.757,.49),glow);
  return mix(min(c,limit),vec3(1.43,1.048,.764),1.-smoothstep(.031,.0325,r));
}
vec3 water(vec3 p,vec3 d){
  float t=uClock*.42;
  vec2 s=p.xz;
  // Advect the fine ripples by the swell. Retire frequencies as soon as
  // their projected wavelength falls below a pixel near the horizon.
  float q=s.y+.54*sin(s.x*.72+s.y*.58+t*.31)+.27*sin(.91*s.y-.34*s.x-t*.45);
  float wave=sin(q*3.2+1.15*sin(1.4*s.x-.38*s.y+t)-t);
  float cap=sin(q*11.8+1.67*sin(.94*s.x+q*1.76-t)+wave*1.1+t);
  float far=1.-smoothstep(.03,.37,abs(d.y));
  float chop=sin(s.y*31.+3.5*cap+1.2*sin(4.*s.x+t)-t);
  float ripple=wave*.5+cap*.32+chop*.18*(1.-far);
  float facet=sat(.47+.51*ripple);
  float under=smoothstep(-3.64,-3.01,uEye.y);
  // Reflect the ray into the plane of the physical oculus. This is a
  // silhouette approximation with no offscreen rendering or texture.
  vec3 ray=vec3(d.x,-d.y,d.z);
  ray.xy+=vec2(cap*.018+wave*.021,ripple*.115)*(1.-far*.48);
  float hit=dot((uBeacon.xz-uEye.xz),uBearing)/min(-.09,dot(ray.xz,uBearing));
  vec2 uv=(uEye.xy-uBeacon.xy)+ray.xy*hit;
  uv.x/=uBearing.y;
  float r=length(uv);
  float rim=smoothstep(uBeacon.w-.6,uBeacon.w+.2,r)*(1.-smoothstep(uBeacon.w+.6,uBeacon.w+1.3,r));
  float pier=smoothstep(7.6,8.6,abs(uv.x))*(1.-smoothstep(10.9,12.9,abs(uv.x)))*(1.-smoothstep(-1.,2.,uv.y));
  float base=(1.-smoothstep(-10.25,-8.,uv.y))*(1.-smoothstep(9.,11.,abs(uv.x)));
  float shadow=max(max(pier,base),rim);
  // Project the virtual source into each rippled sight line. Slopes
  // scatter the glint farther along the water than across the swell.
  vec2 delta=vec2(ray.x-uMirror.x,(ray.y+uMirror.y)*.21);
  float radius2=dot(delta,delta);
  float light=1./(1.+1520.*radius2)+.23/(1.+157.*radius2);
  float fresnel=sq(sq(1.-sat(ray.y)));
  vec3 c=mix(vec3(.021,.052,.085),vec3(.186,.332,.41),facet*facet+.24*fresnel);
  c+=vec3(.244,.287,.31)*fresnel;
  c*=1.-.76*shadow;
  c+=vec3(1.,.482,.119)*light*(.28+1.43*facet)*(1.-.73*shadow);
  c+=vec3(.62,.645,.62)*smoothstep(.79,.98,facet)*(.32+.55*light);
  c*=1.-.54*smoothstep(6.1,10.7,abs(s.x-6.))*smoothstep(-62.,-51.,s.y);
  // Copper only reaches the water at the lip of the well.
  float lip=length((s-vec2(13.32,-51.87))/vec2(3.68,5.46));
  c+=vec3(.71,.31,.086)*streak(lip-1.12+.06*ripple,.066)*(.31+.54*facet);
  vec3 below=vec3(.058,.032,.03)+vec3(.82,.41,.17)*streak(abs(s.x-14.)-3.2+.64*ripple,.39)*(.23+facet);
  return mix(below,c,under);
}
vec3 bronze(vec3 p,vec3 d,vec3 m){
  float height=p.y+3.;
  float silver=m.x;
  float cuts=abs(fract(p.y*.58)-.5);
  float joint=1.-smoothstep(.006,.025,cuts);
  float wet=1.-smoothstep(.14,.67,height);
  float cold=streak(6.*d.x+.3*d.y,.64);
  float bands=sin(p.x*12.+p.z*.67)*.017+sin(p.y*1.93+p.x*.6)*.021;
  vec3 c=vec3(.028,.053,.074)+vec3(.314,.401,.48)*silver*(.6+cold*.75);
  c+=vec3(.129,.11,.096)*streak(p.y-uBeacon.y,.82)*silver;
  c=(c+bands)*(1.-.37*wet-.18*joint);
  c+=vec3(1.,.523,.181)*m.y*(.8+cold*.49);
  float air=smoothstep(12.,94.,length(p-uEye));
  return mix(c,vec3(.787,.75,.648),air*.16);
}

vec3 foundry(vec3 p,vec3 d,vec3 m){
  float r=p.x-.19*(p.y-3.9)-5.8;
  float span=abs(r);
  float f=m.x;
  float pitch=sin(r*15.+p.z*.77);
  float shine=streak(p.y-3.93+1.05*r-.93*d.x,1.6);
  float gleam=streak(p.y-4.42-.81*r+d.x*3.,.8);
  float bevel=streak(span-1.05,.26);
  float cut=smoothstep(-5.4,-.4,p.z);
  vec3 iron=vec3(.036,.052,.072)*(.44+f)+vec3(.125,.187,.22)*shine*(.24+.65*f);
  iron+=vec3(.26,.43,.47)*bevel*(.4+.6*shine);
  iron+=vec3(.35,.50,.57)*m.y*(.32+gleam+.6*shine);
  iron+=vec3(.94,.58,.29)*m.z*(.17+.64*gleam+.23*shine);
  iron+=.014*pitch*f;
  iron+=.22*vec3(.32,.7,.8)*cut*shine;
  float h=p.y+uMount.y-3.9;
  float bounce=streak(h+.48*r-.32,.85)+.28*streak(h-1.1*r,2.5);
  float seam=streak(span-1.51,.065);
  iron+=vec3(.139,.29,.366)*(bounce*(.17+f)+.42*m.y)*streak(span-1.55,2.21);
  iron+=vec3(.89,.61,.33)*(seam*.54+.076*bounce+streak(p.z+4.47,.08)*m.y*.23);
  if(uWave>=0.)iron+=vec3(.5,.79,1.)*streak(length(p.xy-vec2(0.,6.))-uWave*15.,.53);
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
  vec3 tint=vec3(1.,.434,.182);
  vec3 base=vec3(.028,.015,.024)+vec3(.033,.022,.055)*m.x;
  vec3 copper=tint*(.045+.06*light+.1*band+.25*side+.14*pool)*(.23+m.x);
  float spec=streak(c+.15,.18);
  vec3 sheen=vec3(.22,.18,.236)*spec;
  vec3 lit=tint*(.32+.85*spec+.36*side)+vec3(.15,.06,.02);
  float caustic=streak(y-3.94-.39*sin(a*7.+uClock*.73),.25);
  copper+=vec3(.072,.16,.213)*caustic*(.15+m.x);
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
  }else if(kind<2.5){
    c=water(p,d);
  }else if(kind<3.5){
    float fog=smoothstep(6.,102.,length(p-uEye));
    vec3 mist=mix(vec3(.815,.81,.73),vec3(.39,.54,.66),smoothstep(0.,.33,d.y));
    float foot=1.-smoothstep(-3.,-.5,p.y);
    float grain=sin((p.x*.53+p.z*.34-p.y*.11)*122.+sin(p.y*.88+p.x*3.)*4.);
    float face=streak(abs(sin(p.y*.37-p.x*.18+p.z*.09)),.24);
    vec3 cut=m*(.73+.29*face+.042*grain)+.03*face;
    c=mix(cut,mist,fog*.83+foot*.12);
  }else if(kind<4.5){
    c=vault(p,d,m);
  }else if(kind>5.5){
    c=bronze(p,d,m);
  }else{
    vec3 mirror=vec3(p.x,-23.28-p.y,p.z);
    float r=length(p.xz-vec2(14.,-58.));
    float line=streak(r-4.,.018)+.4*streak(r-4.23,.012);
    float a=atan(p.x-14.,-p.z-58.);
    c=vault(mirror,d,vec3(.42,.02,.0))*.48;
    c+=vec3(.74,.31,.14)*streak(sin(17.*a+1.),.17)*smoothstep(1.7,6.,r)*.48;
    c+=vec3(.95,.44,.18)*(line+streak(r-4.,.19)*.18);
  }
  float shadow=1.-.49*smoothstep(-11.,2.,uEye.z);
  if(kind>.5)c*=mix(1.,shadow,smoothstep(.5,1.,kind));
  c*=1.-.42*uDetail;
  c+=.012*(noise2(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(max(c,vec3(0.))*max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
}`;

export function flightFinish(){
  return new THREE.ShaderMaterial({
    uniforms:{uBearing:{value:new THREE.Vector2(Math.sin(beacon.turn),Math.cos(beacon.turn))},uBeacon:{value:new THREE.Vector4(beacon.x,beacon.y,beacon.z,beacon.r)},uMount:{value:new THREE.Vector2()},uEye:{value:new THREE.Vector3()},uSun:{value:new THREE.Vector3()},uMirror:{value:new THREE.Vector3()},uClock:{value:0},uWave:{value:-1},uDetail:{value:0}},
    vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide,toneMapped:false,
  });
}
