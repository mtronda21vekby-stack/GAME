import { Euler, Matrix4, Quaternion, Vector3, Group, Mesh, PlaneGeometry, MeshBasicMaterial, DataTexture, CanvasTexture, SRGBColorSpace, DoubleSide, type PerspectiveCamera } from "three";
import { fighterCrop } from "./detailTransition";
import { panelCSSMatrix, panelScreenPosition, panelStyle } from "./panelProjection";

type MediaTexture={texture?:CanvasTexture;ready:boolean;prepared?:boolean};
type Surface={
  article:HTMLElement;element:HTMLElement;left:number;top:number;stride:number;
  width:number;height:number;style:string;screenVisible?:boolean;exposure?:string;
  backing:Mesh<PlaneGeometry,MeshBasicMaterial>;texture?:MediaTexture;
};

/** Signed distance in native project slots. The two ends of the helix
 * continue vertically so the installation and LAB are clear of the works. */
export function exhibitionPose(d:number,first:boolean,last:boolean,aspect:number){
  const entering=first&&d>0, leaving=last&&d<0;
  const outer=entering||leaving;
  const distance=Math.abs(d);
  // Round the speed change on both sides of a neighbour, keeping the
  // exact near and far poses. Inner works continue laterally at the rim.
  const edge=Math.min(1,Math.max(0,(distance-.74)/.26));
  const bounded=Math.min(1,distance)+.26*edge*edge*(1-edge);
  const side=Math.sign(d)*bounded;
  const depth=bounded*bounded;
  const compact=aspect<1;
  const centre=compact?.397:.465;
  const pitch=compact?.551:.365;
  const turn=Math.min(1,distance/.46);
  const lateral=outer?pitch+(.243-pitch)*turn*(2-turn):pitch;
  // Round the outside of the spine. Leave a clear lane behind the
  // spotlight, then carry the work fully in front before it crosses the axis.
  const clearance=outer?0:(d-side)*.53;
  return {
    x:centre+lateral*side+clearance,
    y:.468+d*(compact?.245:.263)+(outer?.293*d*Math.abs(d):0),
    z:.335-.665*depth*depth, scale:1-.35*depth,
    yaw:(compact?-.445:-.41)-.41*side, pitch:.065+.09*side, roll:-.052-.045*side,
    opacity:1-.44*depth,
  };
}

/**
 * WebKit can hit-test the projective quad but paint only its affine part.
 * Use the tangent at the centre of the work for both the WebGL mesh and the
 * HTML. Keep each centre at its real depth, including occlusion by the spine.
 * The two in-plane bases now have constant camera depth, so W is constant.
 */
export function tangentPlane(basis:Matrix4,rayX:number,rayY:number){
  const m=basis.elements;
  for(const column of [0,4]){
    m[column]+=m[column+2]*rayX;
    m[column+1]+=m[column+2]*rayY;
    m[column+2]=0;
  }
  return basis;
}

/** Native flow owns scroll/semantics. The real scene camera projects each live HTML plane. */
export class SpatialGalleryStage {
  private surfaces:Surface[]=[];
  private width=1;private height=1;private previous="";
  private readonly world=new Matrix4();private readonly origin=new Matrix4();
  private readonly rotation=new Quaternion();private readonly euler=new Euler();private readonly scale=new Vector3(1,1,1);
  private hoverId="";private hoverX=0;private hoverY=0;
  private readonly backingGroup=new Group();private readonly plane=new PlaneGeometry(1,1);
  private readonly placeholder=new DataTexture(new Uint8Array([0,0,0,0]),1,1);
  private readonly media=new Map<string,MediaTexture>();private compact=false;private disposed=false;
  private readonly backings=new Map<string,Mesh<PlaneGeometry,MeshBasicMaterial>>();
  private readonly size=new Matrix4();
  private readonly basis=new Matrix4();
  private readonly webkit=typeof navigator!=="undefined"&&/AppleWebKit/.test(navigator.userAgent)&&!/(Chrome|Chromium)\//.test(navigator.userAgent);
  constructor(private readonly stage:HTMLElement,scene?:Group|import("three").Scene,private readonly requestFrame:()=>void=()=>{}){this.placeholder.colorSpace=SRGBColorSpace;this.placeholder.needsUpdate=true;this.backingGroup.name="LIVE_GALLERY_PLANES";scene?.add(this.backingGroup);}

