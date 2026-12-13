import * as THREE from "three";
import type { CameraKeyframe } from "../../experience/camera/CameraKeyframes";
import type { SpatialJourneyStops } from "./SpatialAxis";

// The title is mounted in the scene, behind the crown. Normalise the lens and
// mounting distance to the actual GLB size. The LAB path remains in site units.
export const titleDepth = -.36;
const openingFov = 35;
const openingY = .349;
const distance = (aspect:number) => Math.max(.94,.427/aspect);

export function installationFrames(frames:CameraKeyframe[], stops:SpatialJourneyStops, axis:number, aspect:number, height:number, compact:boolean, reduced:boolean) {
  const first = stops.projects[0];
  if(!first) return frames;
  const offset = compact ? height <= 520 ? .9 : 1.8 : 0;
  const pose = (progress:number,x:number,y:number,z:number,aimX=0,aimY=y):CameraKeyframe => ({
    progress,position:[x*axis,y*axis,z*axis-offset],target:[aimX*axis,aimY*axis,0],fov:openingFov,
  });
  const wide = Math.min(1,Math.max(.5,aspect));
  const start = pose(0,0,openingY,distance(aspect));
  const gallery = stops.projects.map((at,i) => {
    const t=i/Math.max(1,stops.projects.length-1);
    const side=i%2===0?1:-1;
    // Look across the same spine from successive sides, in the open gap
    // beside the projected work. Keep the deeper projects clear of the lens.
    return pose(at,side*.085,.084-t*.42,.565+.06*wide,-.055*wide);
  });
  const entrance = reduced ? [start,{...start,progress:first*.54}] : [
    start,
    pose(first*.145,.105,.326,.88,.008,.323),
    pose(first*.32,.282,.267,.725,.022,.268),
    pose(first*.55,.21,.176,.555,-.005,.179),
    pose(first*.78,-.055,.132,.559,-.058*wide),
  ];
  return [...entrance,...gallery,...frames.filter(frame=>frame.progress>=stops.exit)];
}

// A cut metal inscription. Explicit outlines keep the spacing and counters
// identical on devices with different system fonts and in the cold poster.
const letters: Record<string,string> = {
  B:"M0 0H18Q31 0 31 14V37Q31 47 24 49Q32 51 32 61V86Q32 100 18 100H0Z M10 9V45H16Q21 45 21 39V15Q21 9 16 9Z M10 54V91H16Q22 91 22 85V60Q22 54 16 54Z",
  L:"M0 0H10V91H29V100H0Z",
  A:"M0 100L10 0H24L34 100H24L22 77H12L10 100Z M13 68H21L17 19Z",
  C:"M32 35H22V15Q22 8 16 8T10 15V85Q10 92 16 92T22 85V64H32V84Q32 101 16 101T0 84V16Q0 -1 16 -1T32 16Z",
  K:"M0 0H10V43L22 0H33L19 47L34 100H23L13 60L10 71V100H0Z",
  R:"M0 0H17Q32 0 32 15V41Q32 52 24 55L34 100H23L15 57H10V100H0Z M10 9V48H16Q22 48 22 41V16Q22 9 16 9Z",
  O:"M0 16Q0 -1 16 -1T32 16V84Q32 101 16 101T0 84Z M10 15V85Q10 92 16 92T22 85V15Q22 8 16 8T10 15Z",
  W:"M0 0H10L14 70L20 0H29L35 70L39 0H49L41 100H30L24.5 36L19 100H8Z",
  N:"M0 0H11L25 65V0H34V100H24L9 34V100H0Z",
};

export function createInscription(){
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({
    transparent:true, toneMapped:false, depthWrite:false, fog:false,
  }));
  mesh.name="BLACKCROWN";
  return mesh;
}

export function engrave(mesh:ReturnType<typeof createInscription>){
  const canvas=document.createElement("canvas");
  canvas.width=1536; canvas.height=416;
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  ctx.scale(4,4);ctx.translate(1,2);
  const ink=ctx.createLinearGradient(0,0,0,100);
  ink.addColorStop(0,"#f3f2eb");ink.addColorStop(.52,"#dce4e2");ink.addColorStop(1,"#8d9b9f");
  ctx.fillStyle=ink;
  for(const ch of mesh.name){
    ctx.fill(new Path2D(letters[ch]),"evenodd");
    ctx.translate((ch==="W"?49:ch==="L"?29:"AKRN".includes(ch)?34:32)+5,0);
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  mesh.material.map=texture;
  mesh.material.needsUpdate=true;
}

export function placeInscription(mesh:ReturnType<typeof createInscription>,axis:number,aspect:number){
  const span = 2*(distance(aspect)-titleDepth)*axis*Math.tan(openingFov*Math.PI/360);
  const tall=aspect<.93;
  const height=tall?.20:.31;
  mesh.scale.set(Math.min(aspect*.91,1.92)*span,height*span,1);
  mesh.position.set(0,openingY*axis+span*(tall?.284:.185),titleDepth*axis);
}
