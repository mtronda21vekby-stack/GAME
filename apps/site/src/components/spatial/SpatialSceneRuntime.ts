import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { CameraRig } from "../../experience/camera/CameraRig";
import { rotatedProgress, SceneFrame } from "./SceneFrame";
import { RendererHost } from "../../experience/core/RendererHost";
import { DAYLIGHT_FRAME, daylight } from "../../appearance/daylight";
import { frameLoop } from "../../experience/core/FrameLoop";
import { RuntimeBudget } from "../../experience/quality/QualityManager";
import { prepareSceneShaders } from "../../experience/core/ShaderPreparation";
import { QUALITY_PRESETS } from "../../experience/quality/qualityPresets";
import { INITIAL_SCROLL_SNAPSHOT } from "../../experience/types";
import { platformGames } from "../../lib/platformGames";
import { getTilt, observeTiltFrame } from "../../motion/deviceTilt";
import { disposeModel, finishMetal } from "../platform/crownModel";
import { prefersStaticPlatform } from "../platform/usePlatformParallax";
import { compactSculpture, downloadSculpture, type SculptureDownload } from "./sculptureDownload";
import { nextUploadFrame, uploadSculpture } from "./prepareSculpture";
import { SPATIAL_BRAND_MODEL } from "./brandModel";
import { adaptSpatialBrand } from "./SpatialBrandAdapter";
import { SpatialAtmosphere, SPATIAL_ATMOSPHERE_QUALITY } from "./SpatialAtmosphere";
import { SpatialBloom } from "./SpatialBloom";
import { SkullOrbit } from "./SkullOrbit";
import { homeOrbit, type OrbitPose } from "../../motion/orbitPose";
import { CrownParticles } from "./CrownParticles";
import { finishHeroMaterials } from "./SpatialHeroMaterial";
import { createHeroStudio } from "./SpatialHeroStudio";
import { SpatialGalleryStage } from "./SpatialGalleryStage";
import { spatialArrivalEnd, spatialChoreography, spatialWorldBlend } from "./SpatialChoreography";
import { applySculptureParallax, applyWindowParallax, LAB_PLANE_DEPTH, spatialAxisJourney, spatialAxisTurn, type SpatialJourneyStops } from "./SpatialAxis";
import { sculptureMount, installationFrames, stillDepth, studioZ } from "./SpatialPortrait";
import { flightPath, flightRoll } from "./FlightPath";
import { SpatialFlight } from "./SpatialFlight";
import { SpatialCloth } from "./SpatialCloth";
import { SpatialRefraction, SPATIAL_NATIVE_WARMUP_SIZE } from "./SpatialRefraction";
import { exposureAt } from "../../studio/transfer";
import { labGesture, labSurface } from "./labSurface";
import { ScrollJourney, SurfaceMotion, SPATIAL_TIMING } from "./spatialMotion";
import { ALL_WORLD_INDICES, WORLD_ACCENTS, spatialProgress } from "./spatialState";

const COMPACT_PRESET = { ...QUALITY_PRESETS.low, dprCap:SPATIAL_ATMOSPHERE_QUALITY.mobile.dpr, antialias:true };
const DESKTOP_PRESET = { ...QUALITY_PRESETS.high, dprCap:SPATIAL_ATMOSPHERE_QUALITY.desktop.dpr };
type SceneOptions = { host:HTMLElement; stage:HTMLElement; onStatus:(status:"ready"|"fallback")=>void; onProgress:(complete:number,total:number,phase?:"download"|"prepare"|"complete")=>void };

/** The sculpture and atmosphere share one scroll clock; game panels stay in native layout. */
export class SpatialSceneRuntime {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(38,1,.1,240);
  private cameraRig?:CameraRig;
  private flightPath?: (p:number)=>void;
  private readonly orbit = new SkullOrbit();
  private readonly crown = new CrownParticles();
  private readonly brand = new THREE.Group();
  private readonly journey = new ScrollJourney();
  private readonly detailMotion = new SurfaceMotion([0]);
  private readonly accent = new THREE.Color(WORLD_ACCENTS[0]);
  private readonly desiredAccent = new THREE.Color(WORLD_ACCENTS[0]);
  private readonly paletteTarget = new THREE.Color();
  private worldIndices:readonly number[]=platformGames.map((_,index)=>index);
  private readonly atmosphereOrigin = new THREE.Vector3();
  private readonly accentLight = new THREE.PointLight(WORLD_ACCENTS[0],5,22,2);
  private readonly warmKey = new THREE.Color(0xffe7ce);
  private readonly paleEdge = new THREE.Color(0xc1d5ff);
  private readonly faceLight = new THREE.DirectionalLight(0xe6e4f2,1);
  private readonly edgeLight = new THREE.DirectionalLight(0xb39ae8,1);
  private readonly keyLight = new THREE.DirectionalLight(0xe3e8e9,3.05);
  private readonly anatomyLight = new THREE.SpotLight(0xe4daf9,55,11,.34,.8,2);
  private readonly spineLight = new THREE.SpotLight(0xcab5ff,0,14,.32,.85,2);
  private readonly lightAim = new THREE.Vector3();
  private readonly gallery?:SpatialGalleryStage;
  private axisHeight=1;
  private readonly flight=new SpatialFlight();
  private readonly exhibits=new THREE.Group();
  private struckAt=-Infinity;
  private brandAbort?:AbortController;
  private shaderAbort?:AbortController;
  private readonly atmosphere:SpatialAtmosphere;
  private readonly cloth:SpatialCloth;
  private bloom?:SpatialBloom;
  private refraction?:SpatialRefraction;
  private readonly compactQuery = window.matchMedia(compactSculpture);
  private budget=this.newBudget();
  private newBudget(){return new RuntimeBudget(this.compactQuery.matches
    ? {warmupMs:180,windowMs:500,pressureWindows:1,recoveryWindows:6,cooldownMs:3500,maxLevel:1}
    : {});}
  private idlePending=false;
  private resting=false;
  private clothAfter=0;
  private markWarm=false;
  private bufferCap=0;
  private heroAlpha=-1;
  private readonly renderSize=new THREE.Vector2();
  private opticsWeight=0;private opticsLastSeen=-Infinity;
  private contextLost=false;private contextRevision=0;private restoring=false;
  private readonly constrained=Boolean((navigator as Navigator&{connection?:{saveData?:boolean};deviceMemory?:number}).connection?.saveData)||((navigator as Navigator&{deviceMemory?:number}).deviceMemory??8)<=2||navigator.hardwareConcurrency<=2;
  private readonly metrics={frames:0,frameMs:0,cpuMs:0,drawCalls:0,triangles:0,points:0};
  private readonly motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  private readonly pointerQuery = window.matchMedia("(hover:hover) and (pointer:fine)");
  private rendererHost?:RendererHost;
  private environment?:THREE.WebGLRenderTarget;
  private resizeObserver?:ResizeObserver;
  private intersectionObserver?:IntersectionObserver;
  private preferenceObserver?:MutationObserver;
  private frame=0; private lastFrame=0; private elapsed=0; private heldAt:number|null=null;
  private progress=0; private desiredProgress=0;
  private detail=0; private detailOpen=false; private detailFocus=false;
  private pointer={x:0,y:0}; private desiredPointer={x:0,y:0};
  private readonly tilt={x:0,y:0};
  private detachTilt?:()=>void;
  private studioBridge?:HTMLElement;
  private studioTarget?:HTMLElement;
  private studioRange=0;
  private stageTop=0; private stageHeight=1; private heroHeight=1; private clothSlot?:HTMLElement;
  private journeyStops?:SpatialJourneyStops;
  private viewportWidth=1; private viewportHeight=1;
  private readonly sceneFrame=new SceneFrame();
  private brandReady=false;
  private brandRevision=0;
  private grab?:{id:number;x:number;y:number;u:number;v:number;active:boolean;element:HTMLElement};
  private grabFinished=0;
  private focusSide=1;
  private brandSlot={x:0,pageY:0,width:1,height:1};
  private compact=this.compactQuery.matches; private reduced=prefersStaticPlatform(this.motionQuery);
  private paused=false; private inView=true; private disposed=false;

  constructor(private readonly options:SceneOptions, initial?:SculptureDownload) {
    if(options.stage.querySelector(".spatialGameGrid")){
      this.gallery=new SpatialGalleryStage(options.stage,this.exhibits,this.requestFrame);
    }
    this.atmosphere=new SpatialAtmosphere(this.compact);
    this.atmosphere.setQuality(this.compact,this.reduced);
    this.cloth=new SpatialCloth(this.compact);this.cloth.setQuality(this.compact,this.reduced);
    this.scene.add(this.brand,this.atmosphere,this.cloth,this.flight);
    if(this.gallery)this.scene.add(this.exhibits);
    try {
      const preset=this.compact?COMPACT_PRESET:DESKTOP_PRESET;
      this.bufferCap=Math.min(this.constrained?1:Infinity,preset.dprCap);
      this.rendererHost=new RendererHost({container:options.host,preset:{...preset,dprCap:this.bufferCap},powerPreference:this.compact?"low-power":"high-performance",onContextState:this.onContextState});
      this.rendererHost.renderer.domElement.className="spatialSceneCanvas";
      this.rendererHost.renderer.info.autoReset=false;
      this.rendererHost.setExposure(1.02);
      this.scene.background=new THREE.Color(0x090d11);
      this.scene.fog=new THREE.FogExp2(0x090d11,.026);
      // Fetch while the studio lighting is generated. The async parser resumes
      // after this synchronous constructor has installed the camera and observers.
      void this.loadBrand(initial);
      this.buildLighting(!!initial);this.configureBloom();this.createRefraction();this.installObservers();this.resize();
      this.budget.suspend(this.budgetInactive(),frameLoop.now());
      this.progress=this.journey.snap(this.desiredProgress);
    } catch(error) { this.dispose(); throw error; }
  }