  private textureFor({article,width,height}:Surface,compact:boolean){
    const id=article.dataset.gameId??"",existing=this.media.get(id);if(existing)return existing;
    const record:MediaTexture={ready:false};this.media.set(id,record);const image=article.querySelector("img");if(!image)return record;
    const load=()=>{
      if(this.disposed||this.media.get(id)!==record||!image.naturalWidth)return;
      const canvas=document.createElement("canvas");canvas.width=compact?512:1024;
      canvas.height=Math.round(canvas.width*(height||1)/(width||1));
      const ctx=canvas.getContext("2d");if(!ctx)return;
      const w=canvas.width,h=canvas.height;
      if(id==="ballcrown"){
        // Isolate the fighter from the native menu. Identical crop in the
        // poster-only renderer keeps the labels and launch controls legible.
        const dw=fighterCrop.width*w,dh=dw*image.naturalHeight/image.naturalWidth;
        ctx.drawImage(image,fighterCrop.left*w,fighterCrop.top*dh,dw,dh);
      }else{
        const ratio=Math.max(w/image.naturalWidth,h/image.naturalHeight);
        const dw=image.naturalWidth*ratio,dh=image.naturalHeight*ratio;
        ctx.drawImage(image,(w-dw)/2,(h-dh)/2,dw,dh);
      }
      record.texture=new CanvasTexture(canvas);record.texture.colorSpace=SRGBColorSpace;record.ready=true;this.invalidate();this.requestFrame();
    };
    if(image.complete)load();else image.addEventListener("load",load,{once:true});return record;
  }

  layout(width:number,height:number,compact:boolean,reduced:boolean){
    const rotated=(this.width<this.height)!==(width<height);
    this.clear();this.width=width;this.height=height;
    if(rotated||this.compact!==compact){this.media.forEach(r=>r.texture?.dispose());this.media.clear();this.compact=compact;}
    const articles=[...this.stage.querySelectorAll<HTMLElement>(".spatialGamePanel")];
    // A quality change can rebuild the same planes under a stationary cursor.
    // Only discard the hover when filtering actually removed its card.
    if(this.hoverId&&!articles.some(article=>article.dataset.gameId===this.hoverId))this.clearPointer();
    if(reduced)return;
    this.surfaces=articles.flatMap(article=>{
      const element=article.querySelector<HTMLElement>(".spatialPanelSurface");if(!element)return [];
      const box=article.getBoundingClientRect(),texture=this.media.get(article.dataset.gameId??"");
      const id=article.dataset.gameId??"";let backing=this.backings.get(id);
      if(!backing){
        backing=new Mesh(this.plane,new MeshBasicMaterial({map:texture?.texture??this.placeholder,
          transparent:true,depthWrite:false,depthTest:true,side:DoubleSide,toneMapped:false,fog:false}));
        backing.matrixAutoUpdate=false;backing.material.forceSinglePass=true;
        this.backings.set(id,backing);
      }
      backing.material.map=texture?.texture??this.placeholder;backing.visible=false;this.backingGroup.add(backing);
      return [{article,element,left:box.left+window.scrollX,top:box.top+window.scrollY,
        stride:box.height||element.offsetHeight,width:element.offsetWidth,height:element.offsetHeight,
        style:"",backing,texture}];
    });
    this.invalidate();
  }

  // Upload the nearest approaching work while its geometry is still
  // outside the stage. An interrupted gesture requires no scheduled task.
  prepareNext(scroll:number,renderer:import("three").WebGLRenderer){
    for(const [i,s] of this.surfaces.entries()){
      if(s.texture?.prepared||s.screenVisible)continue;
      const slots=(s.top-scroll+(s.stride-this.height)/2)/s.stride;
      if(Math.abs(slots)>(i===0||i===this.surfaces.length-1?1.93:2.37))continue;
      s.texture??=this.textureFor(s,this.compact);
      if(!s.texture.texture)continue;
      renderer.initTexture(s.texture.texture);
      s.texture.prepared=true;
      return;
    }
  }

  invalidate(){this.previous="";}
  clearPointer(){
    if(!this.hoverId)return;
    const surface=this.surfaces.find(item=>item.article.dataset.gameId===this.hoverId);
    surface?.article.style.removeProperty("--panel-light-x");
    this.hoverId="";this.hoverX=this.hoverY=0;
    this.invalidate();
  }
  pointer(event:PointerEvent){
    if(event.pointerType!=="mouse")return;const panel=(event.target as Element).closest<HTMLElement>(".spatialGamePanel");
    if(!panel&&!this.hoverId)return;
    if(panel?.dataset.gameId!==this.hoverId)this.clearPointer();
    this.hoverId=panel?.dataset.gameId??"";
    const b=panel?.getBoundingClientRect();this.hoverX=b?Math.max(-1,Math.min(1,(event.clientX-b.left)/b.width*2-1)):0;this.hoverY=b?Math.max(-1,Math.min(1,(event.clientY-b.top)/b.height*2-1)):0;
    panel?.style.setProperty("--panel-light-x",String((this.hoverX+1)*50)+"%");this.invalidate();
  }

