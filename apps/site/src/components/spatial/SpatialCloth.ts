import * as THREE from "three";
import { DampedScalar } from "./spatialMotion";

function brandMark(){
  if(typeof document==="undefined")return new THREE.DataTexture(new Uint8Array([0,0,0,0]),1,1);
  const canvas=document.createElement("canvas");canvas.width=canvas.height=512;const ctx=canvas.getContext("2d")!;
  ctx.strokeStyle="#f4f9fa";ctx.lineWidth=9;ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(175,222);ctx.lineTo(207,245);ctx.lineTo(256,191);
  ctx.lineTo(305,245);ctx.lineTo(337,222);ctx.lineTo(324,299);ctx.lineTo(188,299);
  ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.moveTo(193,318);ctx.lineTo(319,318);ctx.stroke();
  return new THREE.CanvasTexture(canvas);
}

const folds=`
  uniform float uClothTransfer;
  uniform float uClothTime,uClothMotion,uClothDescent,uClothEntrance,uClothProfile,uClothSculpture;
  uniform vec4 uClothHits[4];
  uniform vec3 uClothHover;
  uniform vec4 uClothDrag;
  varying vec2 vClothUv;
  vec3 clothSurface(vec2 p) {
    p=clamp(p,vec2(0.),vec2(1.));
    // A held contact displaces the material at the same UV as the pointer.
    // The rim is pinned. A released impulse propagates in material coordinates.
    vec2 q=p-.5;
    float rim=smoothstep(0.,.12,min(.5-abs(q.x),.5-abs(q.y)));
    float response=0.;
    if(uClothHover.z!=0.){
      vec2 h=p-uClothHover.xy;
      response=-.145*exp(-dot(h,h)*54.)*uClothHover.z;
    }
    for(int i=0;i<4;i++){
      vec4 hit=uClothHits[i];
      float age=max(0.,uClothTime-hit.z);
      if(hit.w>0. && age<1.6){
        float r=length(p-hit.xy);
        float wave=r-.64*age;
        float trough=exp(-r*r*65.-age*8.);
        float crest=sin(wave*21.)*exp(-wave*wave*48.-age*1.9);
        response+=hit.w*(.092*crest-.155*trough)*(1.-smoothstep(1.05,1.6,age));
      }
    }
    float clock=uClothTime*uClothMotion;
    float bend=q.x+.53*q.y+.125*sin(q.y*5.+.6)+.008*sin(clock*.32);
    float z=.067*sin(7.1*bend)+.042*sin(11.*bend+1.9*q.y);
    float x=q.x,y=q.y;
    float hem=sin(p.x*3.141593);
    float labX=x*(.925-.045*cos(q.y*6.))+.022*sin(q.y*5.);
    float labY=y*.90+hem*(.036*sin(q.x*4.+2.*q.y)-.017);
    float labZ=mix(z,-z*.72,uClothProfile)+.029*cos(q.y*9.+q.x*5.5);
    // The falling front crosses the sheet once. It has no simulation
    // state and is gone at both endpoints, including at the touch pose.
    if(uClothDescent>0.&&uClothDescent<1.){
      float ridge=q.y-.22*q.x+.17*q.x*q.x+1.58*(uClothDescent-.5);
      float crest=max(0.,1.-ridge*ridge*26.);
      labZ+=.135*crest*crest*rim*uClothMotion;
    }
    labZ+=response*(.32+.68*rim)*uClothMotion;
    if(uClothSculpture<1.){
      float free=1.-p.y,loose=pow(free,.7);
      float phase=p.x*9.6+free*2.8;
      // Two hanging diagonals and a turned edge give the sheet an authored rest pose.
      z=(sin(phase)*(.075+free*.075)+sin(p.x*5.2-free*4.6+.4)*.065)*loose;
      z+=pow(abs(p.x-.5)*2.,3.)*.105*loose;
      float breath=(sin(phase+uClothTime*.24)*.014+sin(p.y*6.-uClothTime*.19)*.01)*loose;
      z+=(breath+response*loose)*uClothMotion;
      x=p.x-.5+sin(free*3.1+.2)*.065*free;
      y=p.y-.5-sin(p.x*3.141593)*sin(p.x*3.141593)*free*.075;
      // The unsupported hem curls toward the lens, keeping an open, sculptural
      // silhouette rather than a uniformly flat hanging rectangle.
      float curl=smoothstep(.62,1.,free);
      z+=curl*curl*(.18+sin(p.x*4.8+.8)*.065);
      y+=curl*curl*(.08+sin(p.x*3.141593)*.035);
      x-=pow(p.x,5.)*free*.035;
      x+=sin(p.y*4.+uClothTime*.18)*free*.008*uClothMotion;
    }
    x=mix(x,labX,uClothSculpture);y=mix(y,labY,uClothSculpture);z=mix(z,labZ,uClothSculpture);
    float opening=smoothstep(0.,1.,uClothEntrance);
    x*=mix(.08,1.,opening);
    z+=sin((p.x-.5)*6.283185)*.16*(1.-opening);
    y+=sin(p.x*3.141593)*.08*(1.-opening);
    if(uClothDrag.z!=0.||uClothDrag.w!=0.){
      vec2 grabDelta=p-uClothDrag.xy;
      float grab=exp(-dot(grabDelta,grabDelta)*13.)*rim*uClothMotion;
      x+=uClothDrag.z*grab*.74;y+=uClothDrag.w*grab*.64;
      z+=length(uClothDrag.zw)*.55*grab;
    }
    // A conservative capture cutoff can now enclose every profile and gesture.
    x=clamp(x,-.86,.86);y=clamp(y,-.86,.86);z=clamp(z,-1.15,1.15);
    // A diagonal crease irons the live LAB mesh onto the selected screen.
    // The boundary is flat in screen space before the HTML artwork takes over.
    if(uClothTransfer>0.){
      float edge=p.x*.83+(1.-p.y)*.17;
      float lane=1.55*uClothTransfer-.25-edge;
      float press=smoothstep(-.18,.18,lane);
      float ridge=exp(-lane*lane*109.)*sin(3.14159*uClothTransfer);
      x=mix(x,q.x,press)-.012*ridge;
      y=mix(y,q.y,press);
      z=mix(z,0.,press)+.098*ridge;
    }
    return vec3(x,y,z);
  }
`;

