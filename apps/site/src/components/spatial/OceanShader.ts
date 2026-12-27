import {spectrumGLSL} from "./Swell";
import {seaY} from "./SpatialPortrait";

const waterMath=`
uniform sampler2D uRelief;
uniform float uFreeboard;
const float level=${seaY.toFixed(2)};
float field(vec2 uv){return texture2D(uRelief,uv).r;}
float band(float x){return 1./(1.+x*x);}
`;

export const seaLight=waterMath+`
// Air entrained by the breaker rises at several depths. The streak on
// the back face and the specular rim share the direction of the shafts.
float air(vec2 st,float scale,float seed){
  vec2 uv=st*scale+vec2(seed,-uClock*.94-uEye.y*scale*.21);
  vec2 cell=floor(uv);
  vec3 q=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  vec3 a=fract((q.xxy+q.yzz)*q.zyx);
  vec2 p=(fract(uv)-.16-.65*a.xy);
  p.x+=.047*sin(2.6*uClock+cell.y+seed);
  float radius=.012+.055*pow(a.z,6.);
  float size=length(p);
  float width=clamp(.82*fwidth(uv.x),.004,.026);
  float rim=1.-smoothstep(.0,width+.27*radius,abs(size-radius));
  float glint=1.-smoothstep(.0,width+.54*radius,length(p+radius*vec2(.21,.48)));
  return smoothstep(.57,.87,a.x)*(.29*rim+.87*glint);
}
vec3 scatter(vec3 d){
  float depth=max(0.,level-uEye.y);
  float b=clamp(.68+1.28*d.y-.12*depth,0.,1.);
  vec2 s=vec2(d.x-.35*d.y+.027*uEye.x,d.y*.08+.12*depth);
  float ray=field(s*.6+uClock*.009)*.76+field(s*2.7-uClock*.018)*.24;
  vec3 pool=mix(vec3(.014,.05,.122),vec3(.034,.68,.78),b*b*(.55+ray));
  pool+=vec3(.52,.97,1.)*(.09+.69*band((d.y-.31)*8.))*ray*ray*b;
  vec2 uv=d.xy/max(.2,-d.z);
  float stream=field(uv*.41+vec2(.01,-uClock*.056));
  float bubble=air(uv,11.,5.)+.68*air(uv,26.,1.)+.4*air(uv,41.,.21);
  pool+=vec3(.61,.95,1.)*bubble*smoothstep(.35,.69,stream)*smoothstep(-.3,.51,depth);
  return pool+uDay*vec3(.15,.19,.19);
}
vec3 thresholdMist(float y){
  return mix(vec3(.073,.06,.137),vec3(.327,.436,.568),uDay)+vec3(.37,.28,.36)*band(y*150.);
}
float airLight(vec3 d){
  return band((d.x-uSun.x)*5.3);
}
vec3 horizon(vec3 d){
  float sun=airLight(d);
  return mix(vec3(.38,.41,.69)+vec3(.66,.19,.09)*sun,vec3(.87,.85,.91)+vec3(.17,.073,.012)*sun,uDay);
}
`;

