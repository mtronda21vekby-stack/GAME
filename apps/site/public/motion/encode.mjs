// Offline 720p master. All time bases derive from the same frame index.
import { Muxer, ArrayBufferTarget } from './muxer.mjs'
const N = 796, FPS = 30, RATE = 48000, SAMPLES = N * RATE / FPS
const videoTime = i => Math.round(i * 1e6 / FPS)
const audioTime = n => Math.round(n * 1e6 / RATE)
const tick = (ms=0) => new Promise(resolve => setTimeout(resolve,ms))
function check(signal) {
  if(signal?.aborted) throw new DOMException('Сборка остановлена', 'AbortError')
}
function makeMux(){
  return new Muxer({
    target:new ArrayBufferTarget(),
    fastStart:'in-memory',
    video:{codec:'avc',width:720,height:1280,frameRate:FPS},
    audio:{codec:'aac',sampleRate:RATE,numberOfChannels:2}
  })
}
// This tiny parser handles only our two single-track, unfragmented local assets.
function readTrack(bytes,video) {
  const view = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const u = off=>view.getUint32(off)
  const bad = ()=>{ throw new Error('Не удалось прочитать локальную медиадорожку') }
  function box(name,start=0,end=bytes.length){
    for(let p=start;p+8<=end;){
      const size=u(p)
      if(size<8 || p+size>end) bad()
      if(String.fromCharCode(...bytes.subarray(p+4,p+8))===name) return [p+8,p+size]
      p+=size
    }
    bad()
  }
  let path=[0,bytes.length]
  for(const type of ['moov','trak','mdia','minf','stbl']) path=box(type,...path)
  const [sz]=box('stsz',...path),[co]=box('stco',...path),[sc]=box('stsc',...path)
  const n=u(sz+8), total=u(co+4), ruleCount=u(sc+4)
  if(n!==(video?N:Math.ceil(SAMPLES/1024)+1) || !total || total>n || !ruleCount) bad()
  let description
  if(video) {
    const [sd,end]=box('stsd',...path),[av,hi]=box('avc1',sd+8,end)
    const [ac,ae]=box('avcC',av+78,hi)
    description=bytes.slice(ac,ae)
  }
  const frames=[]
  let rule=0
  for(let c=1;c<=total;c++){
    if(rule+1<ruleCount && u(sc+8+12*(rule+1))===c) rule++
    let p=u(co+8+4*(c-1)),count=u(sc+12+12*rule)
    if(count>n) bad()
    for(let j=0;j<count;j++){
      const len=u(sz+4)||u(sz+12+4*frames.length)
      if(len<1 || p+len>bytes.length) bad()
      frames.push(bytes.subarray(p,p+len)); p+=len
    }
  }
  if(frames.length!==n) bad()
  return {frames,description}
}
function finish(mux,audio){
  // Trim one AAC encoder priming packet and end precisely on the last video frame.
  for(let i=1;i<audio.frames.length;i++){
    const t=audioTime((i-1)*1024)
    mux.addAudioChunkRaw(audio.frames[i],'key',t,audioTime(Math.min(SAMPLES,i*1024))-t)
  }
  mux.finalize()
  return new Blob([mux.target.buffer],{type:'video/mp4'})
}
async function supported(){
  if(!globalThis.VideoEncoder || !globalThis.VideoFrame) return null
  for(const codec of ['avc1.42001f','avc1.42E01F','avc1.4D401F']){
    const cfg={codec,width:720,height:1280,framerate:FPS,bitrate:10000000,latencyMode:'quality',avc:{format:'avc'}}
    try{ if((await VideoEncoder.isConfigSupported(cfg)).supported) return cfg }catch{}
  }
  return null
}
async function native(opts,config,audio){
  const {canvas,draw,onProgress,signal}=opts, mux=makeMux()
  let failure,count=0
  const encoder=new VideoEncoder({
    output(chunk,meta){
      try{
        if(Math.abs(chunk.timestamp-videoTime(count))>1) throw new Error('Неверный порядок кадров H.264')
        mux.addVideoChunk(chunk,meta)
        count++
      }catch(e){failure=e}
    },
    error(e){failure=e}
  })
  try{
    encoder.configure(config)
    for(let i=0;i<N;i++){
      check(signal)
      while(encoder.encodeQueueSize>5){
        if(failure) throw failure
        check(signal)
        await tick(3)
      }
      if(failure) throw failure
      draw(i)
      const frame=new VideoFrame(canvas,{timestamp:videoTime(i),duration:videoTime(i+1)-videoTime(i)})
      try{encoder.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
      onProgress?.((i+1)/(N+1))
      if(i%4===0) await tick()
    }
    await encoder.flush()
    check(signal)
    if(failure) throw failure
    if(count!==N) throw new Error('Пропущены кадры H.264')
    return finish(mux,audio)
  }finally{ if(encoder.state!=='closed') encoder.close() }
}
async function portable({canvas,draw,onProgress,signal},audio){
  const {default:HME}=await import('./h264.mjs')
  const ctx=canvas.getContext('2d')
  if(!ctx) throw new Error('Для экспорта нужен холст 2D')
  const h=await HME.createH264MP4Encoder()
  let data, initialized=false
  try{
    h.width=720; h.height=1280; h.frameRate=FPS; h.kbps=10000; h.groupOfPictures=60; h.speed=6
    h.initialize(); initialized=true
    for(let i=0;i<N;i++){
      check(signal)
      draw(i)
      const pixels=ctx.getImageData(0,0,720,1280).data
      h.addFrameRgba(new Uint8Array(pixels.buffer,pixels.byteOffset,pixels.byteLength))
      onProgress?.((i+1)/(N+1))
      if(i%3===0) await tick()
    }
    initialized=false; h.finalize()
    data=h.FS.readFile(h.outputFilename)
    h.FS.unlink(h.outputFilename)
  }finally{
    if(initialized) { try{h.finalize(); h.FS.unlink(h.outputFilename)}catch{} }
    h.delete()
  }
  check(signal)
  const mux=makeMux(), {frames,description}=readTrack(data,true)
  for(let i=0;i<N;i++){
    const key=(frames[i][4]&31)===5
    const meta=i?undefined:{decoderConfig:{codec:'avc1.42001f',description}}
    mux.addVideoChunkRaw(frames[i],key?'key':'delta',videoTime(i),videoTime(i+1)-videoTime(i),meta)
  }
  return finish(mux,audio)
}
export async function encode(opts){
  const {canvas,signal,onProgress}=opts
  check(signal)
  if(canvas.width!==720 || canvas.height!==1280) throw new Error('Для экспорта нужен кадр 720 × 1280')
  const response=await fetch(new URL('./soundtrack.m4a',import.meta.url),{signal})
  if(!response.ok) throw new Error('Не удалось загрузить саундтрек')
  const audio=readTrack(new Uint8Array(await response.arrayBuffer()),false)
  const config=await supported()
  let result
  if(config){
    try{result=await native(opts,config,audio)}
    catch(e){ check(signal); console.warn('Аппаратная запись недоступна. Запускаем программную сборку MP4.',e) }
  }
  if(!result) result=await portable(opts,audio)
  check(signal)
  onProgress?.(1)
  return result
}