const weave=`
  varying vec2 vClothUv;
  uniform sampler2D uClothMark;
  uniform sampler2D uStudioImage;
  uniform float uClothTransfer,uStudioReady;
  uniform sampler2D uClothBackground;
  uniform vec2 uClothRenderSize,uClothBackgroundSize,uClothCssSize;
  uniform mat4 uClothProjection;
  uniform vec4 uClothExitPlane;
  uniform float uClothRefraction,uClothProfile,uClothBend,uClothSculpture;
  // Continuous brushed flutes follow the bends. Filter sub-pixel grooves.
  vec4 clothWeave(vec2 uv) {
    if(uClothProfile<.5) {
      vec2 q=uv-.5;
      float phase=(q.x+.32*q.y+.057*sin(5.*q.y+2.45*q.x))*48.;
      float detail=1.-smoothstep(.23,.54,fwidth(phase));
      float groove=cos(phase*6.283185);
      float ridge=.5+.5*groove;
      return vec4(1.,mix(.5,ridge,detail),detail*pow(ridge,4.),detail);
    }
    vec2 grid=uv*vec2(12.,18.),cell=fract(grid)-.5;
    float footprint=max(fwidth(grid.x),fwidth(grid.y));
    float detail=1.-smoothstep(.65,1.35,footprint);
    float width=.17,aa=max(footprint*.7,.012);
    float vertical=1.-smoothstep(width-aa,width+aa,abs(cell.x));
    float horizontal=1.-smoothstep(width-aa,width+aa,abs(cell.y));
    float coverage=max(vertical,horizontal);
    float crossing=.5+.5*cos((grid.x-.5)*3.141593)*cos((grid.y-.5)*3.141593);
    float verticalCrown=max(0.,1.-pow(cell.x/width,2.));
    float horizontalCrown=max(0.,1.-pow(cell.y/width,2.));
    float verticalLevel=vertical*(.28+verticalCrown*.72)*mix(.42,1.,crossing);
    float horizontalLevel=horizontal*(.28+horizontalCrown*.72)*mix(1.,.42,crossing);
    float relief=max(verticalLevel,horizontalLevel);
    float edge=max((1.-verticalCrown)*vertical,(1.-horizontalCrown)*horizontal);
    float fill=1.-pow(1.-width*2.,2.);
    return vec4(mix(fill,coverage,detail),relief*detail,edge*detail,detail);
  }
  vec3 clothWeaveNormal(vec3 n,float relief,float detail) {
    float ridge=relief*mix(.00045,.023,uClothProfile)*detail;
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 a=cross(dy,n),b=cross(n,dx);
    float determinant=dot(dx,a);
    vec3 gradient=dFdx(ridge)*a+dFdy(ridge)*b;
    return normalize(abs(determinant)*n-sign(determinant)*gradient);
  }
`;