// A pair of broken ridgelines in front of procedural polar light. Keep
// the azimuth fixed in world space as the flight changes yaw and roll.
export const skyShader=`
float ridge(float x){
  return .043*field(vec2(x*.8,.21))+.021*field(vec2(x*3.,.62))
    +.005*field(vec2(x*11.,.07));
}
vec3 sky(vec3 d){
  if(uFreeboard<=.04)return scatter(d);
  float angle=d.x/max(.12,-d.z);
  float y=d.y/max(.12,-d.z)+(uEye.y-level)/(118.+uEye.z);
  if(y<0.&&uEye.z>=8.)return thresholdMist(y);
  vec2 p=vec2(angle,y);
  float sun=airLight(d);
  vec3 edge=horizon(d);
  vec3 night=mix(vec3(.016,.015,.073),vec3(.194,.117,.42),band((y-.055)*5.));
  night+=vec3(.024,.097,.182)*band((angle+.29)*3.2);
  vec3 day=mix(vec3(.245,.494,.784),vec3(.63,.789,.964),band(y*3.8));
  vec3 c=mix(mix(night,day,uDay),edge,band((y-.012)*(10.-sun*3.7)));
  float wind=uClock*.003;
  vec2 haze=p*vec2(.52,2.9)+vec2(wind,.1);
  float cloud=field(haze*.53)*.61+field(haze*1.5)*.28+.11*field(haze*4.);
  c+=smoothstep(.44,.82,cloud)*mix(vec3(.47,.21,.23)*band((y-.1)*12.),vec3(.42,.3,.23),uDay);
  if(uDay<1.){
    vec2 s=p*470.;
    vec2 uv=fract(s)-.5;
    float seed=noise2(floor(s));
    float star=smoothstep(.982,1.,seed)*band(dot(uv,uv)*32.);
    c+=star*smoothstep(.08,.31,y)*(1.-uDay);
    float h=angle*.66+wind*1.9+.09*field(p*.68);
    float curve=.16+.09*sin(h*10.+.66)+.23*field(vec2(h*.8,.34+wind));
    float v=y-curve+.033*field(p*2.2);
    float rays=field(vec2(h*3.4,y*.31+wind))*.55+.45*field(vec2(h*14.3,y*.31));
    float light=smoothstep(-.024,.006,v)*band((v-.019)*13.)+.13*band(v*11.);
    vec3 polar=mix(vec3(.065,1.,.89),vec3(.45,.22,.95),smoothstep(-.02,.13,v+.05*sin(h*18.)));
    c+=polar*light*(.1+.58*rays*rays)*(.5+.55*field(vec2(h,.1)))*(1.-uDay);
  }
  if(y<.235){
    float x=angle+uEye.x*.008;
    float amp=smoothstep(.02,.43,abs(x-.05));
    float peaks=.104*band((x+.232)*16.)+.082*band((x+.34)*19.)+.131*band((x-.38)*13.)
      +.034*band((x-.313)*43.)+.13*band((x+.678)*21.);
    float farH=.012+amp*.048+peaks+1.42*ridge(x)-.039;
    float snow=smoothstep(.47,.73,field(vec2(x*5.+y*3.,y*2.3))+.28-6.*(farH-y));
    vec3 rock=mix(vec3(.13,.137,.27),vec3(.48,.6,.786),uDay);
    vec3 peak=mix(rock,edge,.32+sun*.18)+snow*vec3(.25,.27,.32);
    c=mix(c,peak,1.-smoothstep(farH-.001,farH+.001,y));
    float nearH=amp*(.043+.48*peaks+1.73*ridge(x+.36)-.046);
    vec3 coast=mix(vec3(.044,.054,.128),vec3(.193,.32,.49),uDay);
    coast+=(.3*uDay+.11)*field(p*vec2(6.,3.))+.17*edge*band(y*82.);
    c=mix(c,coast,1.-smoothstep(nearH-.0008,nearH+.0008,y));
    c=mix(c,edge,.46*band(y*150.));
  }
  if(uFreeboard<.35)c=mix(scatter(d),c,smoothstep(.04,.35,uFreeboard));
  return c;
}
`;

const common=`
uniform vec3 uEye,uSun,uMirror;
uniform vec4 uTravel,uBounds;
uniform float uWidth;
uniform float uDay,uDetail,uClock;
uniform sampler2D uWake;
varying vec3 vPoint,vSlope;
varying float vFold;
`;