  private buildLighting(deferStudio:boolean) {
    if(!deferStudio)this.installStudio();
    this.scene.add(new THREE.HemisphereLight(0xc2d7e0,0x090d15,.17));
    this.keyLight.position.set(-5,8,5);
    this.faceLight.position.set(1,0,9);this.faceLight.intensity=this.compact?.92:.65;
    this.edgeLight.position.set(5,2,-3);this.edgeLight.intensity=this.compact?2.65:2.4;
    this.accentLight.position.set(2,2,4);
    this.scene.add(this.keyLight,this.faceLight,this.edgeLight,this.accentLight);
    this.scene.add(this.anatomyLight,this.anatomyLight.target,this.spineLight,this.spineLight.target);
  }

  private installStudio(){
    this.environment=createHeroStudio(this.rendererHost!.renderer,this.compact);
    this.scene.environment=this.environment.texture;
  }

  private async loadBrand(initial?:SculptureDownload) {
    this.shaderAbort?.abort();
    this.brandAbort?.abort();
    if(initial && initial.compact!==this.compact){
      initial.controller.abort();
      initial=undefined;
    }
    const download=initial??downloadSculpture(this.compact,this.options.onProgress);
    const {controller,url}=download;
    this.brandAbort=controller;
    try {
      const bytes=await download.bytes;
      if(this.disposed||this.brandAbort!==controller)return;
      this.options.onProgress(bytes.byteLength,bytes.byteLength,"prepare");
      if(initial)await nextUploadFrame(controller.signal);
      if(controller.signal.aborted)return;
      if(!this.environment&&!this.contextLost&&!this.restoring)this.installStudio();
      if(initial)await nextUploadFrame(controller.signal);
      if(controller.signal.aborted)return;
      const gltf=await new GLTFLoader().parseAsync(bytes,url.slice(0,url.lastIndexOf("/")+1));
      if(this.disposed||this.brandAbort!==controller){disposeModel(gltf.scene);return;}
      if(initial&&!this.contextLost&&!this.restoring){
        try{
          await uploadSculpture(this.rendererHost!.renderer,gltf.scene,controller.signal);
          await nextUploadFrame(controller.signal);
        }catch{/* Normal first use still owns any unprepared texture. */}
        if(controller.signal.aborted){disposeModel(gltf.scene);return;}
      }
      if(SPATIAL_BRAND_MODEL.finish==="blackcrown-metal")finishMetal(gltf.scene);
      finishHeroMaterials(gltf.scene,url===SPATIAL_BRAND_MODEL.mobileUrl,this.crown);
      const adapted=adaptSpatialBrand(gltf.scene,SPATIAL_BRAND_MODEL.fitSpan);
      this.shaderAbort?.abort();
      this.crown.attach(gltf.scene,url===SPATIAL_BRAND_MODEL.mobileUrl);
      const previous=[...this.brand.children];this.brand.clear();this.brand.add(adapted.group);
      this.brandRevision++;
      previous.forEach(disposeModel);
      if(this.contextLost||this.restoring)return; // Recovery prepares the latest attached CPU model.
      // Warm first-use pipelines while the poster or Nora still covers the stage.
      let warmed=true;
      try{
        if(initial && this.bloom){
          await nextUploadFrame(controller.signal);
          if(controller.signal.aborted||this.contextLost||this.restoring)return;
          await this.bloom?.prepareFilters(controller.signal);
        }
        if(controller.signal.aborted||this.contextLost||this.restoring)return;
        warmed=await this.prepareShaders(this.compact&&!this.brandReady&&!initial,!!initial);
      }
      catch{warmed=false;}
      if(this.disposed||this.brandAbort!==controller||this.contextLost||this.restoring)return;
      this.options.stage.dataset.shaderWarmup=warmed?"ready":"fallback";

      if(initial){
        await nextUploadFrame(controller.signal);
        if(controller.signal.aborted||this.contextLost||this.restoring)return;
      }
      this.brandReady=true;this.options.stage.dataset.brandReady="1";
      this.resize();this.requestFrame();this.options.onStatus("ready");
      this.budget.reset(frameLoop.now());
    } catch {
      // A stale request or a failed breakpoint swap must not hide a live model.
      // On initial failure keep the static artwork, controls and CSS ripple.
      if(!this.disposed&&this.brandAbort===controller&&!this.brandReady)this.options.onStatus("fallback");
    }
    finally { if(!this.disposed&&this.brandAbort===controller)this.options.onProgress(1,1,"complete"); }
  }

  private configureBloom() {
    if(this.contextLost&&!this.restoring)return;
    if(this.compact||this.constrained||this.budget.level>=3){if(this.bloom)this.shaderAbort?.abort();this.bloom?.dispose();this.bloom=undefined;return;}
    if(!this.bloom&&this.rendererHost){
      try{this.bloom=new SpatialBloom(this.rendererHost.renderer,this.scene,this.camera);}catch{/* Keep the 3D scene usable if HDR targets are unavailable. */}
    }
  }

  private async prepareShaders(compileOnly=false,staged=false){
    this.shaderAbort?.abort();const controller=this.shaderAbort=new AbortController();
    const sceneReady=await(this.bloom?this.bloom.warmup(controller.signal):prepareSceneShaders(this.rendererHost!.renderer,this.scene,this.camera,controller.signal,{reflectionBudgetMs:3}));
    if(controller.signal.aborted||this.disposed||this.contextLost&&!this.restoring)return false;
    // compile() includes the LAB material. On phones avoid two extra optics
    // renders and a full canvas repaint behind the poster before the first draw.
    if(compileOnly||this.reduced||this.constrained||!this.refraction)return sceneReady;
    const renderer=this.rendererHost!.renderer,context=renderer.getContext(),host=this.options.host;
    let visibility:{value:string;priority:string}|undefined;
    // During the intro, warm only the output we actually present. On desktop
    // the HDR composer never shows the native LAB tile. Its backup program is
    // already compiled above. Recovery outside the intro still warms both.
    if(staged)await nextUploadFrame(controller.signal);
    if(controller.signal.aborted)return false;
    const nativeReady=(staged&&!!this.bloom)||await this.refraction.warmup(controller.signal,sampler=>{
      visibility={value:host.style.getPropertyValue("visibility"),priority:host.style.getPropertyPriority("visibility")};
      host.style.setProperty("visibility","hidden","important");
      renderer.clear();this.drawOpticsPreparation(sampler,false,SPATIAL_NATIVE_WARMUP_SIZE);
    },"canvas",()=>{
      try{this.repaintAfterOpticsPreparation(renderer,context);}
      finally{if(visibility?.value)host.style.setProperty("visibility",visibility.value,visibility.priority);else host.style.removeProperty("visibility");}
    });
    if(controller.signal.aborted||this.disposed||this.contextLost&&!this.restoring)return false;
    if(staged&&this.compact)return sceneReady&&nativeReady;
    if(staged)await nextUploadFrame(controller.signal);
    if(controller.signal.aborted)return false;
    const hdrReady=!this.bloom||await this.refraction.warmup(controller.signal,sampler=>this.drawOpticsPreparation(sampler,false),"hdr");
    if(controller.signal.aborted||this.disposed||this.contextLost&&!this.restoring)return false;
    // Real final-output states and the linear background are prepared while the
    // loader still owns readiness; every offscreen target is transient.
    if(staged)await nextUploadFrame(controller.signal);
    if(controller.signal.aborted)return false;
    const opticsReady=this.reduced||this.constrained||!this.refraction?true:await this.refraction.warmup(controller.signal,sampler=>this.drawOpticsPreparation(sampler));
    return sceneReady&&nativeReady&&hdrReady&&opticsReady;
  }

  /** Cleanup, not continuation of a cancelled preparation. Replace native warm
   * pixels with the current scene even when its old AbortSignal was cancelled. */
  private repaintAfterOpticsPreparation(renderer:THREE.WebGLRenderer,context:ReturnType<THREE.WebGLRenderer["getContext"]>){
    if(this.disposed||this.rendererHost?.renderer!==renderer||renderer.getContext()!==context||context.isContextLost()||this.contextLost&&!this.restoring)return;
    const target=renderer.getRenderTarget(),autoClear=renderer.autoClear,scissorTest=renderer.getScissorTest(),clearAlpha=renderer.getClearAlpha();
    const viewport=renderer.getViewport(new THREE.Vector4()),scissor=renderer.getScissor(new THREE.Vector4()),color=renderer.getClearColor(new THREE.Color()),size=renderer.getSize(new THREE.Vector2());
    try{
      renderer.setRenderTarget(null);renderer.setViewport(0,0,size.x,size.y);renderer.setScissorTest(false);renderer.autoClear=true;
      renderer.setClearColor(this.scene.background instanceof THREE.Color?this.scene.background:color,1);
      // A normal full clear is queued first, so a failing normal scene cannot
      // expose a warm pixel. No live capture/tick/clock is invoked here.
      renderer.clear();this.sceneFrame?.begin(this.camera);
      try{if(this.bloom)this.bloom.render();else renderer.render(this.scene,this.camera);}
      finally{this.sceneFrame?.end(this.camera);}
    }finally{
      try{renderer.autoClear=autoClear;renderer.setClearColor(color,clearAlpha);renderer.setScissorTest(scissorTest);renderer.setScissor(scissor);renderer.setViewport(viewport);}
      finally{renderer.setRenderTarget(target);}
    }
  }

