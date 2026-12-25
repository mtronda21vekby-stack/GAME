import{c as Jt}from"/assets/arisa-v5/chunk-RBTVZWZK.js";function Lt(E,e){let r=document.createElement("canvas"),f=r.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),u=new Image,d=[new Image,new Image,new Image,u],o=!1,n=[],s,i,m;E.append(r);function g(W,J,_,y){let v=_[3],V=Math.min(1.5,devicePixelRatio,Math.sqrt(13e5/(W*J)));if(s=r.width=l.width=Math.round(W*V),i=r.height=l.height=Math.round(J*V),!s||!i)return;let B=.5+(y<.6?.171:y<1.1?.153:.121)*y*i/s,x=.425;m!==v&&(m=v,d.forEach((L,h)=>{L.src=_[h]})),o=!1,n=Jt(s/i,B,x,e).map(({p:L,cx:h,cy:U,n:a,speed:N,group:S})=>{let D=new Path2D;for(let[T,H]of L)D.lineTo((T-h)*i,(H-U)*i);return D.closePath(),{path:D,cx:h,cy:U,n:a,speed:N,group:S,hx:B,hy:x}})}function w(W){if(W>1.98)return o&&(f.clearRect(0,0,s,i),o=!1),!1;if(!f||!u.complete||!u.naturalWidth||W<0)return!1;if(!o){let J=i/u.height,_=u.width*J,y=u.height*J;p.fillStyle="#030911",p.fillRect(0,0,s,i),p.drawImage(u,(s-_)/2,(i-y)/2,_,y),o=!0}f.clearRect(0,0,s,i);for(let{path:J,cx:_,cy:y,n:v,group:V,speed:C,hx:B,hy:x}of n){let L=_-B*s/i,h=y-x,U=Math.hypot(L,h)||1,a=Math.max(0,W-.006-Math.min(.28,U*.208)-(.012+.072*Math.min(1,U*2))*C),N=_+L/U*a*(C+.28),S=y+h/U*a*(.3+C)+a*a*(1.55+V);S>2.2||(f.save(),f.translate(N*i,S*i),f.rotate(a*(v-.5)*8),f.scale(Math.cos(a*(4+C)),1+.34*a),f.strokeStyle="rgba(195,235,255,.74)",f.lineWidth=1.8,f.stroke(J),f.clip(J),f.drawImage(l,-_*i,-y*i),f.restore())}return!0}return{prepare:g,show:w}}var M=(E,e)=>E+Math.random()*(e-E);var ft=class{constructor(){this.enabled=!1,this.ctx=null,this.bus=null,this._away=!1,this._sync=this._sync.bind(this),this._leave=()=>{this._away=!0,this._sync()},this._return=()=>{this._away=!1,this._sync()},document.addEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.addEventListener(e,this._leave);for(let e of["focus","pageshow"])window.addEventListener(e,this._return)}get audible(){return this.enabled&&!this._away&&!document.hidden}toggle(){return this.set(!this.enabled)}set(e){if(e){if(!this.ctx||this.ctx.state==="closed"){let r=window.AudioContext||window.webkitAudioContext;if(!r)return!1;try{this.ctx=new r,this._buffers()}catch{return this.enabled=!1,!1}}this._away=!1}return this.enabled=!!e,this._sync(),this.enabled}_buffers(){let e=this.ctx,r=e.sampleRate,l=(this.noise=e.createBuffer(1,Math.round(r*4.7),r)).getChannelData(0);for(let u=0;u<l.length;u++)l[u]=Math.random()*2-1;let p=this.room=e.createBuffer(2,Math.round(r*1.45),r);for(let u=0;u<2;u++){let d=p.getChannelData(u),o=0;for(let n=Math.round(.021*r);n<d.length;n++){let s=n/r;o+=(M(-1,1)-o)*(.55*Math.exp(-s*3)+.09),d[n]=o*Math.exp(-5.1*s)}for(let n of[.014,.035,.053,.085])d[Math.round(r*(n+M(0,.004)))]+=M(.7,1.4)*Math.exp(-n*7)}}_sync(){let e=this.ctx;if(e){if(this.audible){e.state!=="running"&&e.resume().catch(()=>{}),this.bus||this._start();return}if(this.bus){let r=this.bus;this.bus=null;let f=this.enabled||document.hidden?0:.025,l=e.currentTime+f;r.out.gain.cancelScheduledValues(e.currentTime),r.out.gain.setValueAtTime(r.out.gain.value,e.currentTime),r.out.gain.linearRampToValueAtTime(0,l);for(let u of r.sources)try{u.stop(l)}catch{}let p=()=>{r.out.disconnect(),!this.bus&&e.state==="running"&&e.suspend().catch(()=>{})};f?setTimeout(p,42):p()}}}_start(){let e=this.ctx,r=e.currentTime,f=e.createGain();f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(.73,r+.065),f.connect(e.destination);let l=e.createDynamicsCompressor();l.threshold.value=-13,l.knee.value=8,l.ratio.value=7,l.attack.value=.003,l.release.value=.21,l.connect(f);let p=e.createBiquadFilter();p.type="highpass",p.frequency.value=25,p.Q.value=.57,p.connect(l);let u=e.createConvolver();u.buffer=this.room;let d=e.createGain();d.gain.value=.235,u.connect(d),d.connect(p);let o=e.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.83,r+1.5),o.connect(p),this.bus={out:f,mix:p,reverb:u,bed:o,sources:new Set,last:{}};for(let[n,s,i]of[[1,.056,0],[1.0053,.031,-.24],[1.4992,.019,.25],[2,.014,.19],[2.0063,.012,-.42],[3,.006,.54],[4.001,.003,-.35]]){let m=e.createOscillator(),g=e.createGain();m.frequency.value=43.6535*n,g.gain.value=s,m.connect(g),this._pan(g,i).connect(o),this._run(m,r)}for(let n of[-1,1]){let s=e.createBufferSource(),i=e.createBiquadFilter();s.buffer=this.noise,s.loop=!0,s.playbackRate.value=n===1?.875:.965,i.type="bandpass",i.frequency.value=980+n*170,i.Q.value=.59;let m=e.createOscillator(),g=e.createGain();m.frequency.value=.055+n*.012,g.gain.value=460,m.connect(g),g.connect(i.frequency);let w=e.createGain();w.gain.value=.021,s.connect(i),i.connect(w),this._pan(w,.7*n).connect(o),this._run(m,r),this._run(s,r,null,n===1?1.6:0)}}_run(e,r,f=null,l=null){let p=this.bus.sources;p.add(e),e.onended=()=>{p.delete(e),e.disconnect()},l===null?e.start(r):e.start(r,l),f!==null&&e.stop(f)}_pan(e,r){if(!r||!this.ctx.createStereoPanner)return e;let f=this.ctx.createStereoPanner();return f.pan.value=r,e.connect(f),f}play(e,r=0){if(!this.audible||!this.bus)return;let{ctx:f,bus:l}=this;f.state!=="running"&&f.resume().catch(()=>{});let p=f.currentTime;if(p-(l.last[e]??-10)<(e==="strike"?.25:.07))return;l.last[e]=p;let u=p+.006,d=(s,i,m,g,w,W,J)=>{let _=f.createGain();_.gain.setValueAtTime(0,i),_.gain.linearRampToValueAtTime(g,i+W),_.gain.exponentialRampToValueAtTime(2e-5,i+m),s.connect(_);let y=this._pan(_,w);y.connect(l.mix),J&&y.connect(l.reverb)},o=(s,i,m,g,w,W=0,J=.003,_="sine")=>{let y=f.createOscillator(),v=u+s;y.type=_,y.frequency.setValueAtTime(i,v),y.frequency.exponentialRampToValueAtTime(m,v+Math.min(.33,g*.75)),d(y,v,g,w,W,J,i>90),this._run(y,v,v+g+.01)},n=(s,i,m,g,w,W=0,J=.002,_=.78)=>{let y=f.createBufferSource(),v=f.createBiquadFilter(),V=u+s;y.buffer=this.noise,v.type="bandpass",v.Q.value=_,v.frequency.setValueAtTime(i,V),v.frequency.exponentialRampToValueAtTime(m,V+g*.8),y.connect(v),d(v,V,g,w,W,J,!0),this._run(y,V,V+g+.01,M(0,2))};switch(e){case"windup":n(0,830,240,.29,.069,r,.086,1.05),n(.094,2770,1640,.23,.032,-r*.65,.056),n(.155,670,1150,.23,.062,r*.82,.073);break;case"swing":case"cross":{let s=e==="cross",i=s?1:.77,m=s?.123:.106;n(0,192,770,.362,.25*i,r*1.18,m,.68),n(.031,860,3180,.225,.13*i,r,m*.78,.83),n(.06,3170,411,.158,.061*i,r*.69,m*.5,.68);break}case"knock":l.bed.gain.cancelScheduledValues(u),l.bed.gain.setTargetAtTime(.35,u,.009),l.bed.gain.setTargetAtTime(.83,u+.104,.24),n(0,1230,227,.145,.56,r,.001),n(.006,376,108,.452,.46,r*.81,.004,.62),o(.001,184,48,.155,.39,r*.78,.0018),o(.006,85,51,.59,.285,r*.46,.005),o(.012,397,323,.192,.084,r*.92,.002,"triangle"),o(.019,829,809,.454,.053,r*1.06,.0018);for(let[s,i]of[.014,.023,.041,.059,.098,.146,.294,.503].entries()){let m=s%2===0?-1:1,g=r*.62+m*(.07+.067*s),w=M(1510,3450),W=.174/(1+s*.37);n(i,w*1.64,1280,.052,W,g,8e-4,1.05),o(i+.002,w,w*.977,.096,W*.221,g,.001)}break;case"passage":l.bed.gain.setTargetAtTime(.16,u,.28),n(0,146,2430,1.15,.19,-.23,.64,.42),n(.55,2180,275,1.67,.112,.41,.55,.79),o(0,49,34,1.17,.13,-.14,.57),o(.82,96,41,1.4,.22,.14,.062);for(let[s,i]of[6,9,13.5,18,26.99].entries())o(.46+s*.078,43.6535*i*1.041,43.6535*i,1.46-s*.071,.046-s*.005,s*.29-.62,.14),o(.57+s*.07,43.6535*i*2.004,43.6535*i*2,.94,.018,.57-s*.29,.097);break;case"strike":l.bed.gain.cancelScheduledValues(u),l.bed.gain.setTargetAtTime(.23,u,.013),l.bed.gain.setTargetAtTime(.83,u+.19,.35),o(0,181,44,.188,.43,r*.68),n(.002,1280,295,.14,.438,r,.001,.77),n(.036,2480,5800,.54,.133,.06,.063,.96),o(.013,66,36,1.48,.39,0,.016),o(.011,109,79,.65,.155,r*.52,.004,"triangle"),n(0,2380,490,.165,.546,r*1.05),n(.011,518,140,.76,.46,r*.61),n(.033,5230,3910,.45,.19,.16);for(let[s,i,m]of[[0,815,.088],[.009,1283,.06],[.022,2822,.044]])o(s,i,i*.97,.43,m,r,.001);for(let s=0;s<13;s++){let i=.017+(s/13)**1.9*1.05+M(0,.024),m=M(1540,4370),g=M(-.86,.86),w=.045*(1-s/15);o(i,m,m*.993,M(.12,.55),w,g,.001),o(i,m*1.54,m*1.52,.159,w*.39,g,.001),n(i,6100,3400,.064,w*2.1,g,.001)}break;case"touch":o(0,127,65,.44,.155),n(0,1530,790,.165,.072,.25),o(.014,523,523,.54,.036,.28,.009),o(.042,786,785,.48,.016,.38,.023);break;case"link":for(let[s,i]of[6,9,12,16].entries())o(s*.074,43.6535*i*.986,43.6535*i,.98,.052-s*.009,s*.19-.29,.018);n(0,1e3,3460,.515,.037,.23,.23);break;case"reset":n(0,2130,170,.81,.14,-.12,.265),o(0,521,174,.65,.042,.26,.081),o(.046,174,43.6,.902,.093,0,.24);break;case"tap":o(0,394,263,.129,.045,0,.001),n(0,1850,940,.084,.039);break}}dispose(){document.removeEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.removeEventListener(e,this._leave);for(let e of["focus","pageshow"])window.removeEventListener(e,this._return);this.set(!1),this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.ctx=null}};var Tt=`:host {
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
`;var bt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 31"><g fill="#f4fcfc"><path d="M0 4L12 12L17 25H8ZM14 14L24 0L34 14L29 25L24 16L19 25ZM36 12L48 4L40 25H31Z"/><path d="M9 27H39L37.5 30H10.5Z"/></g></svg>
`;var Ut="/assets/arisa-v5/cover1440-K3W55INT.webp";var Ot="/assets/arisa-v5/cover390-HPLUTBSM.webp";var Et="/assets/arisa-v5/cracked1440-FREPUZ7S.webp";var Vt="/assets/arisa-v5/cracked390-7AT5CUMP.webp";var dt=class{cursor=0;time=0;dwell=0;pinned=!1;focus=!1;fastTo=0;carry=0;enter=!1;get phase(){return this.cursor<2.48?"ready":this.cursor<5.06?"cracked":this.cursor<6.24?"breaking":this.cursor<9.34?"tracking":this.cursor<11.82?"transfer":"end"}get exploring(){return this.cursor>=5.06&&this.cursor<9.34}attend(){this.exploring&&!this.enter&&(this.dwell=2.45)}lock(e){this.pinned=e,this.dwell=e?0:1.56}zoom(){this.focus=!this.focus,this.lock(!0)}go(){this.exploring&&(this.enter=!0,this.lock(!1),this.dwell=0,this.cursor>=5.06+1.6&&(this.cursor=9.34))}cue(){this.cursor<2.48?this.cursor=Math.max(this.cursor,2.48-1.17):this.cursor<5.06&&(this.fastTo=5.06-1.29)}step(){this.carry=0,this.cursor<2.48?this.cursor=2.48+.83:this.cursor<5.06?(this.cursor=6.24+.92,this.lock(!0)):this.cursor=11.82,this.time=this.cursor}advance(e){this.time+=e,this.dwell=Math.max(0,this.dwell-e);let r=Math.min(this.carry,e*.19);this.carry-=r;let f=this.cursor>2.48+.375?Math.min(Math.max(0,this.fastTo-this.cursor),e*2.05):0,l=this.cursor+e+r+f,p=this.cursor<2.48?2.48:this.cursor<5.06?5.06:1/0;if(l>=p){this.carry+=l-p,this.cursor=p;return}if(this.exploring){let u=5.06+1.6;if(this.enter&&l>=u){this.cursor=9.34;return}if((this.dwell>0||this.pinned)&&l>=u){this.cursor=Math.max(this.cursor,u);return}}this.cursor=l}};var Kt="/assets/arisa-v5/open1440-RULJNKFV.webp";var Xt="/assets/arisa-v5/open390-OCDEZ3QJ.webp";var Ft="/assets/arisa-v5/cover768-6GTE6FDX.webp";var Zt="/assets/arisa-v5/cracked768-VIGQOQDP.webp";var zt="/assets/arisa-v5/open768-W7OU3BL2.webp";var Rt="/assets/arisa-v5/portrait1440-FCRIWUJ2.webp";var $t="/assets/arisa-v5/portrait768-AYDDGOCB.webp";var Mt="/assets/arisa-v5/portrait390-FY5IQQPB.webp";var Qt="/assets/arisa-v5/loadA390-OG53D3AX.webp";var Ct="/assets/arisa-v5/hitA390-ITJ24CKH.webp";var Dt="/assets/arisa-v5/loadB390-CEA476TV.webp";var qt="/assets/arisa-v5/hitB390-DNGLUIWF.webp";var At="/assets/arisa-v5/loadA768-4GR6SU7A.webp";var Pt="/assets/arisa-v5/hitA768-Q7AOC2YP.webp";var Yt="/assets/arisa-v5/loadB768-DRJ4P2VY.webp";var Bt="/assets/arisa-v5/hitB768-XR5FIHAI.webp";var It="/assets/arisa-v5/loadA1440-IQUNGXZ2.webp";var Ht="/assets/arisa-v5/hitA1440-66NBOORS.webp";var te="/assets/arisa-v5/loadB1440-BK4FAVK4.webp";var ee="/assets/arisa-v5/hitB1440-76I65NI5.webp";var Y=(E,e="0 0 24 24")=>'<svg aria-hidden="true" viewBox="'+e+'">'+E+"</svg>",Ue=Y('<path d="M5 2h5v20H5zm10 0h5v20h-5z"/>'),Oe=Y('<path d="M5 2l16 10L5 22Z"/>'),Ee=Y('<path d="M3.2 9a9.1 9.1 0 0 1 17.6.6M3 12.4 2.7 15M6.3 18.7c1.8-4.6-.2-7.7 2.5-10.1a5.35 5.35 0 0 1 8.82 4c0 4.9-1.3 7.6-1.8 8.6M9 21c1.5-2.4 1.56-6.45 1.6-8.8a1.65 1.65 0 0 1 3.3 0c0 3.6-.37 6.96-1.6 9.85M21 13c0 1.8-.34 3.6-.6 4.6" stroke-width="1.4"/>'),Ve=Y([4,10,18,9,14,6,3].map((E,e)=>'<path d="M'+(2+e*4)+" "+(12-E/2)+"v"+E+'"/>').join(""),"0 0 28 24"),kt=[[Qt,Ct,Dt,qt],[At,Pt,Yt,Bt],[It,Ht,te,ee]],wt=[702/1518,.75,1.6],Ne=[[Ot,Vt,Xt,Mt],[Ft,Zt,zt,$t],[Ut,Et,Kt,Rt]],Ke=Y('<path d="M3 12h17m-7-7 7 7-7 7"/>'),Xe=Y('<path d="M12 12C10 9.3 8.8 7 6.1 7a5 5 0 0 0 0 10c4.9 0 6.9-10 11.8-10a5 5 0 0 1 0 10c-2.7 0-4-2.4-5.9-5Z"/>'),Fe=E=>Y('<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.7 5.7M6.9 10h6.2'+(E?"":"M10 6.9v6.2")+'"/>');function qa(E=document.body,{onEnd:e=()=>{},onReveal:r=()=>{},onPassage:f=()=>{},sound:l=!1,autoplay:p=!0,embedded:u=!1}={}){let d=document.createElement("bc-breach"),o=d.attachShadow({mode:"open"}),n=document.activeElement;d.lang="ru",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","BLACKCROWN. Ариса разбивает стекло"),o.innerHTML=`<style>${Tt}</style><div class="shell"><div class="still"></div><canvas aria-hidden="true"></canvas></div>
 <section><header><div class="mark">${bt}BLACKCROWN</div>
 <button class="skip">Пропустить ${Y('<path d="m4 5 7 7-7 7m9-14 7 7-7 7" stroke-width="2"/>')}</button></header>
 <footer><button class="pause"></button>
 <button class="hit">${Ee}<span>Ударить по стеклу</span></button>
 <div class="explore" hidden><button class="pin" aria-pressed="false">${Xe}<span>Оставить Арису</span></button>
 <i></i><button class="zoom" aria-pressed="false"></button></div>
 <button class="sound" aria-pressed="false" aria-label="Звук"><span>Звук выкл.</span>${Ve}</button>
 <div class="progress"><b></b></div></footer></section>`,E.append(d);let s=t=>o.querySelector(t),i=s("canvas"),m=s("b"),g=s(".still"),w=s(".pause"),W=s(".hit"),J=s(".sound"),_=s(".skip"),y=s(".explore"),v=s(".pin"),V=s(".zoom"),C=new AbortController,{signal:B}=C,x=(t,c,k)=>t.addEventListener(c,k,{signal:B}),L=new ft,h={x:0,y:0,focus:!1,still:!1},U=matchMedia("(prefers-reduced-motion:reduce)"),a=new dt,N,S,D=!1,T=!1,H=0,tt=0,R=0,$=0,z=[],q,xt,_t,it=0,G=U.matches||!p,A=!1,ut=!1,st=0,vt=0,X;i.className="theatre";let pt=937+Math.floor(Math.random()*7e4);function mt(t){A=t,!G&&t&&!L.set(!0)&&(A=!1),(G||!t)&&L.set(!1),J.setAttribute("aria-pressed",String(A)),J.querySelector("span").textContent=A?"Звук вкл.":"Звук выкл."}function F(t){G=t,tt=0;let c=t?"Смотреть":"Пауза";w.setAttribute("aria-label",c),w.innerHTML=(t?Oe:Ue)+"<span>"+c+"</span>",d.toggleAttribute("data-paused",t),mt(A),t||I()}function ae(t){let[c,k,K,Z]=Ne[q];if(!N)return t<2.48?c:t<5.06?k:a.focus?Z:K;let[O,ht,at,ct]=kt[q];return t<2.48-.58?c:t<2.48?O:t<2.48+.203?ht:t<5.06-.705?k:t<5.06?at:t<5.06+.218&&!a.focus?ct:a.focus?Z:K}function gt(){let t=ae(a.cursor);xt!==t&&(g.style.backgroundImage="url("+t+")",xt=t)}function rt(t=!1){if(T)return;let c=d.clientWidth,k=d.clientHeight;if(!c||!k||!t&&c===R&&k===$)return;R=c,$=k,q=c/k<=.66?0:c/k<=1.1?1:2;let K=Math.max(0,(c-k*wt[q])/2),Z=K+Math.min(k*.067,c*.061),O=K>1?"linear-gradient(90deg, transparent "+K+"px, black "+Z+"px, black calc(100% - "+Z+"px), transparent calc(100% - "+K+"px))":"none";g.style.maskImage=O,g.style.webkitMaskImage=O,S||(gt(),N?.prepare(c,k,kt[q],wt[q])),S&&(S.resize(R,$,pt,...z),P(0))}function ot(){T||(S?.dispose(),S=null,i.hidden=!0,d.removeAttribute("data-active"),N??=Lt(s(".shell"),pt),N.prepare(R,$,kt[q],wt[q]),gt(),d.dataset.mode="poster")}function nt(){it=performance.now(),v.setAttribute("aria-pressed",String(a.pinned)),v.querySelector("span").textContent=a.pinned?"Автопереход":"Оставить Арису",v.title=a.pinned?"Включить автоматический переход":"Удерживать кадр с Арисой",V.innerHTML=Fe(a.focus)+"<span>"+(a.focus?"Дальше":"Ближе")+"</span>",V.setAttribute("aria-label",a.focus?"Общий план":"Крупный план"),V.setAttribute("aria-pressed",String(a.focus)),d.toggleAttribute("data-held",a.pinned),d.toggleAttribute("data-close",a.focus)}function ie(t){d.dataset.phase=_t=t;let c=t==="transfer",k=t==="tracking";W.hidden=a.cursor>=5.06,y.hidden=!k,t==="cracked"&&(W.querySelector("span").textContent="Разбить стекло"),(t==="breaking"||k)&&(_.innerHTML="К черепу "+Ke,k&&nt()),c&&!ut&&(ut=!0,L.play("passage"),r()),d.toggleAttribute("data-leave",c)}function P(t){if(!T){if(a.phase==="end"){et();return}if(a.phase!==_t&&ie(a.phase),a.phase==="transfer"&&f(a.cursor-9.34),h.focus=a.focus,h.still=G&&(U.matches||!p),S)try{S.frame(a.cursor,t,h,a.time)}catch(c){console.warn("BREACH",c),ot()}else N&&(gt(),N.show(a.cursor-5.06));m.style.transform="scaleX("+Math.min(1,a.cursor/11.82)+")"}}function et(){T||(T=!0,C.abort(),Gt.disconnect(),cancelAnimationFrame(H),d.remove(),L.dispose(),ut||r(),e(A),n&&n!==document.body&&n.isConnected&&n.focus({preventScroll:!0}),S?.dispose(),i.width=i.height=1)}function I(){!H&&!T&&D&&!G&&!document.hidden&&(H=requestAnimationFrame(se))}function se(t){if(H=0,T||G||document.hidden)return;let c=tt?t-tt:0,k=a.pinned&&a.phase==="tracking"&&t-it>1450;if(k&&tt&&c<31.5){I();return}let K=Math.min(85,c);tt=t;let Z=a.cursor;X?.down&&a.attend(),a.advance(K/1e3);for(let O of[2.48,5.06]){let ht=S?.point?.x??(O===2.48?.325:.66),at=(O===2.48?-1:1)*Math.max(.151,Math.abs(ht-.5)*1.47);Z<O-.526&&a.cursor>=O-.526&&L.play("windup",at);let ct=O-(O===2.48?.155:.18);Z<ct&&a.cursor>=ct&&L.play(O===2.48?"swing":"cross",at),Z<O&&a.cursor>=O&&L.play(O===2.48?"knock":"strike",at)}!k&&S&&vt<2&&c>40&&c<215&&a.cursor<9.34?++st>=10&&(vt++,st=0,S.lower(),rt(!0)):st=Math.max(0,st-.25),P(K),I()}function jt(){if(a.phase==="transfer"||(U.matches||!p)&&G)return et();a.go(),G&&F(!1),P(0)}function yt(t){if(!T){if(a.exploring){if(t){if(a.enter)return;a.lock(!0),nt(),G&&!U.matches&&F(!1)}else jt();return}if(a.cursor>=9.34){G&&F(!1);return}if((U.matches||!p)&&G){a.step(),P(0);return}if(t?.clientX!=null){let c=[t.clientX/R,t.clientY/$];a.cursor<2.48-.16?(z=c,S?.aimAt(...z)):a.cursor>=2.48&&a.cursor<5.06-.187&&(z=[z[0],z[1],...c],S?.aimAt(...z))}a.cue(),G&&F(!1),L.play("touch")}}function St(t){G||a.cursor>=9.34||(it=performance.now(),h.x=Math.max(-1,Math.min(1,t.clientX/R*2-1)),h.y=Math.max(-1,Math.min(1,t.clientY/$*2-1)),a.attend())}let Wt=t=>t.composedPath().some(c=>c instanceof HTMLButtonElement);x(d,"pointermove",t=>{X&&Math.hypot(t.clientX-X.x,t.clientY-X.y)>8&&(X.moved=!0),t.isPrimary&&St(t)}),x(d,"pointerdown",t=>{!t.isPrimary||Wt(t)||(X={x:t.clientX,y:t.clientY,moved:!1,down:!0},St(t))}),x(window,"pointerup",()=>{X&&(X.down=!1)}),x(d,"pointercancel",()=>{X=null,h.x=h.y=0}),x(d,"pointerleave",t=>{t.pointerType==="mouse"&&(h.x=h.y=0)}),x(d,"click",t=>{!Wt(t)&&!X?.moved&&yt(t),X=null}),x(w,"click",()=>F(!G)),x(W,"click",()=>yt()),x(J,"click",()=>{mt(!A),A&&L.play("tap")}),x(_,"click",()=>a.exploring?jt():et()),x(v,"click",()=>{a.enter||(a.lock(!a.pinned),nt(),G&&!U.matches&&F(!1),L.play("tap"))}),x(V,"click",()=>{a.enter||(a.zoom(),nt(),G&&!U.matches&&F(!1),G&&P(0),L.play("touch"))}),x(document,"keydown",t=>{if(!(t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Tab"){let c=Array.from(o.querySelectorAll("button")).filter(K=>K.offsetWidth),k=c.indexOf(o.activeElement)+(t.shiftKey?-1:1);o.activeElement||(k=t.shiftKey?c.length-1:0),c[(k+c.length)%c.length].focus({preventScroll:!0}),a.attend()}else if(t.key==="Escape")et();else if(t.key==="p"||t.code==="KeyP")F(!G);else if(t.key.startsWith("Arrow")&&a.exploring)it=performance.now(),t.key==="ArrowLeft"&&(h.x=Math.max(-1,h.x-.3)),t.key==="ArrowRight"&&(h.x=Math.min(1,h.x+.3)),t.key==="ArrowDown"&&(h.y=Math.min(1,h.y+.3)),t.key==="ArrowUp"&&(h.y=Math.max(-1,h.y-.3)),a.attend();else if((t.code==="Space"||t.key==="Enter")&&!o.activeElement)yt();else return;t.preventDefault()}}),x(window,"wheel",t=>{u&&Math.abs(t.deltaY)>14&&!t.ctrlKey&&!a.pinned&&et()}),x(document,"visibilitychange",()=>{tt=0,I()}),x(window,"pagehide",()=>{T||F(!0)}),x(U,"change",()=>{U.matches&&F(!0)}),x(i,"webglcontextlost",t=>{t.preventDefault(),ot()});let Gt=new ResizeObserver(()=>rt());return Gt.observe(d),rt(),F(G),mt(l),(async()=>{try{if(!window.WebGL2RenderingContext||!i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))ot();else{let{build:t}=await import("/assets/arisa-v5/scene-NUG4J4T5.js");if(T)return;let c=await t(i,{embedded:u,signal:B});if(T||N){c.dispose(),N&&!T&&(D=!0,P(0),I());return}let k=R,K=$,Z=z;try{c.resize(R,$,pt,...z),await c.preheat()}catch(O){throw c.dispose(),O}if(T||N){c.dispose(),N&&!T&&(D=!0,P(0),I());return}S=c,(k!==R||K!==$||Z!==z)&&rt(!0),S&&(d.dataset.mode="3d",d.setAttribute("data-active",""))}}catch(t){T||(console.warn("BREACH",t),ot())}T||(D=!0,P(0),I())})(),{finish:et,host:d}}export{qa as mount};
