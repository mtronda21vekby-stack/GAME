import type {PerspectiveCamera} from "three";
import type {CameraKeyframe} from "../../experience/camera/CameraKeyframes";

// The easing belongs to scroll. Fit a C2 cubic to the measured, non-uniform
// scroll distances just once at layout. A shared first and second derivative
// at each stop prevents a speed change when a finger reverses over a join.
function slopes(at: number[], values:number[]) {
  const upper:number[]=[],rhs:number[]=[0];
  upper[0]=0;
  for(let i=1;i<at.length-1;i++){
    const l=1/(at[i]-at[i-1]),r=1/(at[i+1]-at[i]);
    const divisor=2*(l+r)-l*upper[i-1];
    upper[i]=r/divisor;
    rhs[i]=(3*((values[i]-values[i-1])*l*l+(values[i+1]-values[i])*r*r)-l*rhs[i-1])/divisor;
  }
  rhs[at.length-1]=0;
  for(let i=at.length-2;i>0;i--)rhs[i]-=upper[i]*rhs[i+1];
  return rhs;
}

export function flightPath(camera:PerspectiveCamera,frames:CameraKeyframe[],offset:number){
  // Stop at the LAB anchor. The final key merely holds that view to the footer.
  const keys=frames.slice(0,-1);
  const at=keys.map(k=>k.progress);
  const values=keys.map(k=>{
    const [x,y,z]=k.position;
    return [x,y,z+offset,k.target[0]-x,k.target[1]-y,k.fov];
  });
  // Interpolate the view ray independently of translation. A fast dolly
  // through the throat must not whip the gaze towards a nearby target.
  const v=values[0].map((_,j)=>slopes(at,values.map(row=>row[j])));
  const result=new Float64Array(v.length);
  return (progress:number)=>{
    const p=Math.max(at[0],Math.min(at[at.length-1],progress));
    let i=0;
    while(i<at.length-2&&p>at[i+1])i++;
    const span=at[i+1]-at[i],t=(p-at[i])/span,s=1-t;
    const mix=t*t*(3-2*t),a=s*s*t*span,b=-s*t*t*span;
    for(let j=0;j<result.length;j++)
      result[j]=values[i][j]*(1-mix)+values[i+1][j]*mix+a*v[j][i]+b*v[j][i+1];
    const x=result[0],y=result[1],z=result[2];
    camera.position.set(x,y,z);
    camera.fov=result[5];
    camera.updateProjectionMatrix();
    camera.lookAt(x+result[3],y+result[4],z-10);
  };
}

export function flightRoll(progress:number,last:number,exit:number,lab:number){
  const t=Math.min(1,Math.max(0,progress<exit?(progress-last)/(exit-last):(lab-progress)/(lab-exit)));
  return -.115*t*t*t*(t*(t*6-15)+10);
}
