import * as THREE from "three";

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
uniform vec3 uEye;
uniform vec2 uMount;
uniform float uClock,uWave,uDetail;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float streak(float x,float width){return 1./(1.+sq(x/width));}
float noise2(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
vec3 sky(vec3 d){
  float h=max(d.y,0.);
  float light=dot(d,normalize(vec3(.126,.145,-1.)));
  float l=max(0.,light);
  vec3 c=mix(vec3(.81,.934,.966),vec3(.071,.202,.32),smoothstep(0.,.4,h));
  float veil=sin(67.*d.y+1.7*sin(6.*d.x+17.*d.y)+1.3*sin(d.x*13.-d.y*30.));
  c+=.023*vec3(.9,.94,1.)*veil*smoothstep(.02,.26,h);
  c+=vec3(.35,.28,.19)*(pow(l,38.)+.58*pow(l,281.));
  c+=vec3(.98,.92,.75)*smoothstep(.99962,.99976,l);
  return c;
}
vec3 water(vec3 p,vec3 dir){
  vec2 s=p.xz;
  float t=uClock*.38;
  s.y+=.43*sin(1.3*s.x+.68*s.y)+.08*sin(s.x*5.+.55*s.y);
  float wave=sin(s.y*4.2+1.7*sin(.65*s.x+1.3*s.y+t)+t);
  float small=sin(s.y*17.2+3.5*sin(1.4*s.x-2.*s.y+t)+wave*1.8-t);
  float detail=sin(44.*s.y+6.*sin(2.8*s.x+.44*s.y+t)+3.*wave);
  float swell=(.028*wave+.021*small+.01*detail)*smoothstep(.009,.19,-dir.y);
  float ray=abs(dir.y)+swell;
  float reflection=streak(dir.x-.14-.65*swell,.034+.085*ray);
  float under=smoothstep(-3.8,-3.,uEye.y);
  float gloss=sat(.62+.35*wave+.27*small+.16*detail);
  vec3 c=mix(vec3(.067,.138,.202),vec3(.63,.82,.91),pow(1.-sat(ray),6.));
  c+=vec3(.81,.79,.68)*reflection*pow(gloss,5.)*.72;
  c+=vec3(.14,.22,.26)*smoothstep(.96,1.,gloss)*streak(dir.x-.12,.39);
  c+=vec3(.12,.18,.23)*streak(1.1+wave+.18*small+.12*detail,.061);
  float shadow=abs(sin(dir.x*7.8+wave*.064+small*.034));
  c*=.77+.23*shadow;
  // The underface of the waves catches the reflected light of the chamber.
  vec3 underlight=vec3(.09,.026,.024)+vec3(.79,.34,.13)*
    (.25+.75*gloss)*streak(abs(s.x-14.)-3.2+3.*swell,.38);
  return mix(underlight,c,under);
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
    vec3 mist=mix(vec3(.66,.855,.92),vec3(.27,.48,.62),smoothstep(0.,.33,d.y));
    float foot=1.-smoothstep(-3.,-.5,p.y);
    float grain=sin((p.x*.53+p.z*.34-p.y*.11)*122.+sin(p.y*.88+p.x*3.)*4.);
    float face=streak(abs(sin(p.y*.37-p.x*.18+p.z*.09)),.24);
    vec3 cut=m*(.73+.29*face+.042*grain)+.03*face;
    c=mix(cut,mist,fog*.83+foot*.12);
  }else if(kind<4.5){
    c=vault(p,d,m);
  }else{
    vec3 mirror=vec3(p.x,-23.28-p.y,p.z);
    float r=length(p.xz-vec2(14.,-58.));
    float line=streak(r-4.,.018)+.4*streak(r-4.23,.012);
    float a=atan(p.x-14.,-p.z-58.);
    c=vault(mirror,d,vec3(.42,.02,.0))*.48;
    c+=vec3(.74,.31,.14)*streak(sin(17.*a+1.),.17)*smoothstep(1.7,6.,r)*.48;
    c+=vec3(.95,.44,.18)*(line+streak(r-4.,.19)*.18);
  }
  float shadow=1.-.61*smoothstep(-9.,-1.,uEye.z);
  if(kind>.5)c*=mix(1.,shadow,smoothstep(.5,1.,kind));
  c*=1.-.42*uDetail;
  c+=.012*(noise2(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(max(c,vec3(0.))*max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
}`;

export function flightFinish(){
  return new THREE.ShaderMaterial({
    uniforms:{uMount:{value:new THREE.Vector2()},uEye:{value:new THREE.Vector3()},uClock:{value:0},uWave:{value:-1},uDetail:{value:0}},
    vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide,toneMapped:false,
  });
}