/** r170 packing helpers are included immediately before these functions. */
const depthOptics=`
  uniform sampler2D uClothDepth;
  uniform vec2 uClothDepthRange;
  uniform float uClothDepthReady;
  bool clothDepthCross(vec3 origin,vec3 ray,float travel,out vec2 sampleUv) {
    vec3 candidate=origin+ray*travel;
    vec4 clip=uClothProjection*vec4(candidate,1.);
    if(clip.w<=.001)return false;
    sampleUv=clip.xy/clip.w*.5+.5;
    if(any(lessThan(sampleUv,vec2(0.)))||any(greaterThan(sampleUv,vec2(1.))))return false;
    float windowDepth=unpackRGBAToDepth(texture2D(uClothDepth,sampleUv));
    if(windowDepth>=.9999)return false;
    float sceneDepth=-perspectiveDepthToViewZ(windowDepth,uClothDepthRange.x,uClothDepthRange.y);
    return sceneDepth>-origin.z+.06&&-candidate.z>=sceneDepth;
  }
  bool clothTraceDepth(vec3 origin,vec3 ray,float limit,out vec2 hitUv) {
    float previous=0.;
    for(int i=0;i<6;i++) {
      float fraction=float(i+1)/6.;
      float travel=limit*fraction*fraction;
      vec2 candidateUv=vec2(0.);
      if(clothDepthCross(origin,ray,travel,candidateUv)) {
        float low=previous,high=travel;
        hitUv=candidateUv;
        for(int refine=0;refine<2;refine++) {
          float middle=(low+high)*.5;
          vec2 refinedUv=vec2(0.);
          if(clothDepthCross(origin,ray,middle,refinedUv)){high=middle;hitUv=refinedUv;}
          else low=middle;
        }
        return true;
      }
      previous=travel;
    }
    return false;
  }
`;

export type SpatialClothProfile="molten"|"membrane";

/** One draped metallic weave. Its authored folds stay visible in reduced motion;
 * hover indentation and tap ripples are bounded analytic fields, not a cloth solver. */
