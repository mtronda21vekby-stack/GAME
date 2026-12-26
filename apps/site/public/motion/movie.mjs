// BLACKCROWN Motion. Both preview and MP4 use this frame clock, cut list and shot planner.
import {plan} from './analyze.mjs'
const W=720,H=1280, pi=Math.PI, sin=Math.sin, cos=Math.cos
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
function S(n){n=clamp(n);return n*n*(3-2*n)}
const glide=n=>.38*n+.62*(1-(1-n)**3),ramp=n=>.36*n+.32*(1-(1-n)**5)+.32*n**5
const at=[0,48,120,192,240,288,336,387,439,477,516,541,593,644,683,721,796]
const cold='#69efff',warm='#ff6a32',ice='#ebfaff',red='#ff2734'
function rand(n){n=(Math.imul(n^n>>>16,0x7feb352d));n=Math.imul(n^n>>>15,0x846ca68b);return ((n^n>>>16)>>>0)/4294967296}
function radial(c,x,y,rx,ry,color,alpha){
 c.save();c.translate(x,y);c.scale(rx,ry);c.globalAlpha*=clamp(alpha)
 const g=c.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function text(c,x,y,s,size,color=ice,tracking=0,opacity=1,font='bold monospace',width=0,italic=false){
 if(opacity<=0)return
 c.save();c.translate(x,y);c.globalAlpha*=clamp(opacity);c.fillStyle=color
 c.font=size+'px '+(font.includes('BC')?'BC':font.includes('mono')?'Digits':'Title')
 c.textBaseline='middle'
 const lengths=Array.from(s,a=>c.measureText(a).width),w=lengths.reduce((a,b)=>a+b,0)+tracking*(s.length-1)
 if(width)c.scale(width/w,1)
 if(italic)c.transform(1,0,-.12,1,0,0)
 let dx=-w/2
 for(let i=0;i<s.length;i++){c.fillText(s[i],dx,0);dx+=lengths[i]+tracking}
 c.restore()
}
function logo(c,y,alpha){
 c.save();c.translate(360,y);c.globalAlpha=alpha;c.fillStyle=ice;c.beginPath()
 for(const [x,t]of [[-20,-7],[-7,1],[0,-10],[7,1],[20,-7],[15,10],[-15,10]])c.lineTo(x,t)
 c.closePath();c.fill();c.fillRect(-15,12,30,3);c.restore()
 text(c,360,y+44,'BLACKCROWN   MOTION',16,ice,3,alpha,'bold sans-serif')
}
function line(c,x,y,w,h,col,opacity=1){
 c.save();c.globalAlpha*=opacity;c.fillStyle=col;c.fillRect(x,y,w,h);c.restore()
}
function letters(mk){
 const a=mk(384,9),c=a.getContext('2d');c.fillStyle='white';c.font='bold 8px monospace'
 for(let j=0;j<64;j++)c.fillText(String.fromCharCode(36+j),6*j,7.5)
 return c.getImageData(0,0,384,9).data
}
function prep(mk,p,alphabet){
 const {w,h,alpha,mono}=p
 const im=mk(w,h),c=im.getContext('2d',{willReadFrequently:true})
 c.drawImage(p.source,0,0)
 const frame=c.getImageData(0,0,w,h),pix=frame.data
 const dig=c.createImageData(w,h),d=dig.data
 const pitch=Math.max(1,Math.round(w/721)),u2=Math.max(1,Math.round(w/615))
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const k=y*w+x,off=k*4,a=alpha[k]
  if(!a){pix[off+3]=0;continue}
  const sx=x/w,sy=y/h,L=mono[k]
  const border=x<u2||x>=w-u2||y<u2||y>=h-u2
  const e=border?.3:clamp((Math.abs(mono[k-u2]-mono[k+u2])+Math.abs(mono[k-w*u2]-mono[k+w*u2]))/109+
   (Math.abs(alpha[k-u2]-alpha[k+u2])+Math.abs(alpha[k-w*u2]-alpha[k+w*u2]))/380)
  const gx=x/pitch|0,gy=y/pitch|0
  const seed=rand((gx/6|0)+999*(gy/9|0)+910)
  const g=alphabet[4*((seed*64|0)*6+gx%6+gy%9*384)+3]/255
  const tint=S((L-10)/235),lit=clamp(.08+tint*.55+.94*e+.78*g)
  const l=17+125*tint+204*e+g*(154+L*1.8)
  d[off]=l*(.07+.93*S((lit-.48)*2.1));d[off+1]=l*(.7+.32*lit);d[off+2]=l
  d[off+3]=a
  const edge=Math.pow(Math.abs(sx-.5)*2,3)
  const exp=.75+.168*(1-sy)+.055*Math.sin(sx*12+sy*4)-edge*.2
  const r=sy*sy*edge*(12+L*.36)+S((sy-.7)*4.6)*(10+.044*L)
  const t=(L<32?L*.74:L-8)
  pix[off]=((pix[off]*.35+t*.65)*.807*exp)+r+2
  pix[off+1]=((pix[off+1]*.35+t*.65)*.947*exp)+3
  pix[off+2]=((pix[off+2]*.35+t*.65)*1.085*exp)+7
  pix[off+3]=a
 }
 c.putImageData(frame,0,0)
 const digital=mk(w,h);digital.getContext('2d').putImageData(dig,0,0)
 return {img:im,digital}
}
function heat(mk,digital){
 const a=mk(digital.width,digital.height),c=a.getContext('2d')
 c.drawImage(digital,0,0)
 const d=c.getImageData(0,0,a.width,a.height),x=d.data
 for(let i=0;i<x.length;i+=4)if(x[i+3]){
   const r=x[i];x[i]=x[i+2];x[i+1]=.43*x[i+1]+.39*r;x[i+2]=r*.63
 }
 c.putImageData(d,0,0);return a
}
function strokes(mk){
 const a=mk(W,H),c=a.getContext('2d')
 c.font='bold 10px monospace'
 for(let k=0;k<175;k++){
  const x=rand(k+31)*W,y=rand(k+33)*H
  for(let j=0;j<15;j++){
   c.fillStyle=j%3?'#448ed0':cold;c.globalAlpha=(.05+rand(k+1024)*.32)*(1-j/15)**2
   c.fillText(String.fromCharCode(48+(rand(k*328+j)*40|0)),x,(y+j*10)%H)
  }
 }
 return a
}
export function createMovie({items,canvas,mk,backgrounds,title='',demo=false}){
 const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 const list=plan(items),abc=letters(mk),byImage=new Map()
 for(const p of items)byImage.set(p,prep(mk,p,abc))
 for(const p of items){
  p.contacts=[]
  for(let u=.053;u<.975;u+=.055){
   let v=p.h-1;while(v>0 &&p.alpha[(u*p.w|0)+v*p.w]<192)v--
   if(v/p.h>.59)p.contacts.push([u,v/p.h])
  }
 }
 const shots=list.map(p=>({...p,...byImage.get(p)}))
 const amber=heat(mk,shots[2].digital),rain=strokes(mk)
 const work=mk(W,H),l=work.getContext('2d')
 const small=mk(144,256),b=small.getContext('2d')
 const rawTitle=title.trim().toUpperCase().slice(0,24)||'BLACKCROWN'
 const high=demo?'RANGE ROVER':rawTitle,model=demo?'P530   SE':'MOTION'
 function camera(j,t,f,beat){
  const p=shots[j],s=glide(t),r=ramp(t),kick=Math.exp(-f*.264)
  let z=1,x=0,y=0,a=0,fold=1,flat=0,room=0
  if(j===0){z=1.16-.23*s+.047*t**6;fold=.389+.611*S(t/.634)}
  if(j===1){z=1.56-.733*s+.061*t**6;fold=.32+.68*S(t/.35);a=-.238+.27*s;flat=S((t-.28)/.504)}
  if(j===2){z=1.59-.58*s+.052*t**6;x=.22*(1-s);a=-.049+.05*s;fold=.38+.62*S(t/.36);flat=.951*S((t-.43)/.489)}
  if(j===3){z=1.06+1.34*r;x=-.25*r;y=.14*r;a=.031-.049*r;fold=.68+.32*S(t/.31);flat=S((t-.4)/.50)}
  if(j===4){z=1.41-.484*s+.026*t**7;x=-.23*(1-s);fold=.135+.865*S(t/.746)}
  if(j===5){z=1.126-.28*s+.015*t**6;fold=.606+.394*S(t/.205)}
  if(j===6){z=.861+.063*kick+.047*s+.045*t**7;y=.013*kick}
  if(j===7){z=1.52-.562*s;x=-.225+.23*s;a=-.045+.051*s;room=1}
  if(j===8){z=1.20-.264*s;x=.102*(1-s);room=1}
  if(j===9){z=.936+.082*t;x=-.022*t;room=1}
  if(j===10){z=.924+.384*r;a=.09-.114*r;y=-.04*r}
  if(j===11){z=1.55-.601*s;x=.232*(1-s);a=.066-.065*s;room=1}
  if(j===12){z=.968+.368*r;x=-.157*r;y=.033*r;a=-.037*r}
  if(j===13){z=1.422-.576*s;x=-.11*(1-s);a=.019*(1-s)}
  if(j===14){z=1.25+.68*r;x=.06+.211*r;y=.123*r;a=.057-.082*r}
  if(j===15){z=1.251-.36*s-.012*t;x=.085*(1-s);a=.032*(1-s)}
  if(p.detail&&p.aspect<1)z*=.932
  if(p.bad)z=Math.max(z,1.4)
  const ww=Math.min(720,p.aspect*726)*z*(j>5?1+.012*beat:1)
  return {p,x:360+720*x,y:650+y*720,w:ww,h:ww/p.aspect,a,room,fold,flat,z}
 }
 function paint(o,j,t,f,i,beat,real,custom=false){
  const {p,x,y,w,h,a,room,fold,flat,z}=o
  let dark=j===2, col=dark?warm:cold
  const grow=S((fold-.1)/.9)
  const foot=y+h/2
  if(real&&p.detail&&p.whole){
   // Full-frame editorial insert avoids floating cutouts for dark or cropped details.
   const scale=Math.max(720/p.whole.width,1280/p.whole.height)*(1.27+.49*ramp(t))
   const fw=p.whole.width*scale,fh=p.whole.height*scale
   const [x0,y0,x1,y1]=p.box
   const horizontal=p.aspect>1.2?.58-.268*ramp(t):(x0+x1)/640
   c.save();c.translate(360,640);c.rotate(.03-.062*t)
   c.drawImage(p.whole,clamp(-horizontal*fw,396-fw,-396),clamp(-(y0+y1)/640*fh,680-fh,-686),fw,fh)
   c.restore()
   line(c,0,0,W,H,'#06142e',.208)
   c.save();c.globalCompositeOperation='lighter'
   radial(c,1120*t-180,625,186,820,'#61cfff',.189)
   radial(c,16,970,450,520,'#ff2717',.104+beat*.09);c.restore()
   return
  }
  if(real){
   const scale=1.052+Math.max(0,z-.9)*.35+.028*t
   c.save();c.translate(360+(x-360)*.36,640+(y-650)*.295+(p.aspect>1.9?-52:9));c.rotate(a*.82)
   c.drawImage(backgrounds[room],-360*scale,-640*scale,720*scale,1280*scale)
   c.restore()
   line(c,0,0,W,H,'#02060f',.12-.083*beat)
   // Secondary light on the cement. Both axis and weight come from the mask bounds.
   radial(c,x,foot-16,w*.69,h*.27,'#020710',.91)
   radial(c,x,foot-8,w*.535,h*.157,'#000000',.98)
   c.save();c.translate(x,foot);c.scale(1,-.55);c.globalAlpha=.124
   c.drawImage(p.img,-w/2,0,w,h);c.restore()
   radial(c,x,foot-5,w*.54,59,'#01030a',.985)
   for(let i=0;i<p.contacts.length;i++){
    const u=p.contacts[i],cx=x+(u[0]-.5)*w,cy=y+(u[1]-.5)*h+a*w*(u[0]-.5)
    radial(c,cx,cy-4,w*.117,h*.075,'#000002',.89)
   }
   if(j===11||j===12||j===13)radial(c,x-w*.34,foot+10,w*.21,115,'#fc1126',.20+.16*beat)
   else radial(c,x+w*.32,foot+22,w*.27,96,'#73bbff',.135+.12*beat)
  }else{
   line(c,0,0,W,H,'#01040b')
   radial(c,360,625,527,582,dark?'#ac2509':'#024fa8',.37+.12*beat)
   const k=(i*3.2)%H
   c.drawImage(rain,0,k);c.drawImage(rain,0,k-H)
   c.save();c.strokeStyle=dark?'#76372d':'#205186';c.globalAlpha=.3;c.lineWidth=1
   c.beginPath()
   for(let n=-10;n<=10;n++){c.moveTo(x+n*24,foot-23);c.lineTo(x+n*165,1145)}
   for(let n=1;n<=10;n++){const y0=foot-15+410*(n/10)**2;c.moveTo(0,y0);c.lineTo(W,y0)}
   c.stroke();c.restore()
   const g=c.createLinearGradient(0,foot,0,1145)
   g.addColorStop(0,'#01040b00');g.addColorStop(1,'#01040b')
   c.fillStyle=g;c.fillRect(0,foot,720,Math.max(0,1280-foot))
  }
  const digital=dark?amber:p.digital
  l.clearRect(0,0,W,H);l.save();l.translate(x,y);l.rotate(a)
  if(!real&&fold<1){
   const move=-.81+1.65*fold
   l.beginPath()
   if(j===0)l.rect(-.68*w,-move*h,1.36*w,(move+.62)*h)
   else l.rect(-.62*w,-.65*h,(move+.62)*w,1.3*h)
   l.clip()
  }
  if(real||flat>=1)l.drawImage(p.img,-w/2,-h/2,w,h)
  else{
   l.drawImage(digital,-w/2,-h/2,w,h)
   if(flat>.001){
    l.save();l.beginPath();l.rect(-.66*w,-.61*h,1.32*flat*w,1.22*h);l.clip()
    l.drawImage(p.img,-w/2,-h/2,w,h);l.restore()
   }
  }
  l.globalCompositeOperation='source-atop'
  const us=(j%2?1-t:t),rx=(-.92+1.84*us)*w
  const grad=l.createLinearGradient(rx-w*.26,-w*.09,rx+w*.26,w*.09)
  const accent=dark&&!real?'#ffd0a7':'#bcf0ff'
  grad.addColorStop(0,accent+'00');grad.addColorStop(.41,accent+'2b')
  grad.addColorStop(.5,accent+(real?'66':'78'));grad.addColorStop(.57,accent+'29');grad.addColorStop(.91,accent+'00')
  l.fillStyle=grad;l.fillRect(-w/2,-h/2,w,h)
  if(real){
   const g=l.createLinearGradient(-w/2,0,w/2,0)
   g.addColorStop(0,'#ff263332');g.addColorStop(.17,'#ff233100');g.addColorStop(.82,'#80abff00');g.addColorStop(1,'#73ceff42')
   l.fillStyle=g;l.fillRect(-w/2,-h/2,w,h)
  }
  l.restore()
  if(!real){
   b.clearRect(0,0,144,256);b.drawImage(work,0,0,144,256)
   c.save();c.globalCompositeOperation='lighter'
   c.globalAlpha=.177*(1-flat);c.drawImage(small,-4,-3,728,1286)
   c.globalAlpha=.115*(1-flat);c.drawImage(small,-10,-10,740,1300)
   c.restore()
   c.save();c.translate(0,foot*1.53);c.scale(1,-.53);c.globalAlpha=.10*grow;c.drawImage(small,0,0,720,1280);c.restore()
  }
  c.drawImage(work,0,0)
  if(!real&&fold<.976){
   const blow=(1-fold)**1.22
   c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(a)
   for(let q=0;q<2700;q++){
    const sx=rand(113+q*23),sy=rand(299+q*7)
    const idx=(sx*p.w|0)+(sy*p.h|0)*p.w
    if(p.alpha[idx]<100)continue
    const limit=(j===0?1-sy:sx),seed=rand(q+8832)
    if(limit<1.65*fold-.31-.14*seed)continue
    const r=(61+seed*648)*blow,ang=6.28*rand(q+23)+blow*1.45
    const px=(sx-.5)*w+r*cos(ang),py=(sy-.5)*h+r*sin(ang)*1.46
    c.fillStyle=q%12?col:ice;c.globalAlpha=(.13+.67*p.mono[idx]/255)*(.42+.58*seed)
    c.fillRect(px,py,seed*2.9+.72,1.7+seed*3)
   }
   c.restore()
  }
  if(!real&&j===1){
   c.save();c.translate(x,y);c.rotate(t*1.5);c.strokeStyle=cold;c.lineWidth=1.3;c.globalAlpha=.57
   for(let n=0;n<8;n++){c.beginPath();c.arc(0,0,w*.54,n*pi/4,n*pi/4+.37);c.stroke()}
   c.restore()
  }
  if(real&&!custom){
   c.save();c.globalCompositeOperation='lighter'
   const light=j===11||j===12||j===13||j===10?red:'#77ceff'
   const side=j%2===0?1:-1
   const xx=x+side*w*.39, yy=y-h*.09
   const power=clamp((.28+.57*beat)*Math.exp(-1.7*t))
   if((j===6||j===13)&&p.aspect<1.53){
    for(const sign of [-1,1]){
     const ax=x+sign*w*(j===6?.378:.461),ay=y+h*(j===6?-.052:.036)
     radial(c,ax,ay,106,51,light,.34+.21*beat)
     radial(c,ax,ay,j===6?114:18,j===6?7:109,light,.29+.28*beat)
    }
   }
   radial(c,xx,yy,134,49,light,power*.52)
   radial(c,xx,yy,248,2.5,light,power*.8);c.restore()
  }
 }
 function draw(i){
  const j=at.findIndex(n=>n>i)-1,f=i-at[j],t=f/(at[j+1]-at[j]-1)
  const beat=i<336?Math.exp(-(i%12)*.24):Math.exp(-(((i-336)*7/90+.035)%1)*4)
  const o=camera(j,t,f,beat)
  c.save();c.fillStyle='#02050a';c.fillRect(0,0,W,H)
  paint(o,j,t,f,i,beat,i>=336)
  if(i>322&&i<336){
   const y=1510-1710*S((i-322)/14)
   c.save();c.beginPath();c.moveTo(0,y+95);c.lineTo(720,y-95);c.lineTo(720,1280);c.lineTo(0,1280);c.closePath();c.clip()
   paint(o,j,t,f,i,beat,true);line(c,0,0,W,H,'#030914',.5);c.restore()
   c.save();c.translate(360,y);c.rotate(-.258);c.globalCompositeOperation='lighter'
   radial(c,0,0,928,75,'#ff7a3f',.85);radial(c,0,0,947,16,ice,.99)
   line(c,-424,-3,848,6,'#ffffff');c.restore()
  }
  if(j===9)for(let k=0;k<3;k++){
   const df=i-477-k*13
   if(df<0)continue
   const part=df/(38-13*k),shot=[13,8,14][k],q=camera(shot,part,df,beat)
   q.w=k===0?1380-401*glide(part):k===1?705-57*part:1158+132*part
   q.h=q.w/q.p.aspect;q.x=k===0?360+298*(1-glide(part)):k===1?360:311-101*part;q.y=640+(k===2?60:0)
   const y=427*k
   c.save();c.beginPath();c.rect(0,y,720,428);c.clip();c.translate(0,y+213-640)
   paint(q,shot,part,df,i,beat,true,true);c.restore()
   line(c,0,y,720,426,ice,.4*Math.exp(-df*.59))
   if(k>0)line(c,0,y-4,720,8,'#03060b')
   if(k===0)line(c,0,423,720,8,'#03060b')
  }
  if(i<320){
   const strength=Math.max(0,...[48,120,192,240,288].map(n=>1-Math.abs(i+.5-n)*.3))
   if(strength>0)for(let v=0;v<13;v++){
    const y=252+rand(v+i*20)*767|0,h=rand(v+i)*22+4|0
    c.drawImage(canvas,0,y,720,h,Math.round((rand(i*59+v)-.5)*93*strength),y,720,h)
   }
  }
  if(i>=336&&i<349)line(c,0,0,W,H,'#c5eaff',.76*Math.exp(-(i-336)*.333))
  if(i>=541&&i<551)line(c,0,0,W,H,'#ff3d3f',.273*Math.exp(-(i-541)*.494))
  if(i>=721&&i<730)line(c,0,0,W,H,ice,.34*Math.exp(-(i-721)*.384))
  const shade=c.createLinearGradient(0,0,0,H)
  shade.addColorStop(0,'#00030bd1');shade.addColorStop(.355,'#00041100');shade.addColorStop(.675,'#00041100');shade.addColorStop(1,'#01030bea')
  c.fillStyle=shade;c.fillRect(0,0,W,H)
  if(j===0){
   const op=S((i+4)/11)*(1-S((i-35)/11))
   text(c,360,176,high,26,cold,8,op,'bold sans-serif',Math.min(565,high.length*25))
   text(c,360,254+18*(1-op),'GENESIS',87,ice,3,op,'bold sans-serif',574)
   logo(c,1058,op)
  }
  if(j>0&&j<6){
   const k=Math.min(j,4),a=j===2?warm:cold,op=1-S((i-320)/14)
   const g=S((i-at[k]+1)/10),score=clamp(i/320)
   c.save();c.globalAlpha=op
   text(c,115,102,model,20,ice,2,1,'bold monospace',128)
   text(c,608,102,'0'+k+'  /  04',20,ice,1)
   line(c,50,128,114*g,2,a);line(c,670-114*g,128,114*g,2,a)
   text(c,159,1075,['','DETAIL','PROFILE','FOCUS','BODYWORK'][k],25,ice,4,g,'bold sans-serif',205)
   text(c,604,1074,Math.floor(score*100)+'%',36,ice,1)
   for(let v=0;v<=75;v++){const h=v%5===0?25:12;line(c,50+v*8.2,1143-h,2.4,h,a,v/75<=score?1:.25)}
   line(c,50,1154,615*score,1.6,a)
   if(k===4)text(c,360,252,'GENESIS',58,ice,3,S((i-265)/14)*(1-S((i-316)/12)),'bold sans-serif',419)
   c.restore()
  }
  if(j===6||j===15){
   const op=j===6?S((f-1)/10)*(1-S((f-39)/11)):S((f-3)/14)
   const final=j===15
   text(c,360,215+24*(1-op),final?high:'UNDERGROUND',final?71:112,ice,final?3:-1.65,op,final?'bold sans-serif':'BC',final?Math.min(602,high.length*54):610,!final)
   text(c,360,313,final?model:high,final?26:21,ice,4,op,'bold monospace',final?172:288)
   line(c,76,313,op*113,3.4,red);line(c,644-op*113,313,op*113,3.4,red)
   if(final){
    logo(c,1041,op)
    if(demo)text(c,360,1165,'PHOTO   /   CHICAGO MOTOR CARS',16,'#bacad9',2,op)
   }
  }
  if(i>778)line(c,0,0,W,H,'#01030a',S((i-778)/17))
  c.restore()
 }
 return draw
}