  /** One bounded first-use submission during the existing loading owner.
   * Native MSAA uses an 8px tile; offscreen outputs remain 1px. No live capture,
   * live camera changes or persistent hero allocation. */
  private drawOpticsPreparation(sampler:THREE.Texture,depthMode=!this.compact,size=1){
    const cloth=this.cloth,capture=this.refraction;
    const saved={background:cloth.background.value,renderSize:cloth.renderSize.value.clone(),backgroundSize:cloth.backgroundSize.value.clone(),refraction:cloth.refraction.value,
      depth:cloth.depthBackground.value,depthRange:cloth.depthRange.value.clone(),depthReady:cloth.depthReady.value,
      cssSize:cloth.cssSize.value.clone(),projection:cloth.opticalProjection.value.clone(),plane:cloth.opticalExitPlane.value.clone(),depthMode:this.atmosphere.backgroundDepthCapture.value>.5,entrance:cloth.entrance.value,sculpture:cloth.sculpture.value};
    this.scene.updateMatrixWorld(true);
    const bounds=new THREE.Box3(new THREE.Vector3(-.9,-.9,-1.2),new THREE.Vector3(.9,.9,1.2)).applyMatrix4(cloth.matrixWorld),sphere=bounds.getBoundingSphere(new THREE.Sphere());
    const camera=this.camera.clone(),radius=Math.max(.1,sphere.radius),distance=radius/Math.sin(camera.fov*Math.PI/360)*1.1;
    camera.aspect=1;camera.view=null;camera.near=Math.min(camera.near,Math.max(.01,distance-radius));camera.far=Math.max(camera.far,distance+radius+1);
    camera.position.copy(sphere.center).addScaledVector(new THREE.Vector3(0,0,1).applyQuaternion(this.camera.quaternion),distance);camera.lookAt(sphere.center);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
    const objects:{object:THREE.Object3D;visible:boolean;frustumCulled:boolean}[]=[],sides=new Map<THREE.Material,THREE.Side>();
    try{
    this.scene.traverse(object=>{
      const drawable=object as THREE.Mesh;
      const materials=Array.isArray(drawable.material)?drawable.material:drawable.material?[drawable.material]:[];
      let allowed=false;for(let parent:THREE.Object3D|null=object;parent;parent=parent.parent)if(parent===cloth||parent===this.atmosphere){allowed=true;break;}
      if(allowed||materials.length){
        objects.push({object,visible:object.visible,frustumCulled:object.frustumCulled});
        // Reveal only the optical roots. Quality-hidden atmosphere children
        // must not upload/render just because the root is prepared offscreen.
        if(object===cloth||object===this.atmosphere)object.visible=true;
        else if(!allowed)object.visible=false;
        object.frustumCulled=false;
      }
      for(const entry of materials)sides.set(entry,entry.side);
    });
      cloth.setEntrance(1);cloth.setSculpture(1);cloth.setOptics(sampler,size,size,1);cloth.setDepthOptics(this.compact?null:sampler,camera.near,camera.far);
      this.atmosphere.setBackgroundDepthCapture(depthMode&&!this.compact);
      this.rendererHost!.renderer.render(this.scene,camera);
    }finally{
      try{this.atmosphere.setBackgroundDepthCapture(saved.depthMode);}finally{
      for(const [entry,side]of sides)if(entry.side!==side){entry.side=side;entry.needsUpdate=true;}
      objects.forEach(({object,visible,frustumCulled})=>{object.visible=visible;object.frustumCulled=frustumCulled;});
      cloth.background.value=saved.background;cloth.renderSize.value.copy(saved.renderSize);cloth.backgroundSize.value.copy(saved.backgroundSize);cloth.refraction.value=saved.refraction;
      cloth.depthBackground.value=saved.depth;cloth.depthRange.value.copy(saved.depthRange);cloth.depthReady.value=saved.depthReady;
      cloth.cssSize.value.copy(saved.cssSize);cloth.opticalProjection.value.copy(saved.projection);cloth.opticalExitPlane.value.copy(saved.plane);
      cloth.entrance.value=saved.entrance;cloth.sculpture.value=saved.sculpture;
      // A synchronous lost/dispose callback may already have cleared these
      // references. Cleanup must not resurrect its released capture textures.
      if(this.disposed||this.contextLost||capture!==this.refraction||this.rendererHost!.renderer.getContext().isContextLost()){
        cloth.setOptics(null,1,1,0);cloth.setDepthOptics(null,this.camera.near,this.camera.far);
      }
      }
    }
  }

  private createRefraction(){
    this.cloth.setOptics(null,1,1,0);this.cloth.setDepthOptics(null,this.camera.near,this.camera.far);this.refraction?.dispose();
    if(!this.rendererHost)return;
    this.refraction=new SpatialRefraction(this.rendererHost.renderer,this.scene,this.camera,{
      exclude:()=>[this.cloth],compact:this.compact,
      beforeCapture:()=>{
        this.atmosphere.setBackgroundCapture(this.clothBackgroundDepth(),this.refraction!.size.x/Math.max(1,this.viewportWidth));
      },
      afterCapture:()=>this.atmosphere.setBackgroundCapture(null),
      depthObjects:()=>this.compact?[]:[this.atmosphere],
      beforeDepthCapture:()=>this.atmosphere.setBackgroundDepthCapture(true),
      afterDepthCapture:()=>this.atmosphere.setBackgroundDepthCapture(false),
    });
  }
  private clothBackgroundDepth(){
    const m=this.cloth.matrixWorld.elements;
    // Conservative bounds include the authored folds and bounded input response.
    return m[14]-(Math.abs(m[2])*.9+Math.abs(m[6])*.9+Math.abs(m[10])*1.2)-.05;
  }
  private applyBudget(qualityOnly=false){
    if(!this.rendererHost)return;
    const level=this.budget.level,preset=this.compact?COMPACT_PRESET:DESKTOP_PRESET;
    // Keep MSAA on the bone edges. Only the sustained sub-15 Hz case
    // needs a smaller buffer. Pick the cap once for the whole budget step.
    const compactCap=this.budget.snapshot().frame.p50>67?.76:.85;
    const cap=this.compact&&level>0 ? compactCap : level>=2 ? 1.05 : preset.dprCap;
    const dprCap=Math.min(this.constrained?1:Infinity,cap);
    // Do not clear and reallocate an identical canvas on a budget step.
    if(this.bufferCap!==dprCap){
      this.bufferCap=dprCap;
      this.rendererHost.setPreset({...preset,dprCap});
    }
    this.options.stage.dataset.runtimeQuality=String(level);
    this.configureBloom();
    // Only the drawing buffer changes. Keep native slots and hit targets intact.
    if(!qualityOnly)this.resize();
    else this.bloom?.resize(this.viewportWidth,this.sceneFrame.height,this.rendererHost.renderer.getPixelRatio());
  }
  private cancelGrab(){
    const grab=this.grab;this.grab=undefined;
    if(grab?.active&&grab.element.hasPointerCapture(grab.id)){
      try{grab.element.releasePointerCapture(grab.id);}catch{/* The browser may already have cancelled it. */}
    }
    this.cloth.release();this.cloth.setHover(.5,.5,0);
  }
  private budgetInactive(){return document.hidden||!this.inView||this.paused||this.reduced||this.contextLost||this.restoring||this.detailOpen;}
  private updateMotionHold(){
    const held=this.paused||!this.inView||this.contextLost||this.restoring,now=frameLoop.now();
    if(held&&this.heldAt===null){this.heldAt=now;this.detailMotion.sample(now);}
    else if(!held&&this.heldAt!==null){this.detailMotion.delay(now-this.heldAt);this.heldAt=null;}
  }
  private releaseOptics(){this.cloth.setOptics(null,1,1,0);this.cloth.setDepthOptics(null,this.camera.near,this.camera.far);this.refraction?.setEnabled(false);}
  private onContextState=(state:"ready"|"lost")=>{
    if(this.disposed)return;
    if(state==="lost"){
      this.contextRevision++;this.contextLost=true;this.restoring=false;
      this.shaderAbort?.abort();
      this.updateMotionHold();
      this.stop();this.cancelGrab();this.budget.suspend(true,frameLoop.now());
      this.cloth.setOptics(null,1,1,0);this.cloth.setDepthOptics(null,this.camera.near,this.camera.far);this.refraction?.dispose();this.refraction=undefined;this.opticsWeight=0;
      // Discard targets while their context is lost. Once restored, deleting
      // the old framebuffer handles in the new context is INVALID_OPERATION.
      this.scene.environment=null;this.environment?.dispose();this.environment=undefined;
      this.bloom?.dispose();this.bloom=undefined;
      this.gallery?.clear();this.markWarm=false;
      this.options.stage.dataset.contextState="lost";this.options.onStatus("fallback");
    }else if(this.contextLost&&!this.restoring){void this.restoreContext();}
  };
  private async restoreContext(){
    if(!this.rendererHost||this.disposed)return;
    this.restoring=true;const revision=this.contextRevision;
    try{
      this.environment=createHeroStudio(this.rendererHost.renderer,this.compact);this.scene.environment=this.environment.texture;
      this.configureBloom();this.createRefraction();this.resize();
      let studioCompact=this.compact,warmed=false;
      // One in-flight recovery. A model attached during warmup invalidates only
      // that preparation, never publishes an unprepared replacement as ready.
      while(true){
        if(studioCompact!==this.compact){
          const old=this.environment;this.environment=createHeroStudio(this.rendererHost.renderer,this.compact);this.scene.environment=this.environment.texture;old?.dispose();studioCompact=this.compact;
        }
        const model=this.brandRevision,compact=this.compact,restoredBloom=this.bloom as SpatialBloom|undefined;
        warmed=await this.prepareShaders();
        if(this.disposed||revision!==this.contextRevision)return;
        if(model===this.brandRevision&&compact===this.compact&&restoredBloom===this.bloom)break;
      }
      this.contextLost=false;this.restoring=false;
      this.updateMotionHold();
      if(this.brand.children.length){this.brandReady=true;this.options.stage.dataset.brandReady="1";}
      this.resize();
      this.options.stage.dataset.contextState="ready";this.options.stage.dataset.shaderWarmup=warmed?"ready":"fallback";
      this.budget.suspend(this.budgetInactive(),frameLoop.now());
      this.options.onStatus(this.brandReady?"ready":"fallback");this.requestFrame();
    }catch{if(!this.disposed&&revision===this.contextRevision)this.fail();}
  }

