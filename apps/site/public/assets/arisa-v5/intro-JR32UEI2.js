import{c as Kt}from"/assets/arisa-v5/chunk-RBTVZWZK.js";function Xt(T,e){let a=document.createElement("canvas"),f=a.getContext("2d"),d=document.createElement("canvas"),m=d.getContext("2d"),u=new Image,G=[new Image,new Image,new Image,u],c=!1,l=[],o,i,r;T.append(a);function p(y,v,S,h){let W=S[3],V=Math.min(1.5,devicePixelRatio,Math.sqrt(13e5/(y*v)));if(o=a.width=d.width=Math.round(y*V),i=a.height=d.height=Math.round(v*V),!o||!i)return;let tt=.5+(h<.6?.171:h<1.1?.153:.121)*h*i/o,at=.425;r!==W&&(r=W,G.forEach((Z,N)=>{Z.src=S[N]})),c=!1,l=Kt(o/i,tt,at,e).map(({p:Z,cx:N,cy:$,n:K,speed:x,group:E})=>{let k=new Path2D;for(let[X,s]of Z)k.lineTo((X-N)*i,(s-$)*i);return k.closePath(),{path:k,cx:N,cy:$,n:K,speed:x,group:E,hx:tt,hy:at}})}function w(y){if(y>1.98)return c&&(f.clearRect(0,0,o,i),c=!1),!1;if(!f||!u.complete||!u.naturalWidth||y<0)return!1;if(!c){let v=i/u.height,S=u.width*v,h=u.height*v;m.fillStyle=r.includes("/daylight-v1/")?"#f3f2f7":"#030911",m.fillRect(0,0,o,i),m.drawImage(u,(o-S)/2,(i-h)/2,S,h),c=!0}f.clearRect(0,0,o,i);for(let{path:v,cx:S,cy:h,n:W,group:V,speed:q,hx:tt,hy:at}of l){let Z=S-tt*o/i,N=h-at,$=Math.hypot(Z,N)||1,K=Math.max(0,y-.006-Math.min(.28,$*.208)-(.012+.072*Math.min(1,$*2))*q),x=S+Z/$*K*(q+.28),E=h+N/$*K*(.3+q)+K*K*(1.55+V);E>2.2||(f.save(),f.translate(x*i,E*i),f.rotate(K*(W-.5)*8),f.scale(Math.cos(K*(4+q)),1+.34*K),f.strokeStyle="rgba(195,235,255,.74)",f.lineWidth=1.8,f.stroke(v),f.clip(v),f.drawImage(d,-S*i,-h*i),f.restore())}return!0}return{prepare:p,show:w}}var P=(T,e)=>T+Math.random()*(e-T);var ht=class{constructor(){this.enabled=!1,this.ctx=null,this.bus=null,this._away=!1,this._sync=this._sync.bind(this),this._leave=()=>{this._away=!0,this._sync()},this._return=()=>{this._away=!1,this._sync()},document.addEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.addEventListener(e,this._leave);for(let e of["focus","pageshow"])window.addEventListener(e,this._return)}get audible(){return this.enabled&&!this._away&&!document.hidden}toggle(){return this.set(!this.enabled)}set(e){if(e){if(!this.ctx||this.ctx.state==="closed"){let a=window.AudioContext||window.webkitAudioContext;if(!a)return!1;try{this.ctx=new a,this._buffers()}catch{return this.enabled=!1,!1}}this._away=!1}return this.enabled=!!e,this._sync(),this.enabled}_buffers(){let e=this.ctx,a=e.sampleRate,d=(this.noise=e.createBuffer(1,Math.round(a*4.7),a)).getChannelData(0);for(let u=0;u<d.length;u++)d[u]=Math.random()*2-1;let m=this.room=e.createBuffer(2,Math.round(a*1.45),a);for(let u=0;u<2;u++){let G=m.getChannelData(u),c=0;for(let l=Math.round(.021*a);l<G.length;l++){let o=l/a;c+=(P(-1,1)-c)*(.55*Math.exp(-o*3)+.09),G[l]=c*Math.exp(-5.1*o)}for(let l of[.014,.035,.053,.085])G[Math.round(a*(l+P(0,.004)))]+=P(.7,1.4)*Math.exp(-l*7)}}_sync(){let e=this.ctx;if(e){if(this.audible){e.state!=="running"&&e.resume().catch(()=>{}),this.bus||this._start();return}if(this.bus){let a=this.bus;this.bus=null;let f=this.enabled||document.hidden?0:.025,d=e.currentTime+f;a.out.gain.cancelScheduledValues(e.currentTime),a.out.gain.setValueAtTime(a.out.gain.value,e.currentTime),a.out.gain.linearRampToValueAtTime(0,d);for(let u of a.sources)try{u.stop(d)}catch{}let m=()=>{a.out.disconnect(),!this.bus&&e.state==="running"&&e.suspend().catch(()=>{})};f?setTimeout(m,42):m()}}}_start(){let e=this.ctx,a=e.currentTime,f=e.createGain();f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(.73,a+.065),f.connect(e.destination);let d=e.createDynamicsCompressor();d.threshold.value=-13,d.knee.value=8,d.ratio.value=7,d.attack.value=.003,d.release.value=.21,d.connect(f);let m=e.createBiquadFilter();m.type="highpass",m.frequency.value=25,m.Q.value=.57,m.connect(d);let u=e.createConvolver();u.buffer=this.room;let G=e.createGain();G.gain.value=.235,u.connect(G),G.connect(m);let c=e.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.83,a+1.5),c.connect(m),this.bus={out:f,mix:m,reverb:u,bed:c,sources:new Set,last:{}};for(let[l,o,i]of[[1,.056,0],[1.0053,.031,-.24],[1.4992,.019,.25],[2,.014,.19],[2.0063,.012,-.42],[3,.006,.54],[4.001,.003,-.35]]){let r=e.createOscillator(),p=e.createGain();r.frequency.value=43.6535*l,p.gain.value=o,r.connect(p),this._pan(p,i).connect(c),this._run(r,a)}for(let l of[-1,1]){let o=e.createBufferSource(),i=e.createBiquadFilter();o.buffer=this.noise,o.loop=!0,o.playbackRate.value=l===1?.875:.965,i.type="bandpass",i.frequency.value=980+l*170,i.Q.value=.59;let r=e.createOscillator(),p=e.createGain();r.frequency.value=.055+l*.012,p.gain.value=460,r.connect(p),p.connect(i.frequency);let w=e.createGain();w.gain.value=.021,o.connect(i),i.connect(w),this._pan(w,.7*l).connect(c),this._run(r,a),this._run(o,a,null,l===1?1.6:0)}}_run(e,a,f=null,d=null){let m=this.bus.sources;m.add(e),e.onended=()=>{m.delete(e),e.disconnect()},d===null?e.start(a):e.start(a,d),f!==null&&e.stop(f)}_pan(e,a){if(!a||!this.ctx.createStereoPanner)return e;let f=this.ctx.createStereoPanner();return f.pan.value=a,e.connect(f),f}play(e,a=0){if(!this.audible||!this.bus)return;let{ctx:f,bus:d}=this;f.state!=="running"&&f.resume().catch(()=>{});let m=f.currentTime;if(m-(d.last[e]??-10)<(e==="strike"?.25:.07))return;d.last[e]=m;let u=m+.006,G=(o,i,r,p,w,y,v)=>{let S=f.createGain();S.gain.setValueAtTime(0,i),S.gain.linearRampToValueAtTime(p,i+y),S.gain.exponentialRampToValueAtTime(2e-5,i+r),o.connect(S);let h=this._pan(S,w);h.connect(d.mix),v&&h.connect(d.reverb)},c=(o,i,r,p,w,y=0,v=.003,S="sine")=>{let h=f.createOscillator(),W=u+o;h.type=S,h.frequency.setValueAtTime(i,W),h.frequency.exponentialRampToValueAtTime(r,W+Math.min(.33,p*.75)),G(h,W,p,w,y,v,i>90),this._run(h,W,W+p+.01)},l=(o,i,r,p,w,y=0,v=.002,S=.78)=>{let h=f.createBufferSource(),W=f.createBiquadFilter(),V=u+o;h.buffer=this.noise,W.type="bandpass",W.Q.value=S,W.frequency.setValueAtTime(i,V),W.frequency.exponentialRampToValueAtTime(r,V+p*.8),h.connect(W),G(W,V,p,w,y,v,!0),this._run(h,V,V+p+.01,P(0,2))};switch(e){case"windup":l(0,830,240,.29,.069,a,.086,1.05),l(.094,2770,1640,.23,.032,-a*.65,.056),l(.155,670,1150,.23,.062,a*.82,.073);break;case"swing":case"cross":{let o=e==="cross",i=o?1:.77,r=o?.123:.106;l(0,192,770,.362,.25*i,a*1.18,r,.68),l(.031,860,3180,.225,.13*i,a,r*.78,.83),l(.06,3170,411,.158,.061*i,a*.69,r*.5,.68);break}case"knock":d.bed.gain.cancelScheduledValues(u),d.bed.gain.setTargetAtTime(.35,u,.009),d.bed.gain.setTargetAtTime(.83,u+.104,.24),l(0,1230,227,.145,.56,a,.001),l(.006,376,108,.452,.46,a*.81,.004,.62),c(.001,184,48,.155,.39,a*.78,.0018),c(.006,85,51,.59,.285,a*.46,.005),c(.012,397,323,.192,.084,a*.92,.002,"triangle"),c(.019,829,809,.454,.053,a*1.06,.0018);for(let[o,i]of[.014,.023,.041,.059,.098,.146,.294,.503].entries()){let r=o%2===0?-1:1,p=a*.62+r*(.07+.067*o),w=P(1510,3450),y=.174/(1+o*.37);l(i,w*1.64,1280,.052,y,p,8e-4,1.05),c(i+.002,w,w*.977,.096,y*.221,p,.001)}break;case"passage":d.bed.gain.setTargetAtTime(.16,u,.28),l(0,146,2430,1.15,.19,-.23,.64,.42),l(.55,2180,275,1.67,.112,.41,.55,.79),c(0,49,34,1.17,.13,-.14,.57),c(.82,96,41,1.4,.22,.14,.062);for(let[o,i]of[6,9,13.5,18,26.99].entries())c(.46+o*.078,43.6535*i*1.041,43.6535*i,1.46-o*.071,.046-o*.005,o*.29-.62,.14),c(.57+o*.07,43.6535*i*2.004,43.6535*i*2,.94,.018,.57-o*.29,.097);break;case"strike":d.bed.gain.cancelScheduledValues(u),d.bed.gain.setTargetAtTime(.23,u,.013),d.bed.gain.setTargetAtTime(.83,u+.19,.35),c(0,181,44,.188,.43,a*.68),l(.002,1280,295,.14,.438,a,.001,.77),l(.036,2480,5800,.54,.133,.06,.063,.96),c(.013,66,36,1.48,.39,0,.016),c(.011,109,79,.65,.155,a*.52,.004,"triangle"),l(0,2380,490,.165,.546,a*1.05),l(.011,518,140,.76,.46,a*.61),l(.033,5230,3910,.45,.19,.16);for(let[o,i,r]of[[0,815,.088],[.009,1283,.06],[.022,2822,.044]])c(o,i,i*.97,.43,r,a,.001);for(let o=0;o<13;o++){let i=.017+(o/13)**1.9*1.05+P(0,.024),r=P(1540,4370),p=P(-.86,.86),w=.045*(1-o/15);c(i,r,r*.993,P(.12,.55),w,p,.001),c(i,r*1.54,r*1.52,.159,w*.39,p,.001),l(i,6100,3400,.064,w*2.1,p,.001)}break;case"touch":c(0,127,65,.44,.155),l(0,1530,790,.165,.072,.25),c(.014,523,523,.54,.036,.28,.009),c(.042,786,785,.48,.016,.38,.023);break;case"link":for(let[o,i]of[6,9,12,16].entries())c(o*.074,43.6535*i*.986,43.6535*i,.98,.052-o*.009,o*.19-.29,.018);l(0,1e3,3460,.515,.037,.23,.23);break;case"reset":l(0,2130,170,.81,.14,-.12,.265),c(0,521,174,.65,.042,.26,.081),c(.046,174,43.6,.902,.093,0,.24);break;case"tap":c(0,394,263,.129,.045,0,.001),l(0,1850,940,.084,.039);break}}dispose(){document.removeEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.removeEventListener(e,this._leave);for(let e of["focus","pageshow"])window.removeEventListener(e,this._return);this.set(!1),this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.ctx=null}};var Ft=`:host {
  --edge: max(4vw, 20px);
  --top: max(3.6vh, 14px);
  position: fixed;
  inset: 0;
  overflow: hidden;
  z-index: 2147483600;
  isolation: isolate;
  display: block;
  color: #f3fbff;
  background: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  font:
    500 16px/1.1 Inter,
    System-ui,
    -apple-system,
    Arial,
    sans-serif;
  -webkit-user-select: none;
  user-select: none;
  touch-action: pinch-zoom;
  cursor: crosshair;
}
* {
  box-sizing: border-box;
}
.shell,
canvas,
.still {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.shell {
  background: #030911;
  overflow: hidden;
}
canvas {
  display: block;
}
.still {
  background-position: center;
  background-size: auto 100%;
  background-repeat: no-repeat;
}
:host([data-active]) .still {
  visibility: hidden;
}
:host([data-active]) .shell,
:host([data-leave]) .shell {
  background: transparent;
}
:host([data-leave]) .still {
  opacity: 0;
  transition: opacity 1.85s cubic-bezier(0.46, 0, 0.39, 1);
}
:host([data-leave]) section {
  opacity: 0;
  transition: opacity 0.18s;
  pointer-events: none;
}
section {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
header,
footer {
  position: absolute;
  left: max(env(safe-area-inset-left), var(--edge));
  right: max(env(safe-area-inset-right), var(--edge));
  display: flex;
  align-items: center;
  justify-content: space-between;
  letter-spacing: 0.005em;
}
header {
  top: max(var(--top), env(safe-area-inset-top));
}
footer {
  bottom: max(calc(env(safe-area-inset-bottom) + 19px), 4vh);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 10px 14px;
}
button {
  font: inherit;
  color: inherit;
  cursor: pointer;
  padding: 0;
  margin: 0;
  border: 0;
  background: transparent;
  height: 46px;
  min-width: 44px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 11px;
  font-size: 15px;
  letter-spacing: -0.018em;
  touch-action: manipulation;
  pointer-events: auto;
  transition:
    color 0.15s,
    transform 0.18s;
  -webkit-tap-highlight-color: transparent;
  text-shadow: 0 1px 3px #0009;
}
button:hover {
  color: #b3f6ff;
}
button:active {
  transform: scale(0.96);
}
button:focus-visible {
  outline: 2px solid #9bf0ff;
  outline-offset: 4px;
  border-radius: 2px;
}
:host([data-leave]) button {
  pointer-events: none;
}
.mark {
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.132em;
  font-size: 16px;
  font-weight: 700;
  text-shadow: 0 2px 6px #0004;
}
.mark svg {
  width: 36px;
  height: auto;
  stroke: none;
  display: block;
}
svg {
  width: 21px;
  height: 21px;
  stroke: currentColor;
  stroke-width: 1.65;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.skip svg {
  width: 16px;
}
.sound {
  justify-self: end;
}
.pause {
  justify-self: start;
}
.sound svg {
  width: 30px;
  height: 25px;
}
:host(:not([data-paused])) .sound[aria-pressed="true"] path {
  animation: pulse 0.61s ease-in-out infinite alternate;
  transform-origin: center;
}
.sound path:nth-child(2n) {
  animation-delay: -0.23s;
}
.sound path:nth-child(3n) {
  animation-delay: -0.4s;
}
@keyframes pulse {
  to {
    transform: scaleY(0.4);
  }
}
.hit {
  letter-spacing: -0.024em;
  gap: 12px;
  font-size: clamp(16px, 1.15vw, 23px);
}
.hit svg {
  width: 32px;
  height: 32px;
  color: #b6f7ff;
  filter: drop-shadow(0 0 9px #51dfff72);
}
.pause svg {
  width: 16px;
  height: 17px;
  fill: currentColor;
  stroke: none;
}
.progress {
  grid-column: 1/-1;
  height: 1px;
  background: #d1faff44;
  position: relative;
}
.progress b {
  background: #e4faff;
  height: 100%;
  width: 100%;
  display: block;
  transform-origin: left;
  transform: scaleX(0);
}
.progress::before,
.progress::after {
  position: absolute;
  content: "";
  inset: -1px auto auto calc(100% * 2.48 / 11.82);
  height: 3px;
  width: 2px;
  background: #bdefff;
}
.progress::after {
  left: calc(100% * 5.06 / 11.82);
}
[hidden] {
  display: none !important;
}
@media (max-width: 680px), (max-height: 540px) {
  .mark {
    font-size: 13px;
    letter-spacing: 0.09em;
    gap: 8px;
  }
  .mark svg {
    width: 28px;
  }
  button {
    font-size: 14px;
    gap: 7px;
  }
  .sound span,
  .pause span {
    display: none;
  }
  .pause {
    margin-left: -12px;
  }
  .sound {
    margin-right: -8px;
  }
  .hit {
    gap: 6px;
    font-size: 15px;
  }
  footer {
    bottom: max(calc(16px + env(safe-area-inset-bottom)), 4vh);
    gap: 11px 0;
  }
  .hit svg {
    width: 26px;
    height: 26px;
  }
}
@media (max-width: 600px) and (min-aspect-ratio: 1/2) and (min-height: 580px) {
  footer {
    bottom: max(calc(13px + env(safe-area-inset-bottom)), 3.4vh);
  }
}
@media (max-height: 540px) {
  header {
    top: max(5px, env(safe-area-inset-top));
  }
  footer {
    bottom: max(8px, env(safe-area-inset-bottom));
    gap: 0;
  }
  .progress {
    display: none;
  }
  .hit {
    font-size: 14px;
  }
}
@media (max-width: 350px) {
  :host {
    --edge: 13px;
  }
  .hit {
    font-size: 14px;
  }
  .mark {
    font-size: 12px;
  }
  .skip {
    font-size: 13px;
  }
  .mark svg {
    width: 25px;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
  .progress {
    display: none;
  }
}
:host([data-leave][data-paused]) section {
  opacity: 1;
}
:host([data-leave][data-paused]) button {
  pointer-events: auto;
}
:host([data-leave]) .sound {
  grid-column: 3;
}

:host([data-leave][data-paused]) button {
  filter: drop-shadow(0 0 4px #030611);
}
@media (min-width: 1900px) and (min-height: 1080px) {
  .mark,
  button {
    font-size: min(1.05vw, 28px);
  }
  .mark {
    gap: 0.7vw;
  }
  .mark svg {
    width: 2.3vw;
  }
  .hit {
    font-size: min(1.15vw, 32px);
  }
  .hit svg {
    width: 2vw;
    height: 2vw;
  }
  .sound svg {
    width: 1.95vw;
    height: 1.65vw;
  }
  .skip svg,
  .pause svg {
    width: 1.1vw;
    height: 1.1vw;
  }
  button {
    height: 3.4vw;
    gap: 0.7vw;
  }
  footer {
    row-gap: 1vw;
  }
}
.sound {
  grid-column: 3;
}
.explore {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 1.38vw, 26px);
  animation: arrive 0.58s cubic-bezier(0.16, 0.86, 0.21, 1) backwards;
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(9px);
  }
}
.explore i {
  width: 1px;
  height: 19px;
  background: #acbacc5c;
}
.explore button {
  font-size: clamp(15px, 1.09vw, 27px);
  gap: 0.56em;
}
.explore svg {
  width: 1.46em;
  height: 1.46em;
  stroke: #a2ecff;
}
.zoom svg {
  width: 1.23em;
  height: 1.23em;
}
:host([data-phase="tracking"]) {
  cursor: default;
}
:host([data-phase="tracking"]) .skip svg,
:host([data-phase="breaking"]) .skip svg {
  width: 1.34em;
}
:host([data-held]) .pin svg {
  stroke: #ccb5ff;
}
:host([data-held]) .progress {
  opacity: 0;
}
:host([data-leave]) .progress {
  opacity: 0;
}
.progress {
  transition: opacity 0.25s;
}
:host([data-leave]) section {
  transition: opacity 0.42s;
}
@media (max-width: 620px) {
  .explore {
    gap: 9px;
  }
  .explore button {
    font-size: 14px;
  }
  .explore .zoom span {
    display: none;
  }
  .zoom svg {
    width: 21px;
    height: 21px;
  }
  .explore i {
    margin-left: 3px;
  }
}
@media (max-width: 359px) {
  .explore {
    gap: 4px;
  }
  .explore button {
    font-size: 13px;
  }
}
:host([data-phase="transfer"][data-paused]) button {
  pointer-events: auto;
}
:host(:not([data-active])) .theatre {
  visibility: hidden;
}
@media (prefers-reduced-motion: reduce) {
  :host([data-paused]) .explore .pin,
  :host([data-paused]) .explore i {
    display: none;
  }
}
`;var Zt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 31"><g fill="#f4fcfc"><path d="M0 4L12 12L17 25H8ZM14 14L24 0L34 14L29 25L24 16L19 25ZM36 12L48 4L40 25H31Z"/><path d="M9 27H39L37.5 30H10.5Z"/></g></svg>
`;var zt="/assets/arisa-v5/cover1440-K3W55INT.webp";var Rt="/assets/arisa-v5/cover390-HPLUTBSM.webp";var Mt="/assets/arisa-v5/cracked1440-FREPUZ7S.webp";var $t="/assets/arisa-v5/cracked390-7AT5CUMP.webp";var wt=class{cursor=0;time=0;dwell=0;pinned=!1;focus=!1;fastTo=0;carry=0;enter=!1;get phase(){return this.cursor<2.48?"ready":this.cursor<5.06?"cracked":this.cursor<6.24?"breaking":this.cursor<9.34?"tracking":this.cursor<11.82?"transfer":"end"}get exploring(){return this.cursor>=5.06&&this.cursor<9.34}attend(){this.exploring&&!this.enter&&(this.dwell=2.45)}lock(e){this.pinned=e,this.dwell=e?0:1.56}zoom(){this.focus=!this.focus,this.lock(!0)}go(){this.exploring&&(this.enter=!0,this.lock(!1),this.dwell=0,this.cursor>=5.06+1.6&&(this.cursor=9.34))}cue(){this.cursor<2.48?this.cursor=Math.max(this.cursor,2.48-1.17):this.cursor<5.06&&(this.fastTo=5.06-1.29)}step(){this.carry=0,this.cursor<2.48?this.cursor=2.48+.83:this.cursor<5.06?(this.cursor=6.24+.92,this.lock(!0)):this.cursor=11.82,this.time=this.cursor}advance(e,a=0){this.time+=e,this.dwell=Math.max(0,this.dwell-e);let f=Math.min(this.carry,e*.19);this.carry-=f;let d=this.cursor>2.48+.375?Math.min(Math.max(0,this.fastTo-this.cursor),e*2.05):0,m=this.cursor+e+f+Math.max(a,d),u=this.cursor<2.48?2.48:this.cursor<5.06?5.06:1/0;if(m>=u){this.carry+=m-u,this.cursor=u;return}if(this.exploring){let G=5.06+1.6;if(this.enter&&m>=G){this.cursor=9.34;return}if((this.dwell>0||this.pinned)&&m>=G){this.cursor=Math.max(this.cursor,G);return}}this.cursor=m}};var Ct="/assets/arisa-v5/open1440-RULJNKFV.webp";var Dt="/assets/arisa-v5/open390-OCDEZ3QJ.webp";var At="/assets/arisa-v5/cover768-6GTE6FDX.webp";var qt="/assets/arisa-v5/cracked768-VIGQOQDP.webp";var Yt="/assets/arisa-v5/open768-W7OU3BL2.webp";var Pt="/assets/arisa-v5/portrait1440-FCRIWUJ2.webp";var Bt="/assets/arisa-v5/portrait768-AYDDGOCB.webp";var It="/assets/arisa-v5/portrait390-FY5IQQPB.webp";var Ht="/assets/arisa-v5/loadA390-OG53D3AX.webp";var te="/assets/arisa-v5/hitA390-ITJ24CKH.webp";var ee="/assets/arisa-v5/loadB390-CEA476TV.webp";var ae="/assets/arisa-v5/hitB390-DNGLUIWF.webp";var ie="/assets/arisa-v5/loadA768-4GR6SU7A.webp";var se="/assets/arisa-v5/hitA768-Q7AOC2YP.webp";var re="/assets/arisa-v5/loadB768-DRJ4P2VY.webp";var oe="/assets/arisa-v5/hitB768-XR5FIHAI.webp";var ne="/assets/arisa-v5/loadA1440-IQUNGXZ2.webp";var ce="/assets/arisa-v5/hitA1440-66NBOORS.webp";var fe="/assets/arisa-v5/loadB1440-BK4FAVK4.webp";var le="/assets/arisa-v5/hitB1440-76I65NI5.webp";var H=(T,e="0 0 24 24")=>'<svg aria-hidden="true" viewBox="'+e+'">'+T+"</svg>",Ce=H('<path d="M5 2h5v20H5zm10 0h5v20h-5z"/>'),De=H('<path d="M5 2l16 10L5 22Z"/>'),Ae=H('<path d="M3.2 9a9.1 9.1 0 0 1 17.6.6M3 12.4 2.7 15M6.3 18.7c1.8-4.6-.2-7.7 2.5-10.1a5.35 5.35 0 0 1 8.82 4c0 4.9-1.3 7.6-1.8 8.6M9 21c1.5-2.4 1.56-6.45 1.6-8.8a1.65 1.65 0 0 1 3.3 0c0 3.6-.37 6.96-1.6 9.85M21 13c0 1.8-.34 3.6-.6 4.6" stroke-width="1.4"/>'),qe=H([4,10,18,9,14,6,3].map((T,e)=>'<path d="M'+(2+e*4)+" "+(12-T/2)+"v"+T+'"/>').join(""),"0 0 28 24"),de=[[Ht,te,ee,ae],[ie,se,re,oe],[ne,ce,fe,le]],xt=[702/1518,.75,1.6],ue=[[Rt,$t,Dt,It],[At,qt,Yt,Bt],[zt,Mt,Ct,Pt]],ge=T=>[390,768,1440].map(e=>T.map(a=>"/assets/daylight-v1/sun-"+a+e+".webp")),pe=ge(["loadA","hitA","loadB","hitB"]),me=ge(["cover","cracked","open","portrait"]),Ye=H('<path d="M3 12h17m-7-7 7 7-7 7"/>'),Pe=H('<path d="M12 12C10 9.3 8.8 7 6.1 7a5 5 0 0 0 0 10c4.9 0 6.9-10 11.8-10a5 5 0 0 1 0 10c-2.7 0-4-2.4-5.9-5Z"/>'),Be=T=>H('<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.7 5.7M6.9 10h6.2'+(T?"":"M10 6.9v6.2")+'"/>');function oi(T=document.body,{onEnd:e=()=>{},onReveal:a=()=>{},onPassage:f=()=>{},onReady:d=()=>{},onTracking:m=()=>{},leadIn:u=()=>0,sound:G=!1,autoplay:c=!0,daylight:l=()=>0,getTilt:o,embedded:i=!1}={}){let r=document.createElement("bc-breach"),p=r.attachShadow({mode:"open"}),w=document.activeElement;r.lang="ru",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","BLACKCROWN. Нора разбивает стекло"),p.innerHTML=`<style>${Ft}</style><div class="shell"><div class="still"></div><canvas aria-hidden="true"></canvas></div>
 <section><header><div class="mark">${Zt}BLACKCROWN</div>
 <button class="skip">Пропустить ${H('<path d="m4 5 7 7-7 7m9-14 7 7-7 7" stroke-width="2"/>')}</button></header>
 <footer><button class="pause"></button>
 <button class="hit">${Ae}<span>Ударить по стеклу</span></button>
 <div class="explore" hidden><button class="pin" aria-pressed="false">${Pe}<span>Оставить Нору</span></button>
 <i></i><button class="zoom" aria-pressed="false"></button></div>
 <button class="sound" aria-pressed="false" aria-label="Звук"><span>Звук выкл.</span>${qe}</button>
 <div class="progress"><b></b></div></footer></section>`,T.append(r);let y=t=>p.querySelector(t),v=y("canvas"),S=y("b"),h=y(".still"),W=y(".pause"),V=y(".hit"),q=y(".sound"),tt=y(".skip"),at=y(".explore"),Z=y(".pin"),N=y(".zoom"),$=new AbortController,{signal:K}=$,x=(t,n,g)=>t.addEventListener(n,g,{signal:K}),E=new ht,k={x:0,y:0,tiltX:0,tiltY:0,focus:!1,still:!1},X=matchMedia("(prefers-reduced-motion:reduce)"),s=new wt,ft=l()>=.5,ot=ft?pe:de,Gt=ft?me:ue,z,L,nt=!1,U=!1,lt=0,it=0,Q=0,C=0,D=[],A,Jt,Lt,st=0,_=X.matches||!c,I=!1,vt=!1,dt=0,bt=0,R;v.className="theatre";let _t=937+Math.floor(Math.random()*7e4);function jt(t){I=t,!_&&t&&!E.set(!0)&&(I=!1),(_||!t)&&E.set(!1),q.setAttribute("aria-pressed",String(I)),q.querySelector("span").textContent=I?"Звук вкл.":"Звук выкл."}function M(t){_=t,it=0;let n=t?"Смотреть":"Пауза";W.setAttribute("aria-label",n),W.innerHTML=(t?De:Ce)+"<span>"+n+"</span>",r.toggleAttribute("data-paused",t),jt(I),t||et()}function ye(t){let[n,g,b,F]=Gt[A];if(!z)return t<2.48?n:t<5.06?g:s.focus?F:b;let[O,Wt,ct,yt]=ot[A];return t<2.48-.58?n:t<2.48?O:t<2.48+.203?Wt:t<5.06-.705?g:t<5.06?ct:t<5.06+.218&&!s.focus?yt:s.focus?F:b}function ut(){let t=ye(s.cursor);Jt!==t&&(h.style.backgroundImage="url("+t+")",Jt=t)}function pt(t=!1){if(U)return;let n=r.clientWidth,g=r.clientHeight;if(!n||!g||!t&&n===Q&&g===C)return;Q=n,C=g,A=n/g<=.66?0:n/g<=1.1?1:2;let b=Math.max(0,(n-g*xt[A])/2),F=b+Math.min(g*.067,n*.061),O=b>1?"linear-gradient(90deg, transparent "+b+"px, black "+F+"px, black calc(100% - "+F+"px), transparent calc(100% - "+b+"px))":"none";h.style.maskImage=O,h.style.webkitMaskImage=O,L||(ut(),z?.prepare(n,g,ot[A],xt[A])),L&&(L.resize(Q,C,_t,...D),Y(0))}function mt(){U||(L?.dispose(),L=null,v.hidden=!0,r.removeAttribute("data-active"),z??=Xt(y(".shell"),_t),z.prepare(Q,C,ot[A],xt[A]),ut(),r.dataset.mode="poster")}function gt(){st=performance.now(),Z.setAttribute("aria-pressed",String(s.pinned)),Z.querySelector("span").textContent=s.pinned?"Автопереход":"Оставить Нору",Z.title=s.pinned?"Включить автоматический переход":"Удерживать кадр с Норой",N.innerHTML=Be(s.focus)+"<span>"+(s.focus?"Дальше":"Ближе")+"</span>",N.setAttribute("aria-label",s.focus?"Общий план":"Крупный план"),N.setAttribute("aria-pressed",String(s.focus)),r.toggleAttribute("data-held",s.pinned),r.toggleAttribute("data-close",s.focus)}function he(t){r.dataset.phase=Lt=t;let n=t==="transfer",g=t==="tracking";V.hidden=s.cursor>=5.06,at.hidden=!g,t==="cracked"&&(V.querySelector("span").textContent="Разбить стекло"),(t==="breaking"||g)&&(tt.innerHTML="К черепу "+Ye,g&&(gt(),m())),n&&!vt&&(vt=!0,E.play("passage"),a()),r.toggleAttribute("data-leave",n)}function Y(t){if(!U){if(s.phase==="end"){rt();return}if(s.phase!==Lt&&he(s.phase),s.phase==="transfer"&&f(s.cursor-9.34),k.daylight=l(),k.focus=s.focus,k.still=_&&(X.matches||!c),L)try{L.frame(s.cursor,t,k,s.time)}catch(n){console.warn("BREACH",n),mt()}else z&&(ut(),z.show(s.cursor-5.06));S.style.transform="scaleX("+Math.min(1,s.cursor/11.82)+")"}}function rt(){U||(U=!0,$.abort(),Nt.disconnect(),cancelAnimationFrame(lt),r.remove(),E.dispose(),vt||a(),e(I),w&&w!==document.body&&w.isConnected&&w.focus({preventScroll:!0}),L?.dispose(),v.width=v.height=1)}function et(){!lt&&!U&&nt&&!_&&!document.hidden&&(lt=requestAnimationFrame(ke))}function Tt(t){if(!o||!L)return;let n=!X.matches&&c?o():null,g=n?.x||0,b=n?.y||0;Math.abs(g-k.tiltX)+Math.abs(b-k.tiltY)>.003&&(st=t),k.tiltX=g,k.tiltY=b}function ke(t){if(lt=0,U||_||document.hidden)return;Tt(t);let n=it?t-it:0,g=s.pinned&&s.phase==="tracking"&&t-st>1450;if(g&&it&&n<31.5){et();return}let b=Math.min(85,n);it=t;let F=s.cursor;R?.down&&s.attend(),s.advance(b/1e3,u(F,b/1e3,2.48,5.06));for(let O of[2.48,5.06]){let Wt=L?.point?.x??(O===2.48?.325:.66),ct=(O===2.48?-1:1)*Math.max(.151,Math.abs(Wt-.5)*1.47);F<O-.526&&s.cursor>=O-.526&&E.play("windup",ct);let yt=O-(O===2.48?.155:.18);F<yt&&s.cursor>=yt&&E.play(O===2.48?"swing":"cross",ct),F<O&&s.cursor>=O&&E.play(O===2.48?"knock":"strike",ct)}!g&&L&&bt<2&&n>40&&n<215&&s.cursor<9.34?++dt>=10&&(bt++,dt=0,L.lower(),pt(!0)):dt=Math.max(0,dt-.25),Y(b),et()}function Ut(){if(s.phase==="transfer"||(X.matches||!c)&&_)return rt();s.go(),_&&M(!1),Y(0)}function St(t){if(!U){if(s.exploring){if(t){if(s.enter)return;s.lock(!0),gt(),_&&!X.matches&&M(!1)}else Ut();return}if(s.cursor>=9.34){_&&M(!1);return}if((X.matches||!c)&&_){s.step(),Y(0);return}if(t?.clientX!=null){let n=[t.clientX/Q,t.clientY/C];s.cursor<2.48-.16?(D=n,L?.aimAt(...D)):s.cursor>=2.48&&s.cursor<5.06-.187&&(D=[D[0],D[1],...n],L?.aimAt(...D))}s.cue(),_&&M(!1),E.play("touch")}}function Ot(t){_||s.cursor>=9.34||(st=performance.now(),k.x=Math.max(-1,Math.min(1,t.clientX/Q*2-1)),k.y=Math.max(-1,Math.min(1,t.clientY/C*2-1)),s.attend())}let Et=t=>t.composedPath().some(n=>n instanceof HTMLButtonElement);x(r,"pointermove",t=>{R&&Math.hypot(t.clientX-R.x,t.clientY-R.y)>8&&(R.moved=!0),t.isPrimary&&Ot(t)}),x(r,"pointerdown",t=>{!t.isPrimary||Et(t)||(R={x:t.clientX,y:t.clientY,moved:!1,down:!0},Ot(t))}),x(window,"pointerup",()=>{R&&(R.down=!1)}),x(r,"pointercancel",()=>{R=null,k.x=k.y=0}),x(r,"pointerleave",t=>{t.pointerType==="mouse"&&(k.x=k.y=0)}),x(r,"click",t=>{!Et(t)&&!R?.moved&&St(t),R=null}),x(W,"click",()=>M(!_)),x(V,"click",()=>St()),x(q,"click",()=>{jt(!I),I&&E.play("tap")}),x(tt,"click",()=>s.exploring?Ut():rt()),x(Z,"click",()=>{s.enter||(s.lock(!s.pinned),gt(),_&&!X.matches&&M(!1),E.play("tap"))}),x(N,"click",()=>{s.enter||(s.zoom(),gt(),_&&!X.matches&&M(!1),_&&Y(0),E.play("touch"))}),x(document,"keydown",t=>{if(!(t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Tab"){let n=Array.from(p.querySelectorAll("button")).filter(b=>b.offsetWidth),g=n.indexOf(p.activeElement)+(t.shiftKey?-1:1);p.activeElement||(g=t.shiftKey?n.length-1:0),n[(g+n.length)%n.length].focus({preventScroll:!0}),s.attend()}else if(t.key==="Escape")rt();else if(t.key==="p"||t.code==="KeyP")M(!_);else if(t.key.startsWith("Arrow")&&s.exploring)st=performance.now(),t.key==="ArrowLeft"&&(k.x=Math.max(-1,k.x-.3)),t.key==="ArrowRight"&&(k.x=Math.min(1,k.x+.3)),t.key==="ArrowDown"&&(k.y=Math.min(1,k.y+.3)),t.key==="ArrowUp"&&(k.y=Math.max(-1,k.y-.3)),s.attend();else if((t.code==="Space"||t.key==="Enter")&&!p.activeElement)St();else return;t.preventDefault()}});function Vt(){let t=l()>=.5;r.toggleAttribute("data-day",t),t!==ft&&(ft=t,Gt=t?me:ue,ot=t?pe:de,L||(ut(),z?.prepare(Q,C,ot[A],xt[A]))),!(!nt||U)&&(st=performance.now(),s.attend(),_&&!document.hidden&&Y(0))}Vt(),x(window,"blackcrown:daylight",Vt),x(window,"wheel",t=>{i&&Math.abs(t.deltaY)>14&&!t.ctrlKey&&!s.pinned&&rt()}),x(document,"visibilitychange",()=>{it=0,et()}),x(window,"pagehide",()=>{U||M(!0)}),x(X,"change",()=>{X.matches&&M(!0)}),x(v,"webglcontextlost",t=>{t.preventDefault(),mt()});let Nt=new ResizeObserver(()=>pt());return Nt.observe(r),pt(),M(_),jt(G),(async()=>{try{if(!window.WebGL2RenderingContext||!v.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))mt();else{let{build:t}=await import("/assets/arisa-v5/scene-GE2NXG6S.js");if(U)return;let n=await t(v,{embedded:i,signal:K});if(U||z){n.dispose(),z&&!U&&(nt=!0,Y(0),et());return}let g=Q,b=C,F=D;try{n.resize(Q,C,_t,...D),await n.preheat()}catch(O){throw n.dispose(),O}if(U||z){n.dispose(),z&&!U&&(nt=!0,Y(0),et());return}L=n,(g!==Q||b!==C||F!==D)&&pt(!0),L&&(r.dataset.mode="3d",r.setAttribute("data-active",""))}}catch(t){U||(console.warn("BREACH",t),mt())}U||(nt=!0,_||Tt(performance.now()),Y(0),d(!_&&!!L),et())})(),{finish:rt,host:r}}export{oi as mount};
