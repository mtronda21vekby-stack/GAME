// This code is identical in the development runner and in the downloadable site's worker.
// The two framings help keep the ground out of the subject mask.
export const examples=[1,2,3,4,5,6,7,9,50,54].map(i=>'rr/c'+i+'.jpg')
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)), N=320,K=N*N
async function infer(ort,model,c,image,pad){
  const scale=280/Math.max(image.width,image.height)
  const x=pad?Math.round((N-scale*image.width)/2):0,y=pad?Math.round((N-scale*image.height)/2):0
  const w=N-2*x,h=N-2*y
  c.fillStyle='#737373';c.fillRect(0,0,N,N);c.imageSmoothingQuality='high'
  c.drawImage(image,x,y,w,h)
  const pixels=c.getImageData(0,0,N,N).data, values=new Float32Array(3*K)
  let hi=1
  for(let i=0;i<pixels.length;i+=4)hi=Math.max(hi,pixels[i],pixels[i+1],pixels[i+2])
  for(let i=0;i<K;i++){
    values[i]=(pixels[4*i]/hi-.485)/.229
    values[i+K]=(pixels[4*i+1]/hi-.456)/.224
    values[i+2*K]=(pixels[4*i+2]/hi-.406)/.225
  }
  const input=new ort.Tensor('float32',values,[1,3,N,N])
  const key=model.outputNames[0]
  const target=(await model.run({[model.inputNames[0]]:input},[key]))[key]
  const q=target.data
  let low=Infinity,high=-Infinity
  for(let i=0;i<K;i++){low=Math.min(low,q[i]);high=Math.max(high,q[i])}
  const plane=new Float32Array(K)
  for(let i=0;i<K;i++){
    const fx=x+((i%N)+.5)*w/N-.5, fy=y+((i/N|0)+.5)*h/N-.5
    const ix=fx|0,iy=fy|0,m=ix+iy*N,a=fx-ix,b=fy-iy
    const z=pad?(q[m]*(1-a)+q[m+1]*a)*(1-b)+(q[m+N]*(1-a)+q[m+N+1]*a)*b:q[i]
    plane[i]=(z-low)/(high-low+1e-8)
  }
  target.dispose?.();input.dispose?.()
  return plane
}
function connected(v){
 const label=new Uint32Array(K),queue=new Uint32Array(K)
 let best=0,idx=0,mass=0
 for(let seed=0;seed<K;seed++){
  if(label[seed]||v[seed]<.55)continue
  let end=1,bias=0;queue[0]=seed;label[seed]=++idx
  for(let a=0;a<end;a++){
   const p=queue[a],x=p%N,y=(p/N)|0
   bias+=1-.000016*((x-160)**2+(y-160)**2)
   for(let t=0;t<4;t++){
    const j=p+[-1,1,-320,320][t]
    if(!label[j]&&v[j]>.55&&!(t===0&&x===0||t===1&&x===319)){label[j]=idx;queue[end++]=j}
   }
  }
  if(bias>mass){mass=bias;best=idx}
 }
 let left=N,right=0,top=N,bot=0,area=0
 for(let i=0;i<K;i++){
  if(!best||label[i]!==best){v[i]=0;continue}
  const x=i%N,y=(i/N)|0
  if(v[i]>.67){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bot=Math.max(bot,y);area++}
 }
 const box=[left,top,right+1,bot+1]
 return {box,area:area/K}
}
export async function analyze({ort,model,image,mk,step}){
 const scratch=mk(N,N),ctx=scratch.getContext('2d',{willReadFrequently:true})
 const a=await infer(ort,model,ctx,image,false)
 step?.()
 const b=await infer(ort,model,ctx,image,true)
 for(let i=0;i<K;i++)a[i]=Math.min(a[i],b[i])*.88+Math.max(a[i],b[i])*.12
 const {box,area}=connected(a)
 // Non-car closeups and fragmented masks remain available for full-bleed cuts.
 const bad=area<.078||area>.944
 if(bad){box.splice(0,4,0,0,N,N);a.fill(1)}
 const [x0,y0,x1,y1]=box
 const w=x1-x0,h=y1-y0
 const aspect=w/h*(image.width/image.height)
 const z=Math.min(1136/(w/N*image.width),1064/(h/N*image.height),1)
 const W=Math.round(w/N*image.width*z),H=Math.round(h/N*image.height*z)
 const original=mk(W,H),o=original.getContext('2d',{willReadFrequently:true})
 o.imageSmoothingQuality='high'
 o.drawImage(image,x0/N*image.width,y0/N*image.height,w/N*image.width,h/N*image.height,0,0,W,H)
 const src=o.getImageData(0,0,W,H)
 const mono=new Uint8Array(W*H)
 const arr=src.data
 for(let i=0;i<mono.length;i++)mono[i]=.237*arr[i*4]+.65*arr[i*4+1]+.113*arr[i*4+2]
 let mid=0,total=0,texture=0,grad=0,shine=0,sym=0,count=0
 const alpha=new Uint8ClampedArray(W*H)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=clamp(x0+(i+.5)*w/W-.5,0,318.99),y=clamp(y0+(j+.5)*h/H-.5,0,318.99)
  const s=(x|0)+(y|0)*N,fx=x-(x|0),fy=y-(y|0)
  const v=(a[s]*(1-fx)+a[s+1]*fx)*(1-fy)+(a[s+320]*(1-fx)+a[s+321]*fx)*fy
  const n=i+j*W,l=mono[n]
  alpha[n]=clamp((v-.574)*4.38)*255
  if(alpha[n]<130)continue
  if(j/H>.31&&j/H<.75&&i/W>.22&&i/W<.78){
   mid++
   grad+=Math.abs(l-mono[n-W*2])
   texture+=Math.abs(l-mono[n+2])
   sym+=Math.abs(l-mono[j*W+W-i-1])
  }
  count++;total+=l
  if(l>134)shine++
 }
 if(H<60||W<85||!mid)throw new Error('Нужны более крупные и чёткие фото автомобиля.')
 // A bonnet can look like the leading half of a car to a saliency detector.
 // Reject oversized crops, an absent roof line and the bright top of a hood.
 let roofLight=0,roofPixels=0,roofWidth=0
 for(let yy=Math.floor(H*.09);yy<H*.245;yy+=2){
  let filled=0
  for(let xx=0;xx<W;xx+=2){
   const j=yy*W+xx
   if(alpha[j]<160)continue
   roofLight+=mono[j];roofPixels++;filled+=2
  }
  roofWidth=Math.max(roofWidth,filled/W)
 }
 roofLight/=Math.max(1,roofPixels)
 const clipped=w/N>.735&&aspect<1.77&&(area>.422||roofWidth>.855||roofLight>148)
 const detail=bad||clipped||x0<3||x1>N-3||y1>N-4||y0<.071*N||aspect<1.04||shine/count<.085
 let whole
 if(detail){
  const ratio=Math.min(1,1536/Math.max(image.width,image.height))
  whole=mk(Math.round(image.width*ratio),Math.round(image.height*ratio))
  whole.getContext('2d').drawImage(image,0,0,whole.width,whole.height)
 }
 return {source:original,w:W,h:H,alpha,mono,aspect,area,avg:total/count,light:shine/count,edges:grad/mid,texture:texture/mid,sym:sym/mid,box,detail,bad,whole}
}
export function plan(images){
 // Assign shots by continuous features of the segmented subjects, never by filename.
 let body=images.filter(p=>!p.detail&&p.aspect<3.6)
 if(body.length<2)body=images.filter(p=>!p.bad)
 if(!body.length)throw Error('Не нашлось чёткого силуэта. Добавь общий план машины целиком.')
 const close=images.filter(p=>!body.includes(p))
 const pick=(list,score)=>list.reduce((a,b)=>score(a)>score(b)?a:b)
 const made=new Set()
 function take(group,score){
  const set=group.filter(v=>!made.has(v)),pool=set.length?set:group.length?group:body
  const item=pick(pool,score);made.add(item);return item
 }
 const front=take(body,p=>p.edges*.88-.41*p.texture-.22*p.sym-38*Math.abs(p.aspect-1.33))
 const profile=take(body,p=>p.aspect*21-p.sym*.026)
 const back=take(body,p=>-Math.abs(p.aspect-1.17)*57-p.sym*.44)
 const hero=take(body,p=>p.edges*.65-26*Math.abs(p.aspect-1.5)+p.light*8-Math.max(0,p.area-.39)*165)
 const side=take(body,p=>p.aspect+(.43*p.light))
 const quarter=take(body,p=>p.sym-.01*p.avg)
 const alt=take(body,p=>Math.abs(p.aspect-1.8))
 const rim=take(close,p=>-Math.abs(p.aspect-1)*25-p.avg*.06+p.texture*.20)
 const detail=take(close,p=>p.light*60+p.aspect+p.area*19)
 const inside=take(close,p=>-p.avg*.05)
 const slots=[side,rim,quarter,hero,profile,front,front,side,profile,alt,inside,quarter,alt,back,detail,hero]
 // Where the input is all wide shots or all details, still include each photo.
 const unused=images.filter(p=>!slots.includes(p))
 const reserve=[10,14,1,9,12,11,7,3,2,0]
 for(const p of unused){
  const k=reserve.findIndex(i=>slots.filter(other=>other===slots[i]).length>1)
  if(k>=0)slots[reserve.splice(k,1)[0]]=p
 }
 return slots
}
