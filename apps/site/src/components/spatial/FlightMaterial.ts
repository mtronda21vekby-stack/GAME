import * as THREE from "three";

export const beacon={x:6.42,y:11.4,z:-74,r:7.54,turn:.58};

// One program for all of the architecture. The integer is a surface finish,
// not a scroll section. Visibility, silhouettes and occlusion are geometric.
const vertex=`
attribute vec4 finish;
uniform vec2 uBearing,uRotor;
uniform vec4 uBeacon,uTravel;
varying vec4 vFinish;
varying vec3 vP;
void main(){
  vFinish=finish;vP=position;
  if(finish.w>6.5){
    vec2 axis=vec2(uBearing.y,-uBearing.x);
    vec2 a=vec2(dot(position.xz-uBeacon.xz,axis),position.y-uBeacon.y);
    vec2 b=mat2(uRotor.x,uRotor.y,-uRotor.y,uRotor.x)*a;
    float blade=clamp((6.82-length(a))*.917,0.,1.);
    b*=1.-blade*(.59*(1.-uTravel.y)+.29*uTravel.w);
    vP.xz+=axis*(b.x-a.x);
    vP.y+=b.y-a.y;
  }
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(vP,1.);
}`;

const fragment=`
varying vec4 vFinish;
varying vec3 vP;
uniform vec3 uEye,uSun,uMirror;
uniform vec4 uBeacon,uTravel;
uniform vec2 uBearing;
uniform vec2 uMount;
uniform float uClock,uWave,uDetail,uDay;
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
  vec3 c=mix(vec3(.89,.784,.824),vec3(.425,.33,.553),smoothstep(.012,.24,h));
  c=mix(c,vec3(.08,.052,.143),smoothstep(.18,.63,h));
  float bank=h+.019*sin(d.x*9.+1.)+.007*cos(d.x*31.-1.);
  float wisp=sin(bank*125.+.6*sin(92.*bank-5.*d.x)+2.*sin(d.x*14.));
  c+=smoothstep(.14,.35,h)*(.028*wisp+.052*sin(bank*47.-2.));
  // Keep the horizon silver as the oculus leaves the field of view.
  float glow=streak(r,.117);
  c+=vec3(.43,.136,.084)*glow;
  c+=vec3(.32,.13,.053)*streak(r,.046);
  if(uDay>0.){
    vec3 morning=mix(vec3(.986,.889,.823),vec3(.59,.71,.89),smoothstep(.015,.27,h));
    morning=mix(morning,vec3(.362,.47,.734),smoothstep(.15,.64,h));
    morning+=smoothstep(.12,.35,h)*(.025*wisp+.043*sin(bank*47.-2.));
    morning+=vec3(.24,.17,.09)*glow;
    c=mix(c,morning,uDay);
  }
  vec3 limit=mix(vec3(.993,.864,.729),vec3(1.04,.757,.49),glow);
  return mix(min(c,limit),vec3(1.43,1.048,.764),1.-smoothstep(.031,.0325,r));
}
vec3 water(vec3 p,vec3 d){
  float t=uClock*.42-2.8*(1.-uTravel.y);
  float spread=uTravel.y;
  vec2 s=p.xz;
  // Advect the fine ripples by the swell. Retire frequencies as soon as
  // their projected wavelength falls below a pixel near the horizon.
  float q=s.y+.54*sin(s.x*.72+s.y*.58+t*.31)+.27*sin(.91*s.y-.34*s.x-t*.45);
  float wave=sin(q*3.2+1.15*sin(1.4*s.x-.38*s.y+t)-t);
  float cap=sin(q*11.8+1.67*sin(.94*s.x+q*1.76-t)+wave*1.1+t);
  float far=1.-smoothstep(.03,.37,abs(d.y));
  float chop=sin(s.y*31.+3.5*cap+1.2*sin(4.*s.x+t)-t);
  // A shallow bow front crosses the rippled plane below each pair
  // of adjacent works. The wrap is invisible at zero amplitude.
  float wake=0.;
  if(uTravel.w>0.){
    float bow=(uEye.z-p.z)/max(1.1,uEye.y+3.)-.036*sq(p.x-uEye.x);
    wake=uTravel.w*streak(bow-5.9+4.74*uTravel.z+.095*wave,.23);
  }
  float ripple=(wave*.5+cap*.32+chop*.18*(1.-far))*(.63+.37*spread)+wake*.46;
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
  if(spread<1.){
    float reach=.56*smoothstep(-66.,-18.,p.z);
    light*=.18+.82*smoothstep(reach,reach+.44,spread);
  }
  float fresnel=sq(sq(1.-sat(ray.y)));
  vec3 c=mix(vec3(.04,.032,.088),vec3(.269,.24,.45),facet*facet+.24*fresnel);
  c=mix(c,mix(vec3(.265,.35,.474),vec3(.69,.807,.90),facet*facet+.24*fresnel),uDay);
  c+=vec3(.298,.265,.32)*fresnel;
  c*=1.-.76*shadow;
  c+=vec3(1.,.45,.214)*light*(.28+1.43*facet)*(1.-.73*shadow);
  c+=vec3(.62,.645,.62)*smoothstep(.79,.98,facet)*(.32+.55*light);
  c+=vec3(.475,.39,.68)*wake*(.35+facet);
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
    c+=vec3(.57,.26,.46)*streak(sin(17.*a+1.),.17)*smoothstep(1.7,6.,r)*.48;
    c+=vec3(.91,.57,.85)*(line+streak(r-4.,.19)*.18);
  }
  float shadow=1.-.49*smoothstep(-11.,2.,uEye.z);
  if(kind>.5)c*=mix(1.,shadow,smoothstep(.5,1.,kind)*(1.-uDay*.9));
  if(kind>2.5 && uDay>0.){
    if(kind<3.5) c=mix(c,vec3(.914,.899,.948),uDay*.24);
    else if(kind<5.5) {
      vec3 porcelain=vec3(.71,.694,.826)+vec3(.1,.094,.079)*m.x;
      porcelain+=c*vec3(.396,.428,.32);
      c=mix(c,porcelain,uDay);
    }else c=mix(c,vec3(.131,.124,.205)+c*.897,uDay);
  }
  c*=1.-.42*uDetail;
  c+=.012*(noise2(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(max(c,vec3(0.))*max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
}`;

export function flightFinish(){
  return new THREE.ShaderMaterial({
    uniforms:{uDay:{value:0},uTravel:{value:new THREE.Vector4(0,1,0,0)},uRotor:{value:new THREE.Vector2(1,0)},uBearing:{value:new THREE.Vector2(Math.sin(beacon.turn),Math.cos(beacon.turn))},uBeacon:{value:new THREE.Vector4(beacon.x,beacon.y,beacon.z,beacon.r)},uMount:{value:new THREE.Vector2()},uEye:{value:new THREE.Vector3()},uSun:{value:new THREE.Vector3()},uMirror:{value:new THREE.Vector3()},uClock:{value:0},uWave:{value:-1},uDetail:{value:0}},
    vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide,toneMapped:false,
  });
}