  /** Local, bounded diagnostics. No telemetry, storage, user identifiers or network. */
  diagnostics(){
    const renderer=this.rendererHost?.renderer,optics=this.refraction?.snapshot();
    return {frames:{...this.metrics},clock:frameLoop.snapshot(),quality:this.budget.snapshot(),context:{lost:this.contextLost,restoring:this.restoring,revision:this.contextRevision},
      resources:{memory:renderer?{...renderer.info.memory}:null,programs:renderer?.info.programs?.length??0,brandMeshes:this.brand.children.length,bloom:!!this.bloom,optics:optics?{...optics,estimatedBytes:optics.colorBytes+optics.pixels*4+optics.depthColorBytes+optics.depthPixels*4}:null},
      opticsWeight:this.opticsWeight,profile:this.cloth.profile,brandReady:this.brandReady};
  }

  setWorld(index:number,visibleGames:readonly number[]=platformGames.map((_,i)=>i)) {
    if(this.disposed)return;
    const selected=visibleGames.includes(index)?index:visibleGames[0]??0;
    // Two filters can replace every project without changing the grid height.
    // ResizeObserver cannot see that swap, so rebind the actual article nodes.
    const replaced=visibleGames.length!==this.worldIndices.length||visibleGames.some((id,i)=>id!==this.worldIndices[i]);
    this.worldIndices=visibleGames;
    if(replaced&&this.gallery)this.resize();
    this.desiredAccent.set(WORLD_ACCENTS[selected]??WORLD_ACCENTS[0]);this.requestFrame();
  }
  setDetailOpen(open:boolean){
    if(this.detailOpen===open)return;
    this.detailOpen=open;
    if(open){
      const selected=this.options.stage.querySelector<HTMLElement>('.spatialGamePanel[data-selected="true"]')?.getBoundingClientRect();
      this.focusSide=selected&&selected.left+selected.width*.5<this.viewportWidth*.5?-1:1;
      this.cancelGrab();this.clearPointer();this.releaseOptics();
    }
    this.budget.suspend(this.budgetInactive(),frameLoop.now());
    this.gallery?.invalidate();
    if(!open)this.onScroll();
    this.requestFrame();
  }
  touchCloth(clientX?:number,clientY?:number) {
    if(this.disposed||this.contextLost||this.paused||this.reduced||this.detailOpen)return false;
    const box=this.clothSlot?.getBoundingClientRect();if(!box?.width||!box.height)return false;
    const u=clientX===undefined?.5:(clientX-box.left)/box.width,v=clientY===undefined?.5:1-(clientY-box.top)/box.height;
    if(clientX===undefined||frameLoop.now()-this.grabFinished>220)this.cloth.touch(u,v,this.elapsed);
    this.requestFrame();return true;
  }
  setOrbit(pose:OrbitPose, immediate=false) {
    if(this.disposed)return;
    this.orbit.set(pose,immediate||this.reduced||this.contextLost);
    this.requestFrame();
  }
  setCrownMetal(metal:boolean,immediate=false){
    this.crown.setMetal(metal,immediate);
    this.requestFrame();
  }
  crownHit(x:number,y:number){
    const rect=this.options.host.getBoundingClientRect();
    if(!rect.width||!rect.height||this.paused||this.reduced||!this.brandReady)return false;
    return this.crown.hit(new THREE.Vector2(2*(x-rect.left)/rect.width-1,1-2*(y-rect.top)/rect.height),this.camera);
  }
  strike(){
    if(this.disposed||this.paused||this.reduced||this.detailOpen||!this.brandReady||this.contextLost)return;
    this.struckAt=this.elapsed;this.requestFrame();
  }
  syncScroll(){if(this.disposed)return;this.resize();this.progress=this.journey.snap(this.desiredProgress);this.requestFrame();}
  setDetailFocus(focused:boolean){
    if(this.detailFocus===focused)return;
    this.detailFocus=focused;
    if(this.paused||this.reduced||!this.inView||this.contextLost||this.restoring)this.detailMotion.rebase([focused?1:0]);
    else this.detailMotion.moveTo([focused?1:0],focused?SPATIAL_TIMING.open:SPATIAL_TIMING.close,frameLoop.now());
    this.requestFrame();
  }
  setPaused(paused:boolean){
    if(this.paused===paused)return;
    if(paused){this.cancelGrab();this.struckAt=-Infinity;}
    this.paused=paused;
    this.updateMotionHold();this.budget.suspend(this.budgetInactive(),frameLoop.now());
    this.gallery?.invalidate();
    if(paused)this.cloth.resetInteraction();else this.onScroll();
    this.stop();this.requestFrame();
  }

