import * as THREE from "three";
import type { CameraKeyframe } from "../../experience/camera/CameraKeyframes";
import type { SpatialJourneyStops } from "./SpatialAxis";

export const PORTRAIT_HEIGHT=15.8*1.16;

/**
 * Portrait-only camera path. The target crosses the face, then follows the
 * cervical spine on the right of the copy. Rejoin the authored gallery rig
 * before the first card so filtering, focus, LAB and the outro keep their poses.
 */
export function portraitFrames(frames:CameraKeyframe[], stops:SpatialJourneyStops, axisHeight:number, aspect:number, height:number) {
  // Same world scale as the capped compact sculpture in SpatialAxis.
  const unit=axisHeight/PORTRAIT_HEIGHT;
  const gate=stops.intro;
  // A very narrow phone needs a wider field to keep both temples in frame.
  const widen=THREE.MathUtils.clamp(.46/aspect,1,1.16);
  const openingFov=35*widen+5*(1-THREE.MathUtils.smoothstep(height,540,790));
  const pose=(at:number,x:number,y:number,z:number,aimX:number,aimY:number,fov:number):CameraKeyframe=>({
    progress:at*gate,
    // CameraRig adds 1.8 units on tall compact viewports.
    position:[x*unit,y*unit,z*unit-1.8],
    target:[aimX*unit,aimY*unit,0],fov,
  });
  const margin=THREE.MathUtils.clamp(aspect/.462,.9,1.4);
  return [
    pose(0,7.8,5.35,15.26,-.27,5.58,openingFov),
    pose(.14,6.4,5.24,14.22,-.32,5.46,openingFov),
    pose(.33,-.6,4.31,11.72,-.31,4.42,37*widen),
    pose(.55,-5.10,2.33,10.2,-.70*margin,2.21,37*widen),
    pose(.69,-5.22,1.74,10.6,-.72*margin,1.60,37*widen),
    pose(.84,-3.15,1.31,13.4,-.72*margin,1.18,36),
    ...frames.filter(frame=>frame.progress>=gate),
  ];
}

/**
 * Two fixed vaults at different world depths. The one in front is cropped by
 * the lens as the camera descends. Chamfers share one mesh and one material.
 * No textures, shadow maps, render targets or per-frame geometry updates.
 */
export function createPortraitVault(){
  const positions:number[]=[],colors:number[]=[],indices:number[]=[];
  // Offset, relief, and diffuse tint across the inlaid arch. The moulding
  // continues down the sides of the opening, outside the camera's path.
  const profile=[
    [0,-.64,.025],[0,.12,.055],[.055,.18,.55],[.12,.18,.09],
    [.18,.10,.018],[.78,.10,.028],[.85,.22,.24],[1,.18,.05],
  ];
  function rib(cx:number,cy:number,cz:number,radius:number,thickness:number,yaw:number,steps:number){
    const stride=profile.length,cos=Math.cos(yaw),sin=Math.sin(yaw);
    for(let i=-1;i<=steps+1;i++){
      const angle=Math.PI*THREE.MathUtils.clamp(i/steps,0,1);
      const vx=Math.cos(angle),vy=Math.sin(angle),column=i<0||i>steps;
      for(let edge=0;edge<stride;edge++){
        const [offset,depth,shade]=profile[edge];
        const r=radius+offset*thickness,u=r*vx,v=depth*thickness;
        positions.push(cx+u*cos+v*sin,cy+(column?-12:r*vy),cz-u*sin+v*cos);
        const value=shade*(column?.045:.47+.53*vy);
        colors.push(value*.57,value*.76,value*.85);
        if(i>=0&&edge>0){
          const k=positions.length/3-1,j=k-stride;
          indices.push(j-1,j,k,k,k-1,j-1);
        }
      }
    }
  }
  rib(-1.55,5.53,-2.84,3.03,.58,.46,32);
  rib(-2.74,.32,5.15,2.67,.44,-.31,28);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();
  const material=new THREE.MeshStandardMaterial({vertexColors:true,metalness:.78,roughness:.4,
    envMapIntensity:.35,transparent:true,side:THREE.DoubleSide});
  material.forceSinglePass=true;
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name="Portrait vaults";
  return mesh;
}
