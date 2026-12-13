type Surface = Pick<DOMRect, "left"|"top"|"width"|"height">;

/** The sticky host can leave the viewport. Keep the material inside its native button. */
export function labSurface(sheet:Surface, host:Surface, viewportHeight:number){
  if(sheet.width<=0||sheet.height<=0||sheet.top>=viewportHeight||sheet.top+sheet.height<=0)return;
  return {
    x:sheet.left+sheet.width*.5-host.left,
    y:sheet.top+sheet.height*.5-host.top,
    width:sheet.width,height:sheet.height,
  };
}

export function labGesture(dx:number,dy:number){
  if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx))return "scroll";
  if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.2)return "drag";
  return "pending";
}