  private installObservers(){
    this.resizeObserver=new ResizeObserver(()=>this.resize());
    this.resizeObserver.observe(this.options.host);this.resizeObserver.observe(this.options.stage);
    if(this.options.host.parentElement)this.resizeObserver.observe(this.options.host.parentElement);
    for(const selector of [".spatialBrandSlot",".spatialClothControl",".spatialGameGrid",".spatialOcean"]){
      const element=this.options.stage.querySelector(selector);if(element)this.resizeObserver.observe(element);
    }
    this.intersectionObserver=new IntersectionObserver(([entry])=>{this.inView=entry.isIntersecting;this.updateMotionHold();this.budget.suspend(this.budgetInactive(),frameLoop.now());if(this.inView)this.requestFrame();else{this.cancelGrab();this.releaseOptics();this.stop();}});
    this.intersectionObserver.observe(this.options.stage);
    this.preferenceObserver=new MutationObserver(this.onPreferenceChange);
    this.preferenceObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-reduced-motion"]});
    this.motionQuery.addEventListener("change",this.onPreferenceChange);this.compactQuery.addEventListener("change",this.onPreferenceChange);
    window.addEventListener("scroll",this.onScroll,{passive:true});window.addEventListener("resize",this.onViewportResize,{passive:true});
    window.addEventListener("pointerdown",this.onGrabStart);window.addEventListener("pointerup",this.onGrabEnd);window.addEventListener("pointercancel",this.onGrabEnd);
    document.documentElement.addEventListener("pointerleave",this.clearPointer);
    window.addEventListener("lostpointercapture",this.onGrabEnd);
    window.addEventListener("blur",this.onBlur);
    this.pointerQuery.addEventListener("change",this.clearPointer);
    window.addEventListener("pointermove",this.onPointer,{passive:false});document.addEventListener("visibilitychange",this.onVisibility);
    if(this.gallery)window.addEventListener("spatialcasehandoff",this.onCaseHandoff);
    this.detachTilt=observeTiltFrame(()=>{
      if(this.brandReady&&!this.budgetInactive())this.requestFrame();
    });
    window.addEventListener(DAYLIGHT_FRAME,this.refreshExposure);
  }
  // iOS changes innerHeight repeatedly when the toolbar moves. Geometry is
  // based on svh. ResizeObserver owns genuine host and section size changes.
  private onViewportResize=()=>{
    if(!this.compact||this.viewportWidth!==this.options.host.clientWidth||this.viewportHeight!==this.options.host.clientHeight)this.resize();
  };
  private resize=()=>{
    if(this.disposed||!this.rendererHost)return;
    const width=this.options.host.clientWidth,height=this.options.host.clientHeight;
    const turned=width!==this.viewportWidth && (width>height)!==(this.viewportWidth>this.viewportHeight);
    const previous=turned&&matchMedia("(any-pointer: coarse)").matches&&!this.gallery&&!this.detailOpen&&this.inView&&
      !document.querySelector("dialog[open]")?this.journeyStops:undefined;
    this.viewportWidth=width;this.viewportHeight=height;
    const box=this.options.stage.getBoundingClientRect();
    this.sceneFrame.resize(this.options.stage,this.options.host,box.height,this.reduced);
    this.rendererHost.resize(this.viewportWidth,this.sceneFrame.height);
    this.bloom?.resize(this.viewportWidth,this.sceneFrame.height,this.rendererHost.renderer.getPixelRatio());
    this.camera.aspect=this.viewportWidth/Math.max(1,this.viewportHeight);this.camera.updateProjectionMatrix();
    // Attach the hidden placeholder planes before prepareSceneShaders().
    // Otherwise the first visible work links a new program and forces a
    // synchronous GPU round trip in the middle of the steel passage.
    // Uploads and projection still wait for brandReady and proximity.
    this.gallery?.layout(this.viewportWidth,this.viewportHeight,this.compact,this.reduced);
    this.stageTop=box.top+window.scrollY;
    // Duration of the camera rail is independent of the static links below LAB.
    this.studioBridge=this.options.stage.querySelector<HTMLElement>(".bcStudioBridge")??undefined;
    this.studioTarget=this.studioBridge?.querySelector<HTMLElement>(".bcPortalPapers")??undefined;
    const bridge=this.studioBridge?.getBoundingClientRect();
    const lab=this.studioBridge?.querySelector(".spatialMaterial")?.getBoundingClientRect();
    // Measure the unpinned LAB section. Resizing in the middle of a print
    // must not move the camera marks or the fixed frame at the aperture.
    const pinOffset=bridge&&lab?lab.top-bridge.top:0;
    this.studioRange=bridge&&lab?bridge.height-lab.height:0;
    this.stageHeight=box.height+this.viewportHeight-this.studioRange;
    this.outro=this.options.stage.parentElement?.querySelector<HTMLElement>("#spatial-outro")??undefined;
    this.finishHeight=Math.max(1,this.outro?.offsetHeight??1);
    const slot=this.options.stage.querySelector(".spatialBrandSlot")?.getBoundingClientRect();
    if(slot)this.brandSlot={x:slot.left+slot.width/2,pageY:slot.top+window.scrollY+slot.height/2,width:slot.width,height:slot.height};
    this.clothSlot=this.options.stage.querySelector<HTMLElement>(".spatialClothControl")??undefined;
    const hero=this.options.stage.querySelector(".spatialHero")?.getBoundingClientRect();
    if(hero)this.heroHeight=hero.height;
    const heading=this.options.stage.querySelector("#spatial-worlds")?.getBoundingClientRect();
    const about=this.options.stage.querySelector(".spatialIntro")?.getBoundingClientRect();
    const material=this.options.stage.querySelector(".spatialMaterial")?.getBoundingClientRect();
    const transition=this.options.stage.querySelector(".spatialTransition")?.getBoundingClientRect();
    const cloth=this.clothSlot?.getBoundingClientRect();
    this.clothAfter=cloth?cloth.top-pinOffset+window.scrollY-this.viewportHeight-1:0;
    const span=Math.max(1,this.stageHeight-this.viewportHeight);
    const at=(y:number)=>Math.max(0,Math.min(.98,(y+window.scrollY-this.stageTop)/span));
    // The first sea pose stays at the gate. Keep three reversible wave
    // intervals and reserve the last third for the dive into LAB, even when
    // search filters change or the catalog grows.
    const crossings = this.gallery
      ? [...this.options.stage.querySelectorAll<HTMLElement>(".spatialGamePanel")].map(element => {
          const panel = element.getBoundingClientRect();
          return at(panel.top + (panel.height - this.viewportHeight) * .5);
        })
      : heading ? [0, .22, .44, .66].map(t => at(heading.top + heading.height * t)) : [];
    if(hero&&heading&&crossings.length&&material)this.journeyStops={
      about:about?at(about.top+about.height*.5-this.viewportHeight*.5):undefined,
      inspectionEnd:at(heading.top-hero.height),
      intro:at(heading.top-this.viewportHeight*.35),
      projects:crossings,
      exit:at((transition??material).top-this.viewportHeight*.18),
      lab:at(cloth?cloth.top-pinOffset+cloth.height*.5-this.viewportHeight*.5:material.top-this.viewportHeight*.18),
    };
    const pose=previous&&this.journeyStops&&rotatedProgress(this.desiredProgress,previous,this.journeyStops);
    if(pose!==undefined)window.scrollTo({top:this.stageTop+pose*span,behavior:"instant"});
    this.fitBrand();this.onScroll();
    if(pose!==undefined)this.progress=this.journey.snap(this.desiredProgress);
  };
  private fitBrand(){
    const journey=spatialAxisJourney({compact:this.compact,width:this.viewportWidth,height:this.viewportHeight,
      slot:{x:this.brandSlot.x,y:this.brandSlot.pageY-this.stageTop,width:this.brandSlot.width,height:this.brandSlot.height},stops:this.journeyStops});
    const stops=this.journeyStops;
    const frames=stops?installationFrames(journey.frames,stops,journey.axisHeight,this.camera.aspect,
      this.viewportHeight,this.compact,this.reduced):journey.frames;
    this.flightPath=stops?.inspectionEnd&&!this.reduced&&stops.projects.length
      ?flightPath(this.camera,frames,this.compact?(this.viewportHeight<=520?.9:1.8):0)
      :undefined;
    this.cameraRig=this.flightPath?undefined:new CameraRig(this.camera,frames,true);
    const mount=sculptureMount(journey.axisHeight);
    this.atmosphereOrigin.set(mount.x,mount.y,studioZ);
    this.flight.mount(mount.x,mount.y);
    this.brand.scale.setScalar(journey.axisHeight/4.2);this.brand.position.copy(this.atmosphereOrigin);
    this.axisHeight=journey.axisHeight;
    this.anatomyLight.position.set(-this.axisHeight*.1,this.axisHeight*.285,5.5);
    this.anatomyLight.target.position.set(-.1,this.axisHeight*.275,.5);
    this.atmosphere.setAxisHeight(journey.axisHeight);
  }
  private outro?:HTMLElement;
  private finishHeight=1;
  private finishProgress=-1;
  private onScroll=()=>{
    // Native dialog scroll locking must never rewind the sculpture timeline.
    if(this.detailOpen)return;
    const heroTravel=Math.max(0,window.scrollY-this.stageTop);
    const heroOpacity=1-THREE.MathUtils.smoothstep(heroTravel,this.heroHeight*.03,this.heroHeight*.235);
    if(heroOpacity!==this.heroAlpha){
      this.heroAlpha=heroOpacity;
      this.options.stage.style.setProperty("--spatial-hero-ui-opacity",String(heroOpacity));
      const hidden=heroOpacity===0?"1":"0";
      if(this.options.stage.dataset.heroUiHidden!==hidden)this.options.stage.dataset.heroUiHidden=hidden;
    }
    // The footer follows native document travel, outside the camera rail.
    const visible=heroTravel+2*this.viewportHeight-this.stageHeight-this.studioRange;
    const finish=this.reduced?1:THREE.MathUtils.smoothstep(visible,0,this.finishHeight);
    if(!this.paused&&finish!==this.finishProgress){
      this.finishProgress=finish;
      this.outro?.style.setProperty("--settle",String(finish));
    }
    this.desiredProgress=spatialProgress(window.scrollY,this.stageTop,this.stageHeight,this.viewportHeight);
    this.requestFrame();
  };
  private onBlur=()=>{
    this.cancelGrab();
    this.clearPointer();
  };
  private clearPointer=()=>{
    this.gallery?.clearPointer();
    this.desiredPointer.x=this.desiredPointer.y=0;
    this.cloth.setHover(.5,.5,0);
    this.requestFrame();
  };
  private touchSea(event:PointerEvent,down:boolean){
    const ocean=this.flight.ocean;
    if(!ocean.surface.visible||!event.isPrimary||
      (event.target instanceof Element&&event.target.closest("a,button,input,.spatialPanelSurface,.platHeader,.spatialClothControl")))return;
    const box=this.options.host.getBoundingClientRect();
    const x=2*(event.clientX-box.left)/box.width-1,y=1-2*(event.clientY-box.top)/box.height;
    if(Math.abs(x)<=1&&Math.abs(y)<=1&&ocean.contact(this.camera,x,y,down,event.buttons!==0))this.requestFrame();
  }
  private onPointer=(event:PointerEvent)=>{
    if(this.disposed||this.contextLost||this.reduced||this.paused||this.detailOpen)return;
    if(this.grab?.id===event.pointerId){
      const g=this.grab,dx=event.clientX-g.x,dy=event.clientY-g.y;
      const intent=labGesture(dx,dy);
      if(!g.active&&intent==="scroll"){this.cancelGrab();this.requestFrame();return;}
      if(!g.active&&intent==="drag"){
        try{g.element.setPointerCapture(event.pointerId);}catch{this.cancelGrab();return;}
        g.active=true;
      }
      if(g.active){
        const b=g.element.getBoundingClientRect();
        this.cloth.grab(g.u,g.v,dx/b.width,-dy/b.height);
        this.cloth.setHover(g.u+dx/b.width,g.v-dy/b.height,1);
        this.requestFrame();return;
      }
    }
    this.touchSea(event,false);
    if(!this.pointerQuery.matches||event.pointerType!=="mouse")return;
    const cloth=event.target instanceof Element&&event.target.closest(".spatialClothControl");
    if(cloth){
      const box=cloth.getBoundingClientRect();
      this.cloth.setHover((event.clientX-box.left)/box.width,1-(event.clientY-box.top)/box.height,1);
      this.desiredPointer.x=this.desiredPointer.y=0;this.requestFrame();return;
    }
    this.cloth.setHover(.5,.5,0);
    if(event.target instanceof Element)this.gallery?.pointer(event);
    if(this.compact||!this.viewportWidth||!this.viewportHeight)return;
    this.desiredPointer.x=(THREE.MathUtils.clamp(event.clientX/this.viewportWidth,0,1)-.5)*.85;
    this.desiredPointer.y=(THREE.MathUtils.clamp(event.clientY/this.viewportHeight,0,1)-.5)*.65;this.requestFrame();
  };
  private onGrabStart=(event:PointerEvent)=>{
    if(this.contextLost||this.paused||this.reduced||this.detailOpen||event.button!==0||!event.isPrimary||this.grab)return;
    // Keep both edges available to native back/forward gestures.
    if(event.pointerType==="touch"&&(event.clientX<24||event.clientX>window.innerWidth-24))return;
    this.touchSea(event,true);
    const element=event.target instanceof Element&&event.target.closest<HTMLElement>(".spatialClothControl");
    if(!element)return;
    const b=element.getBoundingClientRect();
    this.grab={id:event.pointerId,x:event.clientX,y:event.clientY,u:(event.clientX-b.left)/b.width,v:1-(event.clientY-b.top)/b.height,active:false,element};
    this.cloth.setHover(this.grab.u,this.grab.v,1);
    this.requestFrame();
  };
  private onGrabEnd=(event:PointerEvent)=>{
    if(this.grab?.id!==event.pointerId)return;
    if(this.grab.active){
      this.grabFinished=frameLoop.now();
      if(event.type==="pointerup"){
        const b=this.grab.element.getBoundingClientRect();
        this.cloth.touch((event.clientX-b.left)/b.width,1-(event.clientY-b.top)/b.height,this.elapsed);
      }
    }
    this.cancelGrab();this.requestFrame();
  };
  private onPreferenceChange=()=>{
    this.shaderAbort?.abort();
    const compact=this.compactQuery.matches,changed=compact!==this.compact;
    this.cancelGrab();
    if(changed)this.budget=this.newBudget();
    this.compact=compact;this.reduced=prefersStaticPlatform(this.motionQuery);if(this.reduced)this.struckAt=-Infinity;this.clearPointer();
    if(this.reduced)this.orbit.set(homeOrbit(),true);
    if(compact||this.reduced)this.pointer.x=this.pointer.y=0;
    this.atmosphere.setQuality(compact,this.reduced);
    this.cloth.setQuality(compact,this.reduced);
    this.faceLight.intensity=compact?1.05:.82;this.edgeLight.intensity=compact?2.65:2.4;
    this.cloth.setHover(.5,.5,0);
    if(changed&&this.rendererHost&&!this.contextLost){
      const previous=this.environment;
      this.environment=createHeroStudio(this.rendererHost.renderer,compact);this.scene.environment=this.environment.texture;
      previous?.dispose();
    }
    this.budget.suspend(this.budgetInactive(),frameLoop.now());
    this.applyBudget();if(changed)void this.loadBrand();
  };
  private refreshExposure=()=>{
    // The intro renders the moving light itself. Only update the covered,
    // stationary second canvas at the stops so it is ready for the reveal.
    const amount=daylight();
    if(this.paused&&amount>0&&amount<1&&this.options.host.closest("[inert]"))return;
    this.requestFrame();
  };
  private onCaseHandoff=()=>{this.gallery?.invalidate();this.requestFrame();};
  private onVisibility=()=>{
    this.budget.suspend(this.budgetInactive(),frameLoop.now());
    if(document.hidden){this.clearPointer();this.cancelGrab();this.releaseOptics();this.stop();}else this.requestFrame();
  };
  private stop(){
    this.idlePending=false;this.resting=false;
    frameLoop.cancel(this.frame);this.frame=0;this.lastFrame=0;
  }
  private requestFrame=()=>{
    this.idlePending=false;
    if(!this.disposed&&!this.contextLost&&!this.frame&&this.inView&&!document.hidden)this.frame=frameLoop.request(this.tick,"spatial-scene");
  };