  update(camera:PerspectiveCamera,_renderedScroll:number,nativeScroll:number,reduced:boolean,ready:boolean){
    if(reduced||!ready)return;
    // Follow the native scroll immediately, even while the lens settles.
    const key=[nativeScroll,camera.position.x,camera.position.y,camera.position.z,camera.quaternion.x,camera.quaternion.y,camera.quaternion.z,camera.quaternion.w,camera.fov,this.hoverId,this.hoverX,this.hoverY].join(":");
    if(key===this.previous)return;this.previous=key;
    const forward=camera.getWorldDirection(new Vector3());
    const tangent=2*Math.tan(camera.fov*Math.PI/360)/this.height;
    for(const [i,surface] of this.surfaces.entries()){
      const d=(surface.top-nativeScroll+(surface.stride-this.height)/2)/surface.stride;
      const pose=exhibitionPose(d,i===0,i===this.surfaces.length-1,this.width/this.height);
      // The position is already expressed in viewport units. Skip both CPU
      // projection and GPU work outside a generous pre-roll on either side.
      const onStage=pose.y>-.48&&pose.y<1.48&&pose.x>-.5&&pose.x<1.5;
      if(!onStage){
        if(surface.screenVisible!==false){
          surface.screenVisible=false;
          surface.backing.visible=false;
          surface.article.dataset.projection="ready";
          surface.article.dataset.outside="true";
          surface.element.style.removeProperty("transform");surface.style="";
        }
        continue;
      }
      if(surface.screenVisible===false)delete surface.article.dataset.outside;
      surface.screenVisible=true;
      surface.texture??=this.textureFor(surface,this.compact);
      const position=panelScreenPosition(camera,this.width*pose.x,this.height*pose.y,this.width,this.height,pose.z*camera.position.z);
      const distance=forward.dot(position.clone().sub(camera.position));
      const unit=tangent*distance*pose.scale;
      const hovered=this.hoverId===surface.article.dataset.gameId;
      const offsetX=hovered?this.hoverX*.04:0,offsetY=hovered?this.hoverY*.025:0;
      this.rotation.setFromEuler(this.euler.set(pose.pitch+offsetY,pose.yaw+offsetX,pose.roll));
      if(this.webkit){
        const basis=this.basis.makeRotationFromQuaternion(this.rotation);
        const x=(pose.x-.5)*this.width*tangent, y=(.5-pose.y)*this.height*tangent;
        this.world.compose(position,camera.quaternion,this.scale).multiply(tangentPlane(basis,x,y));
      }else{
        this.rotation.premultiply(camera.quaternion);
        this.world.compose(position,this.rotation,this.scale);
      }
      const order=100-Math.round(Math.min(Math.abs(d),3)*30);
      const article=surface.article;
      const plane=pose.z>0?"near":"far";
      if(article.style.zIndex!==String(order))article.style.zIndex=String(order);
      if(article.dataset.plane!==plane)article.dataset.plane=plane;
      const exposure=pose.opacity.toFixed(4);
      if(surface.exposure!==exposure){
        surface.exposure=exposure;
        article.style.setProperty("--exposure",exposure);
      }
      if(surface.texture.ready){
        const backing=surface.backing;
        backing.material.map=surface.texture.texture!;
        surface.texture.prepared=true;
        backing.renderOrder=order;
        backing.material.opacity=pose.opacity*.94;
        this.size.makeScale(surface.width*unit,surface.height*unit,1);
        backing.matrix.copy(this.world).multiply(this.size);
        backing.matrixWorldNeedsUpdate=true;
        backing.visible=true;
        if(article.dataset.mediaDepth!=="ready")article.dataset.mediaDepth="ready";
      }
      const matrix=panelCSSMatrix(camera,this.world,this.width,this.height,surface.width,surface.height,surface.width*unit);
      this.origin.makeTranslation(-surface.left,-(surface.top-nativeScroll),0);matrix.premultiply(this.origin);
      // Quantise below visible precision so resting controls have a stable hit rectangle.
      matrix.elements.forEach((value,index)=>{matrix.elements[index]=Math.abs(value)<1e-7?0:Number(value.toFixed(7));});
      const style=panelStyle(matrix);
      if(style!==surface.style){surface.element.style.transform=style;surface.style=style;}
      if(article.dataset.projection!=="ready")article.dataset.projection="ready";
    }
  }

  clear(){
    for(const surface of this.surfaces){
      surface.element.style.removeProperty("transform");surface.article.style.removeProperty("z-index");surface.article.style.removeProperty("--exposure");delete surface.article.dataset.outside;delete surface.article.dataset.projection;delete surface.article.dataset.plane;delete surface.article.dataset.mediaDepth;surface.backing?.removeFromParent();
    }
    this.surfaces=[];this.invalidate();
  }
  syncHandoff(){for(const surface of this.surfaces)if(surface.backing){surface.backing.visible=Boolean(surface.screenVisible&&surface.texture?.ready)&&surface.article.dataset.caseHandoff!=="true";}}
  dispose(){this.disposed=true;this.clear();this.media.forEach(r=>r.texture?.dispose());this.media.clear();this.backings.forEach(m=>m.material.dispose());this.backings.clear();this.placeholder.dispose();this.plane.dispose();this.backingGroup.removeFromParent();}
}
