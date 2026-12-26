import * as ort from './models/ort.wasm.min.mjs'
import {analyze, examples} from './analyze.mjs'
import {createMovie} from './movie.mjs'
import {encode} from './encode.mjs'

const asset=name=>new URL(name,import.meta.url)
const mk=(w,h)=>new OffscreenCanvas(w,h)
async function resource(path){
 const response=await fetch(asset(path))
 if(!response.ok||/text\/html/i.test(response.headers.get('content-type')||''))throw Error('Не загрузился файл студии. Проверь соединение и повтори.')
 return response
}
async function image(value){
 const file=typeof value==='string'?await (await resource(value)).blob():value
 let b
 try{b=await createImageBitmap(file,{imageOrientation:'from-image'})}catch{throw Error('Не удалось открыть фото. Выбери JPG, PNG или WebP.')}
 if(Math.min(b.width,b.height)<160||b.width*b.height>64000000){b.close();throw Error('Проверь размер снимков. Минимальная сторона 160 пикселей, максимум 64 Мп.')}
 return b
}
async function type(){
 if(!self.fonts)return
 await Promise.all([['Title','title.ttf'],['Digits','type.ttf'],['BC','BarlowCondensed_700Bold_Italic.ttf']].map(async ([name,file])=>{
  const face=await new FontFace(name,await (await resource(file)).arrayBuffer()).load()
  self.fonts.add(face)
 }))
}
const send=(stage,value,extra={})=>postMessage({type:'progress',stage,value,...extra})
async function run({files,title}){
 const demo=!files.length, inputs=demo?examples:files
 if(inputs.length<5||inputs.length>10)throw Error('Выбери от 5 до 10 фотографий.')
 if(!globalThis.OffscreenCanvas)throw Error('Открой студию в свежей версии Chrome или Safari на компьютере.')
 send('Загружаем нейросеть',1)
 ort.env.wasm.numThreads=1
 ort.env.wasm.wasmPaths=asset('models/').href
 ort.env.wasm.proxy=false
 const fonts=type()
 const weights=await (await resource('models/u2netp.onnx')).arrayBuffer()
 const model=await ort.InferenceSession.create(new Uint8Array(weights),{executionProviders:['wasm'],graphOptimizationLevel:'all'})
 const items=[]
 const preview=mk(270,480),ctx=preview.getContext('2d')
 function screen(){
  const frame=preview.transferToImageBitmap();postMessage({type:'preview',frame},[frame])
 }
 try{
  for(let i=0;i<inputs.length;i++){
   const b=await image(inputs[i])
   const name='Отделяем фон · '+(i+1)+' / '+inputs.length
   const step=u=>send(name,4+(i+u)*43/inputs.length)
   ctx.fillStyle='#0a1118';ctx.fillRect(0,0,270,480)
   const w=Math.min(270,b.width/b.height*480),h=w*b.height/b.width
   ctx.drawImage(b,(270-w)/2,(480-h)/2,w,h);screen()
   try{step(0);items.push(await analyze({ort,model,mk,image:b,step:()=>step(.5)}));step(1)}finally{b.close()}
  }
 }finally{await model.release()}
 send('Выбираем ракурсы',47)
 const backgrounds=await Promise.all(['bay.png','shutter.png'].map(image))
 await fonts
 const canvas=mk(720,1280),paint=createMovie({items,canvas,mk,backgrounds,title,demo})
 const draw=i=>{
  paint(i)
  if(i%12===0||i===765){ctx.drawImage(canvas,0,0,270,480);screen()}
 }
 const blob=await encode({canvas,draw,onProgress:t=>{
  if(Math.round(t*797)%4===0)send(t<.42?'Собираем GENESIS':t<.977?'Собираем UNDERGROUND':'Записываем MP4',48+51*t)
 }})
 postMessage({type:'done',blob})
}
self.onmessage=e=>run(e.data).catch(e=>{
 console.error(e)
 const msg=String(e?.message||'')
 postMessage({type:'error',message:/^[А-ЯЁ]/u.test(msg)?msg:'Не удалось собрать ролик на этом устройстве. Открой студию в Chrome на компьютере и повтори.'})
})