  private tick=(now:number)=>{
    this.frame=0;if(this.disposed||this.contextLost||!this.inView||document.hidden||!this.rendererHost)return;
    // Compare presentation timestamps, not a timeout followed by a second
    // wait for RAF. A native 30 Hz display must not step down to 15 Hz.
    // Input clears idlePending immediately, including on an already queued RAF.
    if(this.idlePending && now-this.lastFrame<(this.compact?30.5:23)){
      this.frame=frameLoop.request(this.tick,"spatial-idle");
      return;
    }
    this.idlePending=false;
    const cpuStart=performance.now();
    const delta=this.lastFrame?now-this.lastFrame:16.67;
    this.lastFrame=now;
    // A deliberate idle wait is never evidence of GPU pressure.
    const quality=this.resting?null:this.budget.sample(delta,now);
    this.resting=false;
    if(quality)this.applyBudget(true);
    const staticScene=this.reduced||this.paused,blend=staticScene?1:-Math.expm1(-Math.max(0,delta)/180);
    if(!staticScene)this.elapsed+=Math.min(delta,100)/1000;
    if(!this.detailOpen&&!this.paused){
      this.progress=this.reduced?this.journey.snap(this.desiredProgress):
        this.journey.follow(this.desiredProgress,delta,this.stageHeight-this.viewportHeight);
    }
    if(!staticScene&&!this.detailOpen&&Math.abs(this.progress-this.desiredProgress)*this.stageHeight<.025)
      this.progress=this.journey.snap(this.desiredProgress);
    if(this.reduced)this.detailMotion.rebase([this.detailFocus?1:0]);else if(!this.paused)this.detailMotion.sample(now);
    this.detail=this.detailMotion.value[0];
    // Snap the last subpixel of travel so stationary input stays cacheable.
    if(!staticScene){
      const pointerBlend=-Math.expm1(-Math.max(0,delta)/135);
      const dx=this.desiredPointer.x-this.pointer.x,dy=this.desiredPointer.y-this.pointer.y;
      this.pointer.x=Math.abs(dx)<1e-5?this.desiredPointer.x:this.pointer.x+dx*pointerBlend;
      this.pointer.y=Math.abs(dy)<1e-5?this.desiredPointer.y:this.pointer.y+dy*pointerBlend;
    }
    if(!this.detailOpen){
      const palette=spatialWorldBlend(this.progress,this.journeyStops,this.gallery ? this.worldIndices : ALL_WORLD_INDICES);
      this.desiredAccent.set(WORLD_ACCENTS[palette.from]??WORLD_ACCENTS[0]);
      this.paletteTarget.set(WORLD_ACCENTS[palette.to]??WORLD_ACCENTS[0]);
      this.desiredAccent.lerp(this.paletteTarget,palette.mix);
    }
    // The world palette already has a quintic ease on the rail. A second
    // time filter made the illumination depend on the direction of approach.
    this.accent.lerp(this.desiredAccent,this.detailOpen?blend:1);
    this.accentLight.color.copy(this.accent);
    // Reduced motion shows three fixed views, with no pan, roll or zoom.
    const stops=this.journeyStops;
    const pose=this.reduced&&stops
      ?this.progress<stops.projects[0]*.59?0:this.progress<stops.exit?stops.projects[0]:1
      :this.progress;
    const snapshot={...INITIAL_SCROLL_SNAPSHOT,progress:pose,viewportWidth:this.viewportWidth,viewportHeight:this.viewportHeight,reducedMotion:this.reduced};
    // Resolve the authored scroll path before adding the home-only camera offset.
    if(this.flightPath)this.flightPath(pose);
    else this.cameraRig!.update(snapshot,{x:0,y:0},0);
    if(!this.compact&&!this.reduced&&this.camera.position.z>studioZ){
      // Converge the pointer at the head, in studio-local coordinates.
      this.camera.position.z-=studioZ;
      const fade=THREE.MathUtils.smoothstep(this.camera.position.z,.8,5);
      applySculptureParallax(this.camera,{x:this.pointer.x*fade,y:this.pointer.y*fade},this.progress,this.journeyStops);
      this.camera.position.z+=studioZ;
    }
    if(this.detail>0&&!this.reduced){
      this.camera.translateX(this.focusSide*(this.compact?.55:1.15)*this.detail);
      this.camera.translateZ(-(this.compact?1.1:2)*this.detail);
    }
    if(!this.reduced&&this.journeyStops){
      const {exit,projects,lab}=this.journeyStops;
      const last=projects[projects.length-1];
      this.camera.rotateZ(flightRoll(this.progress,last,exit,lab));
    }
    // Freeze the last presented viewpoint behind a detail or during pause.
    // Both camera paths restore the original projection on every frame.
    if(this.reduced)this.tilt.x=this.tilt.y=0;
    else if(!this.paused&&!this.detailOpen){
      const input=getTilt();
      this.tilt.x=input.x;this.tilt.y=input.y;
    }
    applyWindowParallax(this.camera,this.tilt);
    this.camera.updateMatrixWorld();
    this.updateObjects(staticScene?0:delta);
    // The poster owns the screen until the GLB and shaders are ready. loadBrand
    // requests the first visible frame, even if the page is paused or reduced.
    if(!this.brandReady){this.lastFrame=0;return;}
    if(this.cloth.visible){
      this.cloth.updateWorldMatrix(true,false);
      this.cloth.setOpticalBackgroundDepth(studioZ-68.6);
    }else this.cloth.setOpticalBackgroundDepth(null);
    if(!this.detailOpen){
      const scroll=window.scrollY;
      if(!staticScene){
        // Upload the existing textures one at a time, before they enter the
        // viewport. No extra draw, video or texture copy at a chapter change.
        const renderer=this.rendererHost.renderer;
        if(!this.markWarm&&scroll>=this.clothAfter-this.viewportHeight*.74){
          renderer.initTexture(this.cloth.mark.value);
          this.markWarm=true;
        }else this.gallery?.prepareNext(scroll,renderer);
      }
      this.gallery?.update(this.camera,this.paused?scroll:this.stageTop+this.progress*(this.stageHeight-this.viewportHeight),scroll,this.reduced,this.brandReady);
    }
    if(this.gallery){
      // Scale about the optical centre to keep preview covers in front of the waves.
      this.exhibits.scale.setScalar(.06);
      this.exhibits.position.copy(this.camera.position).multiplyScalar(.94);
      this.gallery.syncHandoff();
    }
    const opticsTarget=!this.reduced&&!this.constrained&&!this.detailOpen&&this.budget.level===0&&!this.refraction?.snapshot().failed?1:0;
    if(this.reduced||this.constrained)this.opticsWeight=0;
    else this.opticsWeight+=(opticsTarget-this.opticsWeight)*-Math.expm1(-Math.max(0,delta)/180);
    if(this.cloth.visible)this.opticsLastSeen=now;
    try{this.renderFrame(now);}catch{
      if(this.bloom){
        this.bloom.dispose();this.bloom=undefined;
        try{this.renderFrame(now);}catch{this.fail();return;}
      }else{this.fail();return;}
    }
    this.metrics.frames++;this.metrics.frameMs=delta;this.metrics.cpuMs=performance.now()-cpuStart;
    if(staticScene||(this.detailOpen&&!this.detailMotion.active)){this.lastFrame=0;return;}
    // Wake from idle immediately on a contact. Keep the full cadence while a
    // gesture, travelling impulse or spring return is in progress.
    const settledPointer = this.compact || (this.pointer.x === this.desiredPointer.x && this.pointer.y === this.desiredPointer.y);
    if(settledPointer&&!this.orbit.moving&&!this.crown.moving&&!this.flight.ocean.responding&&this.elapsed-this.struckAt>1.1&&!this.frame&&!(this.cloth.visible&&(this.grab||this.cloth.responding))&&!this.detailMotion.active&&
      this.progress===this.desiredProgress&&!this.options.stage.closest("[data-case-chrome-held]")){
      this.resting=true;
      this.idlePending=true;
      this.frame=frameLoop.request(this.tick,"spatial-idle");
    }else this.requestFrame();
  };
  /** The one complete render boundary: capture + final scene/composer. */
  private renderFrame(now=frameLoop.now()){
    this.sceneFrame.begin(this.camera);
    try{this.drawScene(now);}finally{this.sceneFrame.end(this.camera);}
  }
  private drawScene(now:number){
    const renderer=this.rendererHost!.renderer;renderer.info.reset();
    if(this.bloom)this.bloom.getTargetSize(this.renderSize);else renderer.getDrawingBufferSize(this.renderSize);
    const capture=this.refraction,active=this.cloth.visible&&this.opticsWeight>.005&&!this.reduced;
    // No refraction target exists above LAB. Avoid resetting its uniforms
    // every frame, but release the last capture when leaving the sheet.
    if(capture&&(this.cloth.visible||this.opticsLastSeen!==-Infinity)){
      capture.resize(this.viewportWidth,this.sceneFrame.height,this.renderSize.x/Math.max(1,this.viewportWidth),this.compact);
      const hold=active||(!this.reduced&&!this.constrained&&this.budget.level===0&&now-this.opticsLastSeen<1000);
      this.cloth.setOptics(null,this.renderSize.x,this.renderSize.y,0);
      this.cloth.setDepthOptics(null,this.camera.near,this.camera.far);
      capture.setEnabled(hold);
      if(!hold&&!this.cloth.visible)this.opticsLastSeen=-Infinity;
      if(active&&capture.render()){
        this.cloth.setOptics(capture.texture,this.renderSize.x,this.renderSize.y,this.opticsWeight*(.5+.5*this.cloth.sculpture.value));
        this.cloth.setDepthOptics(capture.depthTexture,this.camera.near,this.camera.far);
      }
    }
    if(this.bloom)this.bloom.render();else renderer.render(this.scene,this.camera);
    this.metrics.drawCalls=renderer.info.render.calls;this.metrics.triangles=renderer.info.render.triangles;this.metrics.points=renderer.info.render.points;
  }
  private updateObjects(delta:number){
    const p=this.progress,t=this.elapsed;
    this.brand.visible=this.brandReady&&this.camera.position.z>studioZ-5;
    // Keep a constant optical depth for the distant static full-length view.
    // The ordinary flight, gallery and LAB use the original fog unchanged.
    if(this.scene.fog instanceof THREE.FogExp2)
      this.scene.fog.density=this.reduced && this.brand.visible ? .48/stillDepth(this.axisHeight) : .026;
    const choreography=spatialChoreography(p,this.journeyStops),lab=choreography.departure;
    const passage=p/Math.max(.001,this.journeyStops?.projects[0]??.2);
    const turn=this.reduced?0:THREE.MathUtils.smoothstep(passage,0,.78);
    const tilt=.075*(1-turn);
    const inspection=this.journeyStops?.inspectionEnd??.12;
    const yaw=spatialAxisTurn(p,inspection,this.reduced);
    this.brand.rotation.set(0,yaw,tilt,"ZYX");
    // Rotate about the head, not the centre of the long spine.
    const mount=this.atmosphereOrigin;
    // Centre the projecting thoracic curve when it turns broadside.
    // Both ends stay on the existing head and terminal-vertebra marks.
    const down=p/Math.max(.001,inspection);
    const curve=this.reduced?0:THREE.MathUtils.smoothstep(down,.23,.47)*(1-THREE.MathUtils.smoothstep(down,.58,.92));
    this.brand.position.copy(mount);
    this.brand.position.x+=this.axisHeight*(.34*Math.sin(tilt)-.027*curve*Math.sin(yaw));
    if(!this.reduced)this.orbit.apply(this.camera,this.brand,mount,this.axisHeight,down,delta);
    const age=t-this.struckAt;
    const wave=!this.reduced&&age<1.1&&passage<.68?age/1.1:-1;
    const pulse=wave<0?0:Math.sin(Math.PI*Math.pow(wave,.66))**2;
    const sun=daylight();
    this.crown.update(delta,down,this.rendererHost!.renderer.getPixelRatio(),this.reduced,sun);
    this.flight.setDaylight(sun);
    this.flight.update(this.camera,this.reduced?0:t,wave,this.detail,p,this.journeyStops?.projects,this.reduced,this.compact);
    this.options.stage.toggleAttribute("data-open-sea",this.flight.basin.visible&&this.camera.position.z<studioZ-5);
    this.bloom?.setLabPresence(lab);
    const opening=this.compact?1-THREE.MathUtils.smoothstep(p,0,spatialArrivalEnd(this.journeyStops)):0;
    const portrait=1-choreography.arrival;
    this.keyLight.position.set(-5-2*portrait,8-2*portrait,5-portrait);
    this.keyLight.intensity=3.05+opening*1.2+portrait*1.4-lab*.85;
    this.faceLight.intensity=((this.compact?1.05:.82)+opening*.55)*(1-lab*.35);
    // The narrow tip turns out of the side light. Let the existing fill
    // catch its front bevel just before the lens passes it.
    if(this.brand.visible&&!this.reduced)
      this.faceLight.intensity+=.65*THREE.MathUtils.smoothstep(passage,.42,.55);
    this.edgeLight.intensity=((this.compact?2.65:2.4)+opening*.45+portrait*.9)*(1-lab*.25);
    this.anatomyLight.intensity=(this.compact?55:40)*(1+portrait*.65)*(1-lab)+(this.compact?95:75)*lab;
    this.anatomyLight.position.set(-this.axisHeight*.1,this.axisHeight*.285,5.5);
    this.anatomyLight.target.position.set(-.1,this.axisHeight*.275,.5);
    const galleryPresence=this.journeyStops?THREE.MathUtils.smoothstep(p,this.journeyStops.intro*.6,this.journeyStops.intro*1.05):THREE.MathUtils.smoothstep(p,.08,.2);
    const spineT=THREE.MathUtils.clamp((.26986-(this.camera.position.y-mount.y)/this.axisHeight)/.76973,0,1);
    const spineX=this.brand.position.x+this.axisHeight*.02167*Math.sin(spineT*Math.PI*2)*Math.sin(spineT*Math.PI)**2;
    // Rake a single soft-edged pool of light across the sculpture. Keep
    // the throw proportional to the model, including the larger desktop cast.
    const scale=this.axisHeight/18.33;
    const head=1-THREE.MathUtils.smoothstep(spineT,0,.22);
    const phase=this.reduced?0:Math.sin(t*.64);
    const wash=this.spineLight;
    const aim=this.camera.position.y+scale*(head*.83-.19);
    wash.position.set(spineX+scale*(4.12+phase*1.06),aim+scale*3.45,scale*4.1);
    wash.target.position.set(spineX+scale*(.36*phase+head*.51),aim+scale*phase*.51,scale*(head*1.4+.2));
    wash.distance=14*scale;
    wash.angle=.237+.103*head;
    this.edgeLight.color.set(0xb39ae8).lerp(this.accent,.22*galleryPresence);
    const side=1-THREE.MathUtils.smoothstep(passage,.59,1);
    // The long, fully static portrait keeps its original even fill.
    wash.intensity=this.reduced?0:scale*scale*side*(895-373*head);
    if(side>0){
      this.keyLight.position.x-=(2.4+phase*1.4)*side;
      this.keyLight.position.z-=(1.3+.7*phase)*side;
      this.keyLight.intensity+=(1.9+phase*.62+pulse*4)*side;
      this.faceLight.intensity*=1-.67*side;
      this.edgeLight.intensity+=(4.1+5*pulse)*side;
      this.anatomyLight.position.x+=(-1.1+Math.max(wave,0)*6)*side;
      this.anatomyLight.position.y-=Math.max(wave,0)*2.8*side;
      this.anatomyLight.intensity*=1+(.5+pulse*3.4)*side;
      if(!this.reduced)this.keyLight.intensity*=1-.21*side;
    }
    this.keyLight.color.set(0xe3e8e9).lerp(this.warmKey,sun*.68);
    this.edgeLight.color.lerp(this.paleEdge,sun*.64);
    this.keyLight.intensity*=1+.24*sun;
    this.faceLight.intensity+=.28*sun;
    this.accentLight.intensity=5+120*pulse;
    this.anatomyLight.position.add(mount);
    this.anatomyLight.target.position.add(mount);
    this.spineLight.position.z+=studioZ;
    this.spineLight.target.position.z+=studioZ;
    this.atmosphere.setChoreography(choreography.arrival,lab);
    const atmosphereDpr=Math.min(this.bloom?1.25:Infinity,this.rendererHost!.renderer.getPixelRatio());
    // Leave airborne light in the studio. At the actual aperture the
    // particles have already faded out, including on a reverse crossing.
    const presence=THREE.MathUtils.smoothstep(this.camera.position.z-studioZ,-2,6);
    if(presence>0)this.atmosphere.update(t,p,this.detail,this.pointer,this.atmosphereOrigin,atmosphereDpr,this.accent,0,presence);
    else this.atmosphere.visible=false;
    this.accentLight.position.set(2+mount.x,this.camera.position.y+2,studioZ+4);
    // Outside LAB there is no second pose or background copy of this mesh.
    const sheet=window.scrollY>=this.clothAfter&&this.brandReady&&!this.detailOpen
      ?this.clothSlot?.getBoundingClientRect():undefined;
    const host=sheet&&this.options.host.getBoundingClientRect();
    const surface=sheet&&host&&labSurface(sheet,host,this.viewportHeight);
    const transfer=this.reduced||this.paused?0:Number(this.studioBridge?.dataset.transfer||0);
    if(!sheet||!surface||sheet.bottom<=58||transfer>=.93){
      if(this.cloth.visible){this.cancelGrab();this.cloth.resetInteraction();}
      this.cloth.visible=false;return;
    }
    this.cloth.visible=true;
    const imprint=exposureAt(transfer);
    this.cloth.transfer.value=imprint.print;
    if(this.studioTarget && host && !this.reduced) {
      const image=this.studioTarget.querySelector<HTMLImageElement>('[data-layer="0"] img');
      if(image)this.cloth.setPrint(image);
      if(transfer>0) {
        const target=this.studioTarget.getBoundingClientRect(),blend=imprint.shape;
        surface.x+=(target.left-host.left+target.width*.5-surface.x)*blend;
        surface.y+=(target.top-host.top+target.height*.5-surface.y)*blend;
        surface.width+=(target.width-surface.width)*blend;
        surface.height+=(target.height-surface.height)*blend;
      }
    }
    const advance=this.viewportHeight-sheet.top;
    const rollIn=this.reduced?1:THREE.MathUtils.smoothstep(advance,0,Math.min(sheet.height*.38,this.viewportHeight*.17));
    this.cloth.material.opacity=imprint.metal*rollIn*THREE.MathUtils.smoothstep(sheet.bottom,58,126);
    // Keep LAB in front of the enclosing wall. The button and metal share
    // one camera-facing local plane even during the diagonal approach.
    const depth=LAB_PLANE_DEPTH, unit=this.viewportHeight/(2*depth*Math.tan(this.camera.fov*Math.PI/360));
    // Map the HTML control through the displaced principal point. The cloth
    // folds retain true depth while the flat print lands in its native slot.
    const lens=this.camera.projectionMatrix.elements;
    const position=this.cloth.position.set((surface.x-this.viewportWidth*.5)/unit+depth*lens[8]/lens[0],
      (this.viewportHeight*.5-surface.y)/unit+depth*lens[9]/lens[5],-depth)
      .applyQuaternion(this.camera.quaternion).add(this.camera.position);
    this.cloth.scale.set(surface.width/unit,surface.height/unit,surface.width/unit*.68);
    // Unroll the actual LAB sheet only as its leading edge enters the window.
    const unroll=this.reduced?1:THREE.MathUtils.smoothstep(advance,0,Math.min(sheet.height*.64,this.viewportHeight*.26));
    this.cloth.setEntrance(.18+.82*unroll);
    if(!this.paused)this.cloth.descent.value=this.reduced?1:THREE.MathUtils.smoothstep(advance/sheet.height,.26,1.19);
    this.cloth.rotation.set(0,(1-unroll)*.56,(1-unroll)*-.17);
    this.cloth.quaternion.premultiply(this.camera.quaternion);
    this.cloth.update(this.reduced?0:t);
    this.lightAim.set(position.x-3,position.y+3,position.z+5.5);
    this.anatomyLight.position.lerp(this.lightAim,lab);
    this.anatomyLight.target.position.lerp(position,lab);
  }
  private fail(){if(!this.disposed){this.options.onStatus("fallback");this.dispose();}}
  dispose(){
    if(this.disposed)return;this.disposed=true;this.stop();this.brandAbort?.abort();this.shaderAbort?.abort();
    this.contextRevision++;this.cancelGrab();
    this.resizeObserver?.disconnect();this.intersectionObserver?.disconnect();this.preferenceObserver?.disconnect();
    this.detachTilt?.();
    this.motionQuery.removeEventListener("change",this.onPreferenceChange);this.compactQuery.removeEventListener("change",this.onPreferenceChange);
    document.documentElement.removeEventListener("pointerleave",this.clearPointer);
    window.removeEventListener("lostpointercapture",this.onGrabEnd);
    window.removeEventListener("blur",this.onBlur);
    this.pointerQuery.removeEventListener("change",this.clearPointer);
    window.removeEventListener("scroll",this.onScroll);window.removeEventListener("resize",this.onViewportResize);window.removeEventListener("pointermove",this.onPointer);document.removeEventListener("visibilitychange",this.onVisibility);
    window.removeEventListener("pointerdown",this.onGrabStart);window.removeEventListener("pointerup",this.onGrabEnd);window.removeEventListener("pointercancel",this.onGrabEnd);
    window.removeEventListener("spatialcasehandoff",this.onCaseHandoff);
    window.removeEventListener(DAYLIGHT_FRAME,this.refreshExposure);
    delete this.options.stage.dataset.brandReady;delete this.options.stage.dataset.shaderWarmup;delete this.options.stage.dataset.heroUiHidden;
    delete this.options.stage.dataset.runtimeQuality;delete this.options.stage.dataset.contextState;
    this.cloth.setOptics(null,1,1,0);this.cloth.setDepthOptics(null,this.camera.near,this.camera.far);this.refraction?.dispose();
    this.outro?.style.removeProperty("--settle");
    this.options.stage.style.removeProperty("--spatial-hero-ui-opacity");this.gallery?.dispose();this.atmosphere.dispose();this.cloth.dispose();this.bloom?.dispose();

    this.options.stage.removeAttribute("data-open-sea");
    this.sceneFrame.dispose(this.options.stage);
    this.crown.dispose();this.flight.dispose();
    disposeModel(this.scene);this.scene.clear();this.scene.environment=null;this.environment?.dispose();this.rendererHost?.dispose();
  }
}