export const waterVertex=common+waterMath+`
// Lagrangian surface. Accumulate tangent derivatives and the Jacobian of
// the horizontal displacement to find where the wave is about to break.
void swell(vec2 x,vec2 dir,float wavelength,float amplitude,float q,float phase,
           inout vec3 p,inout vec3 tx,inout vec3 tz){
  float k=6.2831853/wavelength;
  float a=k*dot(dir,x)-sqrt(9.81*k)*uClock+phase;
  float s=amplitude*sin(a),c=amplitude*cos(a);
  p+=vec3(dir.x*c*q,s,dir.y*c*q);
  vec3 deriv=k*vec3(-dir.x*s*q,c,-dir.y*s*q);
  tx+=dir.x*deriv;
  tz+=dir.y*deriv;
}
void main(){
  float depth=position.y;
  vec2 x=uEye.xz+vec2(position.x*uWidth,-depth);
  vec3 p=vec3(x.x,level,x.y);
  vec3 tx=vec3(1.,0.,0.),tz=vec3(0.,0.,1.);
  float near=1.-smoothstep(20.,75.,depth);
  float sea=1.-smoothstep(44.,104.,depth);
  float influence=sea*(.63+.52*field(x*.019+uClock*.004));
  float tide=uTravel.w;
  ${spectrumGLSL}
  // A rising front moves across the flight during each change of game.
  float front=depth+.34*position.x*uWidth-(19.-18.*uTravel.z);
  float crest=tide*band(front*1.56);
  p.y+=.65*crest;
  float slope=-3.16*crest*front*band(front*1.56);
  tx.y+=slope*.34;tz.y-=slope;
  vec2 uv=(p.xz-uBounds.xy)*uBounds.zw;
  vec3 wake=(texture2D(uWake,uv).rgb*255.-128.)/127.;
  p.y+=wake.x;
  tx.y+=wake.y/.44;tz.y+=wake.z/.44;
  vFold=1.-(tx.x*tz.z-tx.z*tz.x)+.37*crest;
  vSlope=cross(tz,tx);
  vPoint=p;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;

export const waterFragment=common+seaLight+`
void main(){
  vec3 ray=vPoint-uEye;
  vec3 d=normalize(ray);
  float dist=length(ray);
  vec2 p=vPoint.xz, t=vec2(.011,.023)*uClock;
  vec4 a=texture2D(uRelief,p*.104-t);
  vec4 b=texture2D(uRelief,p*.28+t.yx+.013*a.gb);
  vec4 r=texture2D(uRelief,p*.79-t*.71+.01*b.gb);
  float grain=.47*a.r+.32*b.r+.21*r.r;
  vec4 trail=texture2D(uWake,(p-uBounds.xy)*uBounds.zw);
  vec2 rough=(a.gb-.5)*.18+(b.gb-.5)*.155+(r.gb-.5)*.102;
  vec3 n=normalize(vSlope+vec3(rough.x,0.,rough.y));
  float facing=clamp(dot(-d,n),0.,1.);
  // Air/water Schlick reflectance. Keep body scattering at normal
  // incidence, returning the sky only on grazing facets.
  float grazing=1.-facing;
  float g2=grazing*grazing;
  float fresnel=.0204+.9796*g2*g2*grazing;
  vec3 v=reflect(d,n);
  float f=band((v.y-.075)*5.);
  float path=band((v.x-uSun.x)*6.);
  vec3 rim=horizon(v);
  vec3 reflection=mix(mix(vec3(.095,.104,.265),vec3(.31,.62,.86),uDay),rim,f*(.4+.58*path));
  reflection+=vec3(.14,.55,.63)*band((v.y-.39)*8.)*band((v.x+.29)*4.)*(1.-uDay);
  float lit=clamp(.54+.65*(vPoint.y-level)+.84*n.z+.3*n.x,0.,1.);
  vec3 deep=mix(vec3(.008,.021,.081),vec3(.017,.147,.256),uDay);
  vec3 body=deep+mix(vec3(.021,.205,.262),vec3(.05,.44,.49),uDay)*lit*lit*(.41+.95*grain);
  vec3 c=mix(body,reflection,fresnel);
  float closeUp=(1.-smoothstep(1.1,5.5,dist))*(1.-smoothstep(1.,2.3,uEye.y-level));
  c+=vec3(.021,.153,.207)*closeUp*(.21+.64*grain+band((v.y-.24)*16.));
  vec3 delta=v-uSun;
  // Integrate the smallest glints over the pixel footprint. As waves
  // recede, widen the highlight and attenuate its peak to avoid shimmer.
  vec3 footprint=fwidth(v);
  float spread=1.+min(5.,dot(footprint,footprint)*34.);
  float flash=band(dot(delta,delta)*(253./spread))/spread;
  float line=band((d.x-uMirror.x)*7.)*band((d.y-uMirror.y)*2.8);
  c+=mix(vec3(1.,.69,.62),vec3(1.,.9,.81),uDay)*(1.64*flash+.25*line*path*f);
  float edge=clamp(vFold+.32*(vPoint.y-level),0.,1.);
  float crest=smoothstep(.43,.86,edge);
  // A web of foam clings to compressed facets and breaks up downwind.
  vec2 flow=p*.39-.17*n.xz-.34*t;
  vec4 lace=texture2D(uRelief,flow+.044*b.gr);
  float cell=abs(2.*lace.r-1.);
  float froth=1.-smoothstep(.0,.16,cell);
  float spill=smoothstep(.35,.69,edge+.62*(a.r-.44)+.71*trail.a);
  float foam=smoothstep(.69,.93,.43*crest+.64*grain+.41*trail.a+spill*(froth*.33+.13*r.a));
  float tissue=smoothstep(.58,.76,grain+.19*edge);
  vec3 ice=mix(vec3(.052,.818,1.),vec3(.48,.954,1.),uDay);
  c+=ice*(.26*crest*(tissue+.24)+trail.a*(.75+tissue)+spill*.42*(.21+lace.b+froth*.32));
  c=mix(c,vec3(.69,.94,1.)+.21*r.a,foam*.95);
  c+=ice*pow(max(0.,1.-abs(grain-.56)*8.),5.)*crest*.22;
  c+=vec3(.78,.89,1.)*smoothstep(.79,.96,r.a)*spill*spill*.51;
  c=mix(c,horizon(d)*.85,.76*smoothstep(26.,115.,dist));
  if(!gl_FrontFacing||uEye.y<level-.63){
    c=scatter(d)+vec3(.31,.64,.62)*(.19*f+.33*foam+.17*grain+.41*froth*spill);
  }
  // At the near clip plane the lens is already in the same water as
  // the background volume. Match its radiance across the meniscus.
  if(dist<.55)c=mix(scatter(d),c,smoothstep(.15,.55,dist));
  if(uEye.z> -7.){
    float y=d.y/max(.12,-d.z)+(uEye.y-level)/(118.+uEye.z);
    float light=1.-.49*smoothstep(-11.,2.,uEye.z)*(1.-uDay*.9);
    c=mix(c,thresholdMist(y)*light,smoothstep(-7.,8.,uEye.z));
  }
  c*=1.-.42*uDetail;
  gl_FragColor=vec4(c*c,1.);
  #include <colorspace_fragment>
}`;