export class SpatialCloth extends THREE.Mesh<THREE.PlaneGeometry,THREE.MeshPhysicalMaterial> {
  readonly transfer={value:0};
  private readonly studioImage={value:null as THREE.Texture|null};
  private readonly studioReady={value:0};
  setPrint(image?:HTMLImageElement) {
    if(!image?.complete || !image.naturalWidth || image===this.studioImage.value?.image)return;
    this.studioImage.value?.dispose();
    const texture=new THREE.Texture(image);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.needsUpdate=true;
    this.studioImage.value=texture;
    this.studioReady.value=1;
  }
  readonly time={value:0};
  readonly motion={value:1};
  readonly entrance={value:1};
  readonly descent={value:1};
  readonly hits={value:Array.from({length:4},()=>new THREE.Vector4(.5,.5,-100,0))};
  readonly hover={value:new THREE.Vector3(.5,.5,0)};
  readonly drag={value:new THREE.Vector4(.5,.5,0,0)};
  readonly mark={value:brandMark()};
  readonly sculpture={value:1};
  readonly profileMix={value:0};
  readonly background={value:null as THREE.Texture|null};
  readonly renderSize={value:new THREE.Vector2(1,1)};
  readonly backgroundSize={value:new THREE.Vector2(1,1)};
  readonly cssSize={value:new THREE.Vector2(1,1)};
  readonly opticalProjection={value:new THREE.Matrix4()};
  readonly opticalExitPlane={value:new THREE.Vector4(0,0,1,0)};
  readonly refraction={value:0};
  readonly depthBackground={value:null as THREE.Texture|null};
  readonly depthRange={value:new THREE.Vector2(.1,100)};
  readonly depthReady={value:0};
  /** Diagnostic control: zero isolates straight transmission at identical light. */
  readonly bendStrength={value:1};
  private currentProfile:SpatialClothProfile="molten";
  private compact:boolean;
  private opticalBackgroundDepth:number|null=null;
  private readonly planeTransform=new THREE.Matrix4();
  private readonly dragX=new DampedScalar(0,290);
  private readonly dragY=new DampedScalar(0,290);
  private readonly dragTarget=new THREE.Vector2();
  private readonly hoverTarget=new THREE.Vector3(.5,.5,0);
  private nextHit=0;
  constructor(compact:boolean) {
    super(new THREE.PlaneGeometry(1,1,compact?28:40,compact?32:48),new THREE.MeshPhysicalMaterial({
      color:0x657881,metalness:1,roughness:.34,side:THREE.DoubleSide,envMapIntensity:1.08,transparent:true,depthWrite:false,
      clearcoat:.18,clearcoatRoughness:.23,anisotropy:compact?.38:.52,anisotropyRotation:Math.PI*.5,
      iridescence:compact?.12:.2,iridescenceIOR:1.3,iridescenceThicknessRange:[180,300],
    }));
    this.compact=compact;
    this.material.forceSinglePass=true;
    this.name="INTERACTIVE_METAL_CLOTH";this.frustumCulled=false;this.visible=false;
    this.onBeforeRender=(renderer,_scene,camera)=>{
      renderer.getSize(this.cssSize.value);
      this.opticalProjection.value.copy(camera.projectionMatrix);
      const m=this.matrixWorld.elements;
      const cutoff=m[14]-(Math.abs(m[2])*.9+Math.abs(m[6])*.9+Math.abs(m[10])*1.2)-.05;
      const depth=this.opticalBackgroundDepth??cutoff-2.5;
      // A world Z plane becomes a full view-space plane under camera pitch/roll.
      const plane=this.opticalExitPlane.value.set(0,0,1,-depth);
      plane.applyMatrix4(this.planeTransform.copy(camera.matrixWorld).transpose());
      const length=Math.hypot(plane.x,plane.y,plane.z);
      if(length>1e-8)plane.multiplyScalar(1/length);
    };
    this.material.onBeforeCompile=shader=>{
      // Compact keeps same-frame colour and the measured backing-plane ray.
      // Omit packed-depth code entirely instead of compiling an inactive loop.
      const useDepth=!this.compact;
      shader.uniforms.uClothTransfer=this.transfer;
      shader.uniforms.uStudioReady=this.studioReady;
      shader.uniforms.uStudioImage=this.studioImage;
      shader.uniforms.uClothDescent=this.descent;
      shader.uniforms.uClothTime=this.time;shader.uniforms.uClothMotion=this.motion;shader.uniforms.uClothEntrance=this.entrance;
      shader.uniforms.uClothHits=this.hits;shader.uniforms.uClothHover=this.hover;
      shader.uniforms.uClothDrag=this.drag;shader.uniforms.uClothMark=this.mark;
      shader.uniforms.uClothSculpture=this.sculpture;shader.uniforms.uClothProfile=this.profileMix;
      shader.uniforms.uClothBackground=this.background;shader.uniforms.uClothRenderSize=this.renderSize;
      shader.uniforms.uClothBackgroundSize=this.backgroundSize;shader.uniforms.uClothRefraction=this.refraction;
      shader.uniforms.uClothBend=this.bendStrength;
      shader.uniforms.uClothCssSize=this.cssSize;shader.uniforms.uClothProjection=this.opticalProjection;
      shader.uniforms.uClothExitPlane=this.opticalExitPlane;
      if(useDepth){
        shader.uniforms.uClothDepth=this.depthBackground;shader.uniforms.uClothDepthRange=this.depthRange;
        shader.uniforms.uClothDepthReady=this.depthReady;
      }
      shader.vertexShader=shader.vertexShader.replace("#include <common>","#include <common>\n"+folds)
        .replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          float e=.002;
          vec3 clothPoint=clothSurface(uv);
          vec3 clothU=clothSurface(uv+vec2(e,0.))-clothSurface(uv-vec2(e,0.));
          vec3 clothV=clothSurface(uv+vec2(0.,e))-clothSurface(uv-vec2(0.,e));
          objectNormal=normalize(cross(clothU,clothV));`)
        .replace("#include <begin_vertex>",`#include <begin_vertex>
          vClothUv=uv;transformed=clothPoint;`);
      shader.fragmentShader=shader.fragmentShader.replace("#include <common>","#include <common>\n"+weave)
        .replace("#include <packing>","#include <packing>\n"+(useDepth?depthOptics:""))
        .replace("#include <color_fragment>",`#include <color_fragment>
          vec4 cloth=clothWeave(vClothUv);
          float mark=texture2D(uClothMark,vClothUv).a;
          // Printed metal paint bridges the weave: crown strokes never vanish
          // into apertures or become a transparent optical mask.
          cloth.x=max(cloth.x,mark);
          cloth.x=max(cloth.x,smoothstep(0.,.48,uClothTransfer));
          if(cloth.x<.26)discard;
          diffuseColor.a*=smoothstep(.26,.62,cloth.x);
          float satin=.5+.5*sin(vClothUv.y*19.+sin(vClothUv.x*11.)*1.8);
          diffuseColor.rgb*=mix(mix(.80,.67,uClothProfile),mix(1.08,1.05,uClothProfile),cloth.y)*(1.-cloth.z*mix(.30,.10,uClothProfile));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.57,.59),mark*.94);`)
        .replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=mix(clamp(roughnessFactor+(1.-cloth.y)*mix(.04,.08,uClothProfile)+cloth.z*mix(.08,.035,uClothProfile),.20,.48),.48,mark);`)
        .replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
          metalnessFactor=mix(metalnessFactor,.15,mark);`)
        .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          normal=clothWeaveNormal(normal,cloth.y,cloth.w*(1.-mark));`)
        .replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
          #ifdef USE_CLEARCOAT
            clearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.28));
          #endif`)
        .replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            material.clearcoat*=mix(1.,.35,mark);
            material.clearcoatRoughness=clamp(material.clearcoatRoughness+cloth.z*.045-cloth.y*.025,.07,.3);
          #endif
          #ifdef USE_ANISOTROPY
            material.anisotropy*=mix(.8,1.,cloth.y);
            material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));
          #endif
          #ifdef USE_IRIDESCENCE
            // Thin-film reflection remains separate from live background optics.
            float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
            material.iridescence*=smoothstep(.03,.45,grazing)*mix(.25,1.,satin)*(1.-mark*.8);
            material.iridescenceThickness=mix(180.,300.,satin);
          #endif`)
        .replace("#include <opaque_fragment>",`
          if(uClothRefraction>.001) {
            vec2 screenUv=gl_FragCoord.xy/max(uClothRenderSize,vec2(1.));
            vec3 eye=normalize(vViewPosition);
            float opticalIor=mix(1.42,1.24,uClothProfile);
            vec3 ray=refract(-eye,normal,1./opticalIor);
            vec2 bend=ray.xy/max(abs(ray.z),.25)+eye.xy/max(abs(eye.z),.25);
            vec2 originalDisplacement=clamp(bend,vec2(-.85),vec2(.85))*mix(.075,.1,uClothProfile)*clamp(uClothBend,0.,1.);
            originalDisplacement.x*=uClothRenderSize.y/max(1.,uClothRenderSize.x);
            // Trace the smooth, actually deformed fold to the measured backing
            // plane. Weave grain affects reflection, not the optical ray path.
            vec3 opticalRay=normalize(mix(-eye,refract(-eye,normalize(nonPerturbedNormal),1./opticalIor),clamp(uClothBend,0.,1.)));
            vec3 point=-vViewPosition;
            float planeDistance=dot(uClothExitPlane,vec4(point,1.));
            float bentDenominator=dot(uClothExitPlane.xyz,opticalRay);
            float straightDenominator=dot(uClothExitPlane.xyz,-eye);
            vec2 projectedDisplacement=vec2(0.);
            ${useDepth?"float backingTravel=8.;":""}
            if(uClothSculpture>.001&&bentDenominator<-.08&&straightDenominator<-.08&&planeDistance>0.) {
              float bentTravel=-planeDistance/bentDenominator;
              float straightTravel=-planeDistance/straightDenominator;
              ${useDepth?"backingTravel=max(bentTravel,straightTravel);":""}
              if(bentTravel>0.&&straightTravel>0.) {
                vec4 bentClip=uClothProjection*vec4(point+opticalRay*bentTravel,1.);
                vec4 straightClip=uClothProjection*vec4(point-eye*straightTravel,1.);
                if(bentClip.w>.001&&straightClip.w>.001)
                  projectedDisplacement=(bentClip.xy/bentClip.w-straightClip.xy/straightClip.w)*.5;
              }
            }
            ${useDepth?`if(uClothDepthReady>.5&&uClothSculpture>.001) {
              float farTravel=max(0.,(uClothDepthRange.y+point.z)/max(-opticalRay.z,.1));
              float traceLimit=min(farTravel,min(32.,max(8.,backingTravel+12.)));
              vec2 depthUv=vec2(0.);
              if(traceLimit>.1&&clothTraceDepth(point,opticalRay,traceLimit,depthUv))
                projectedDisplacement=depthUv-screenUv;
            }`:""}
            vec2 displacement=mix(originalDisplacement,projectedDisplacement,clamp(uClothSculpture,0.,1.));
            // This cap is in CSS pixels even when the composer uses another DPR.
            float cssTravel=length(displacement*max(uClothCssSize,vec2(1.)));
            displacement*=min(1.,24./max(cssTravel,.001));
            vec2 texel=1./max(uClothBackgroundSize,vec2(1.));
            float screenEdge=smoothstep(0.,.035,min(min(screenUv.x,screenUv.y),min(1.-screenUv.x,1.-screenUv.y)));
            vec2 sampleUv=clamp(screenUv+displacement*screenEdge,texel,vec2(1.)-texel);
            vec3 transmitted=texture2D(uClothBackground,sampleUv).rgb;
            float facing=abs(dot(normal,eye));
            float coatingF0=pow((opticalIor-1.)/(opticalIor+1.),2.);
            float coatingFresnel=coatingF0+(1.-coatingF0)*pow(1.-facing,5.);
            float coating=uClothRefraction*mix(.6,.78,uClothProfile)*(1.-coatingFresnel)*(1.-mark*.96)*screenEdge;
            // Same-frame scene colour is displaced by the deformed normal.
            // The finish transmits at the front and retains grazing reflection.
            vec3 reflection=outgoingLight;
            outgoingLight=mix(reflection,transmitted*vec3(.88,.97,1.),coating);
          }
          if(uClothProfile<.5){
            // Long strip lights reflected by the moving macroscopic normal.
            vec3 r=reflect(-normalize(vViewPosition),normalize(mix(nonPerturbedNormal,normal,.18)));
            float band=r.x*.87+r.y*.49;
            float key=exp(-22.*(band+.31)*(band+.31));
            float edge=exp(-88.*(band-.58)*(band-.58));
            float fine=exp(-325.*(band+.63)*(band+.63));
            vec3 silver=vec3(.016,.026,.039)+vec3(.58,.71,.82)*key
              +vec3(.72,.82,.9)*edge+vec3(.25,.32,.42)*fine;
            float lip=1.-smoothstep(.001,.008,min(min(vClothUv.x,1.-vClothUv.x),min(vClothUv.y,1.-vClothUv.y)));
            silver*=.78+cloth.y*.32;
            outgoingLight=outgoingLight*.23+silver+lip*vec3(.22,.32,.39);
            vec2 seal=(vClothUv-.5)*vec2(4.4,5.2);
            outgoingLight*=1.-.64*exp(-dot(seal,seal));
            outgoingLight=mix(outgoingLight,vec3(2.25,2.34,2.42),smoothstep(.12,.86,mark));
          }
          if(uClothTransfer>0.){
            float edge=vClothUv.x*.83+(1.-vClothUv.y)*.17;
            float lane=1.55*uClothTransfer-.25-edge;
            float crease=exp(-lane*lane*104.);
            vec3 printColor=texture2D(uStudioImage,vClothUv).rgb;
            vec3 violet=vec3(.34,.18,.84);
            outgoingLight=mix(outgoingLight*(vec3(1.)+violet*crease*1.6),printColor*1.12,
              smoothstep(-.034,.18,lane)*uStudioReady);
            outgoingLight+=vec3(.58,.41,.94)*crease*.67*sin(3.14159*uClothTransfer);
          }
          #include <opaque_fragment>`);
    };
    this.material.customProgramCacheKey=()=>`blackcrown-brushed-wave-surface-v9-${this.compact?"plane":"depth"}`;
    this.applyProfileMaterial();
  }
  get profile(){return this.currentProfile;}
  setProfile(profile:SpatialClothProfile){this.currentProfile=profile;this.profileMix.value=profile==="membrane"?1:0;this.applyProfileMaterial();}
  setSculpture(amount:number){this.sculpture.value=THREE.MathUtils.clamp(Number.isFinite(amount)?amount:0,0,1);}
  setOpticalBackgroundDepth(worldZ:number|null){this.opticalBackgroundDepth=worldZ!==null&&Number.isFinite(worldZ)?worldZ:null;}
  setDepthOptics(texture:THREE.Texture|null,near:number,far:number) {
    const valid=!this.compact&&!!texture&&Number.isFinite(near)&&Number.isFinite(far)&&near>0&&far>near;
    this.depthBackground.value=valid?texture:null;this.depthReady.value=valid?1:0;
    if(valid)this.depthRange.value.set(near,far);
  }
  setOptics(texture:THREE.Texture|null,width:number,height:number,strength:number) {
    this.background.value=texture;
    this.renderSize.value.set(Math.max(1,Number.isFinite(width)?width:1),Math.max(1,Number.isFinite(height)?height:1));
    const image=texture?.image as {width?:number;height?:number}|undefined;
    this.backgroundSize.value.set(Math.max(1,image?.width??1),Math.max(1,image?.height??1));
    this.refraction.value=texture?THREE.MathUtils.clamp(Number.isFinite(strength)?strength:0,0,1):0;
  }
  private applyProfileMaterial(){
    const membrane=this.currentProfile==="membrane";
    this.material.color.set(membrane?0x35444a:0x303b3e);
    this.material.metalness=membrane?.64:.90;this.material.roughness=membrane?.22:.28;
    this.material.envMapIntensity=membrane?1.15:1.1;
    this.material.clearcoat=membrane?.12:.16;this.material.clearcoatRoughness=membrane?.22:.24;
    this.material.anisotropy=(membrane?.24:.42)*(this.compact?.85:1);
    this.material.iridescence=0;
  }
  setQuality(compact:boolean,reduced:boolean) {
    const changed=this.compact!==compact;
    const columns=compact?28:40,rows=compact?32:48;
    if(this.geometry.parameters.widthSegments!==columns){this.geometry.dispose();this.geometry=new THREE.PlaneGeometry(1,1,columns,rows);}
    this.compact=compact;this.applyProfileMaterial();
    if(changed){
      // The previous program can still reference these shared uniform wrappers.
      // Clear borrowed textures immediately, before the next capture or draw.
      this.depthBackground.value=null;this.depthReady.value=0;
      this.material.needsUpdate=true;
    }
    this.motion.value=reduced?0:1;
    if(reduced)this.resetInteraction();
  }
  get responding(){
    return this.hover.value.z>.001||this.hoverTarget.z>0||this.drag.value.z!==0||
      this.drag.value.w!==0||this.hits.value.some(hit=>hit.w>0);
  }
  resetInteraction(){
    this.hover.value.z=this.hoverTarget.z=0;
    for(const hit of this.hits.value)hit.w=0;
    this.dragTarget.set(0,0);this.dragX.snap(0);this.dragY.snap(0);
    this.drag.value.z=this.drag.value.w=0;
  }
  setHover(u:number,v:number,strength:number) {
    if(strength<=0){this.hoverTarget.z=0;return;}
    const inactive=this.hoverTarget.z===0;
    this.hoverTarget.set(
      THREE.MathUtils.clamp(Number.isFinite(u)?u:.5,.02,.98),
      THREE.MathUtils.clamp(Number.isFinite(v)?v:.5,.02,.98),
      this.motion.value?THREE.MathUtils.clamp(Number.isFinite(strength)?strength:0,0,1):0,
    );
    if(inactive&&strength>0){this.hover.value.x=this.hoverTarget.x;this.hover.value.y=this.hoverTarget.y;}
  }
  setEntrance(progress:number){this.entrance.value=THREE.MathUtils.clamp(Number.isFinite(progress)?progress:1,0,1);}
  grab(u:number,v:number,x:number,y:number){
    if(!this.motion.value)return;
    this.drag.value.x=THREE.MathUtils.clamp(u,.05,.95);this.drag.value.y=THREE.MathUtils.clamp(v,.05,.95);
    this.dragTarget.set(THREE.MathUtils.clamp(x,-.26,.26),THREE.MathUtils.clamp(y,-.2,.2));
  }
  release(){this.dragTarget.set(0,0);}
  touch(u:number,v:number,time:number) {
    if(!this.motion.value)return;
    this.hits.value[this.nextHit].set(
      THREE.MathUtils.clamp(Number.isFinite(u)?u:.5,.02,.98),
      THREE.MathUtils.clamp(Number.isFinite(v)?v:.5,.02,.98),
      Number.isFinite(time)?time:this.time.value,1,
    );
    this.nextHit=(this.nextHit+1)%this.hits.value.length;
  }
  update(time:number){
    const next=Number.isFinite(time)?time:this.time.value;
    const delta=Math.max(0,next-this.time.value);
    this.time.value=next;
    for(const hit of this.hits.value)if(next-hit.z>=1.6)hit.w=0;
    this.drag.value.z=this.dragX.update(this.dragTarget.x,delta*1000);this.drag.value.w=this.dragY.update(this.dragTarget.y,delta*1000);
    if(this.motion.value)this.hover.value.lerp(this.hoverTarget,-Math.expm1(-Math.min(delta,.1)/.048));
  }
  dispose(){this.studioImage.value?.dispose();this.studioImage.value=null;this.background.value=null;this.depthBackground.value=null;this.depthReady.value=0;this.refraction.value=0;this.mark.value.dispose();this.geometry.dispose();this.material.dispose();this.removeFromParent();}
}
