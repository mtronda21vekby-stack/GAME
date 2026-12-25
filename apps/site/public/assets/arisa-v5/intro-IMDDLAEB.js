import{c as Ut}from"/assets/arisa-v5/chunk-RBTVZWZK.js";function Ot(b,e){let s=document.createElement("canvas"),f=s.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),d=new Image,O=[new Image,new Image,new Image,d],i=!1,n=[],o,a,u;b.append(s);function m(j,J,x,g){let S=x[3],V=Math.min(1.5,devicePixelRatio,Math.sqrt(13e5/(j*J)));if(o=s.width=l.width=Math.round(j*V),a=s.height=l.height=Math.round(J*V),!o||!a)return;let I=.5+(g<.6?.171:g<1.1?.153:.121)*g*a/o,H=.425;u!==S&&(u=S,O.forEach((y,W)=>{y.src=x[W]})),i=!1,n=Ut(o/a,I,H,e).map(({p:y,cx:W,cy:h,n:G,speed:r,group:C})=>{let D=new Path2D;for(let[ot,K]of y)D.lineTo((ot-W)*a,(K-h)*a);return D.closePath(),{path:D,cx:W,cy:h,n:G,speed:r,group:C,hx:I,hy:H}})}function w(j){if(j>1.98)return i&&(f.clearRect(0,0,o,a),i=!1),!1;if(!f||!d.complete||!d.naturalWidth||j<0)return!1;if(!i){let J=a/d.height,x=d.width*J,g=d.height*J;p.fillStyle=u.includes("/daylight-v1/")?"#f3f2f7":"#030911",p.fillRect(0,0,o,a),p.drawImage(d,(o-x)/2,(a-g)/2,x,g),i=!0}f.clearRect(0,0,o,a);for(let{path:J,cx:x,cy:g,n:S,group:V,speed:z,hx:I,hy:H}of n){let y=x-I*o/a,W=g-H,h=Math.hypot(y,W)||1,G=Math.max(0,j-.006-Math.min(.28,h*.208)-(.012+.072*Math.min(1,h*2))*z),r=x+y/h*G*(z+.28),C=g+W/h*G*(.3+z)+G*G*(1.55+V);C>2.2||(f.save(),f.translate(r*a,C*a),f.rotate(G*(S-.5)*8),f.scale(Math.cos(G*(4+z)),1+.34*G),f.strokeStyle="rgba(195,235,255,.74)",f.lineWidth=1.8,f.stroke(J),f.clip(J),f.drawImage(l,-x*a,-g*a),f.restore())}return!0}return{prepare:m,show:w}}var q=(b,e)=>b+Math.random()*(e-b);var mt=class{constructor(){this.enabled=!1,this.ctx=null,this.bus=null,this._away=!1,this._sync=this._sync.bind(this),this._leave=()=>{this._away=!0,this._sync()},this._return=()=>{this._away=!1,this._sync()},document.addEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.addEventListener(e,this._leave);for(let e of["focus","pageshow"])window.addEventListener(e,this._return)}get audible(){return this.enabled&&!this._away&&!document.hidden}toggle(){return this.set(!this.enabled)}set(e){if(e){if(!this.ctx||this.ctx.state==="closed"){let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;try{this.ctx=new s,this._buffers()}catch{return this.enabled=!1,!1}}this._away=!1}return this.enabled=!!e,this._sync(),this.enabled}_buffers(){let e=this.ctx,s=e.sampleRate,l=(this.noise=e.createBuffer(1,Math.round(s*4.7),s)).getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;let p=this.room=e.createBuffer(2,Math.round(s*1.45),s);for(let d=0;d<2;d++){let O=p.getChannelData(d),i=0;for(let n=Math.round(.021*s);n<O.length;n++){let o=n/s;i+=(q(-1,1)-i)*(.55*Math.exp(-o*3)+.09),O[n]=i*Math.exp(-5.1*o)}for(let n of[.014,.035,.053,.085])O[Math.round(s*(n+q(0,.004)))]+=q(.7,1.4)*Math.exp(-n*7)}}_sync(){let e=this.ctx;if(e){if(this.audible){e.state!=="running"&&e.resume().catch(()=>{}),this.bus||this._start();return}if(this.bus){let s=this.bus;this.bus=null;let f=this.enabled||document.hidden?0:.025,l=e.currentTime+f;s.out.gain.cancelScheduledValues(e.currentTime),s.out.gain.setValueAtTime(s.out.gain.value,e.currentTime),s.out.gain.linearRampToValueAtTime(0,l);for(let d of s.sources)try{d.stop(l)}catch{}let p=()=>{s.out.disconnect(),!this.bus&&e.state==="running"&&e.suspend().catch(()=>{})};f?setTimeout(p,42):p()}}}_start(){let e=this.ctx,s=e.currentTime,f=e.createGain();f.gain.setValueAtTime(0,s),f.gain.linearRampToValueAtTime(.73,s+.065),f.connect(e.destination);let l=e.createDynamicsCompressor();l.threshold.value=-13,l.knee.value=8,l.ratio.value=7,l.attack.value=.003,l.release.value=.21,l.connect(f);let p=e.createBiquadFilter();p.type="highpass",p.frequency.value=25,p.Q.value=.57,p.connect(l);let d=e.createConvolver();d.buffer=this.room;let O=e.createGain();O.gain.value=.235,d.connect(O),O.connect(p);let i=e.createGain();i.gain.setValueAtTime(0,s),i.gain.linearRampToValueAtTime(.83,s+1.5),i.connect(p),this.bus={out:f,mix:p,reverb:d,bed:i,sources:new Set,last:{}};for(let[n,o,a]of[[1,.056,0],[1.0053,.031,-.24],[1.4992,.019,.25],[2,.014,.19],[2.0063,.012,-.42],[3,.006,.54],[4.001,.003,-.35]]){let u=e.createOscillator(),m=e.createGain();u.frequency.value=43.6535*n,m.gain.value=o,u.connect(m),this._pan(m,a).connect(i),this._run(u,s)}for(let n of[-1,1]){let o=e.createBufferSource(),a=e.createBiquadFilter();o.buffer=this.noise,o.loop=!0,o.playbackRate.value=n===1?.875:.965,a.type="bandpass",a.frequency.value=980+n*170,a.Q.value=.59;let u=e.createOscillator(),m=e.createGain();u.frequency.value=.055+n*.012,m.gain.value=460,u.connect(m),m.connect(a.frequency);let w=e.createGain();w.gain.value=.021,o.connect(a),a.connect(w),this._pan(w,.7*n).connect(i),this._run(u,s),this._run(o,s,null,n===1?1.6:0)}}_run(e,s,f=null,l=null){let p=this.bus.sources;p.add(e),e.onended=()=>{p.delete(e),e.disconnect()},l===null?e.start(s):e.start(s,l),f!==null&&e.stop(f)}_pan(e,s){if(!s||!this.ctx.createStereoPanner)return e;let f=this.ctx.createStereoPanner();return f.pan.value=s,e.connect(f),f}play(e,s=0){if(!this.audible||!this.bus)return;let{ctx:f,bus:l}=this;f.state!=="running"&&f.resume().catch(()=>{});let p=f.currentTime;if(p-(l.last[e]??-10)<(e==="strike"?.25:.07))return;l.last[e]=p;let d=p+.006,O=(o,a,u,m,w,j,J)=>{let x=f.createGain();x.gain.setValueAtTime(0,a),x.gain.linearRampToValueAtTime(m,a+j),x.gain.exponentialRampToValueAtTime(2e-5,a+u),o.connect(x);let g=this._pan(x,w);g.connect(l.mix),J&&g.connect(l.reverb)},i=(o,a,u,m,w,j=0,J=.003,x="sine")=>{let g=f.createOscillator(),S=d+o;g.type=x,g.frequency.setValueAtTime(a,S),g.frequency.exponentialRampToValueAtTime(u,S+Math.min(.33,m*.75)),O(g,S,m,w,j,J,a>90),this._run(g,S,S+m+.01)},n=(o,a,u,m,w,j=0,J=.002,x=.78)=>{let g=f.createBufferSource(),S=f.createBiquadFilter(),V=d+o;g.buffer=this.noise,S.type="bandpass",S.Q.value=x,S.frequency.setValueAtTime(a,V),S.frequency.exponentialRampToValueAtTime(u,V+m*.8),g.connect(S),O(S,V,m,w,j,J,!0),this._run(g,V,V+m+.01,q(0,2))};switch(e){case"windup":n(0,830,240,.29,.069,s,.086,1.05),n(.094,2770,1640,.23,.032,-s*.65,.056),n(.155,670,1150,.23,.062,s*.82,.073);break;case"swing":case"cross":{let o=e==="cross",a=o?1:.77,u=o?.123:.106;n(0,192,770,.362,.25*a,s*1.18,u,.68),n(.031,860,3180,.225,.13*a,s,u*.78,.83),n(.06,3170,411,.158,.061*a,s*.69,u*.5,.68);break}case"knock":l.bed.gain.cancelScheduledValues(d),l.bed.gain.setTargetAtTime(.35,d,.009),l.bed.gain.setTargetAtTime(.83,d+.104,.24),n(0,1230,227,.145,.56,s,.001),n(.006,376,108,.452,.46,s*.81,.004,.62),i(.001,184,48,.155,.39,s*.78,.0018),i(.006,85,51,.59,.285,s*.46,.005),i(.012,397,323,.192,.084,s*.92,.002,"triangle"),i(.019,829,809,.454,.053,s*1.06,.0018);for(let[o,a]of[.014,.023,.041,.059,.098,.146,.294,.503].entries()){let u=o%2===0?-1:1,m=s*.62+u*(.07+.067*o),w=q(1510,3450),j=.174/(1+o*.37);n(a,w*1.64,1280,.052,j,m,8e-4,1.05),i(a+.002,w,w*.977,.096,j*.221,m,.001)}break;case"passage":l.bed.gain.setTargetAtTime(.16,d,.28),n(0,146,2430,1.15,.19,-.23,.64,.42),n(.55,2180,275,1.67,.112,.41,.55,.79),i(0,49,34,1.17,.13,-.14,.57),i(.82,96,41,1.4,.22,.14,.062);for(let[o,a]of[6,9,13.5,18,26.99].entries())i(.46+o*.078,43.6535*a*1.041,43.6535*a,1.46-o*.071,.046-o*.005,o*.29-.62,.14),i(.57+o*.07,43.6535*a*2.004,43.6535*a*2,.94,.018,.57-o*.29,.097);break;case"strike":l.bed.gain.cancelScheduledValues(d),l.bed.gain.setTargetAtTime(.23,d,.013),l.bed.gain.setTargetAtTime(.83,d+.19,.35),i(0,181,44,.188,.43,s*.68),n(.002,1280,295,.14,.438,s,.001,.77),n(.036,2480,5800,.54,.133,.06,.063,.96),i(.013,66,36,1.48,.39,0,.016),i(.011,109,79,.65,.155,s*.52,.004,"triangle"),n(0,2380,490,.165,.546,s*1.05),n(.011,518,140,.76,.46,s*.61),n(.033,5230,3910,.45,.19,.16);for(let[o,a,u]of[[0,815,.088],[.009,1283,.06],[.022,2822,.044]])i(o,a,a*.97,.43,u,s,.001);for(let o=0;o<13;o++){let a=.017+(o/13)**1.9*1.05+q(0,.024),u=q(1540,4370),m=q(-.86,.86),w=.045*(1-o/15);i(a,u,u*.993,q(.12,.55),w,m,.001),i(a,u*1.54,u*1.52,.159,w*.39,m,.001),n(a,6100,3400,.064,w*2.1,m,.001)}break;case"touch":i(0,127,65,.44,.155),n(0,1530,790,.165,.072,.25),i(.014,523,523,.54,.036,.28,.009),i(.042,786,785,.48,.016,.38,.023);break;case"link":for(let[o,a]of[6,9,12,16].entries())i(o*.074,43.6535*a*.986,43.6535*a,.98,.052-o*.009,o*.19-.29,.018);n(0,1e3,3460,.515,.037,.23,.23);break;case"reset":n(0,2130,170,.81,.14,-.12,.265),i(0,521,174,.65,.042,.26,.081),i(.046,174,43.6,.902,.093,0,.24);break;case"tap":i(0,394,263,.129,.045,0,.001),n(0,1850,940,.084,.039);break}}dispose(){document.removeEventListener("visibilitychange",this._sync);for(let e of["blur","pagehide"])window.removeEventListener(e,this._leave);for(let e of["focus","pageshow"])window.removeEventListener(e,this._return);this.set(!1),this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.ctx=null}};var Et=`:host {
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
`;var Vt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 31"><g fill="#f4fcfc"><path d="M0 4L12 12L17 25H8ZM14 14L24 0L34 14L29 25L24 16L19 25ZM36 12L48 4L40 25H31Z"/><path d="M9 27H39L37.5 30H10.5Z"/></g></svg>
`;var Nt="/assets/arisa-v5/cover1440-K3W55INT.webp";var Kt="/assets/arisa-v5/cover390-HPLUTBSM.webp";var Ft="/assets/arisa-v5/cracked1440-FREPUZ7S.webp";var Xt="/assets/arisa-v5/cracked390-7AT5CUMP.webp";var yt=class{cursor=0;time=0;dwell=0;pinned=!1;focus=!1;fastTo=0;carry=0;enter=!1;get phase(){return this.cursor<2.48?"ready":this.cursor<5.06?"cracked":this.cursor<6.24?"breaking":this.cursor<9.34?"tracking":this.cursor<11.82?"transfer":"end"}get exploring(){return this.cursor>=5.06&&this.cursor<9.34}attend(){this.exploring&&!this.enter&&(this.dwell=2.45)}lock(e){this.pinned=e,this.dwell=e?0:1.56}zoom(){this.focus=!this.focus,this.lock(!0)}go(){this.exploring&&(this.enter=!0,this.lock(!1),this.dwell=0,this.cursor>=5.06+1.6&&(this.cursor=9.34))}cue(){this.cursor<2.48?this.cursor=Math.max(this.cursor,2.48-1.17):this.cursor<5.06&&(this.fastTo=5.06-1.29)}step(){this.carry=0,this.cursor<2.48?this.cursor=2.48+.83:this.cursor<5.06?(this.cursor=6.24+.92,this.lock(!0)):this.cursor=11.82,this.time=this.cursor}advance(e){this.time+=e,this.dwell=Math.max(0,this.dwell-e);let s=Math.min(this.carry,e*.19);this.carry-=s;let f=this.cursor>2.48+.375?Math.min(Math.max(0,this.fastTo-this.cursor),e*2.05):0,l=this.cursor+e+s+f,p=this.cursor<2.48?2.48:this.cursor<5.06?5.06:1/0;if(l>=p){this.carry+=l-p,this.cursor=p;return}if(this.exploring){let d=5.06+1.6;if(this.enter&&l>=d){this.cursor=9.34;return}if((this.dwell>0||this.pinned)&&l>=d){this.cursor=Math.max(this.cursor,d);return}}this.cursor=l}};var zt="/assets/arisa-v5/open1440-RULJNKFV.webp";var Rt="/assets/arisa-v5/open390-OCDEZ3QJ.webp";var $t="/assets/arisa-v5/cover768-6GTE6FDX.webp";var Mt="/assets/arisa-v5/cracked768-VIGQOQDP.webp";var Qt="/assets/arisa-v5/open768-W7OU3BL2.webp";var Ct="/assets/arisa-v5/portrait1440-FCRIWUJ2.webp";var Dt="/assets/arisa-v5/portrait768-AYDDGOCB.webp";var At="/assets/arisa-v5/portrait390-FY5IQQPB.webp";var qt="/assets/arisa-v5/loadA390-OG53D3AX.webp";var Pt="/assets/arisa-v5/hitA390-ITJ24CKH.webp";var Yt="/assets/arisa-v5/loadB390-CEA476TV.webp";var Bt="/assets/arisa-v5/hitB390-DNGLUIWF.webp";var It="/assets/arisa-v5/loadA768-4GR6SU7A.webp";var Ht="/assets/arisa-v5/hitA768-Q7AOC2YP.webp";var te="/assets/arisa-v5/loadB768-DRJ4P2VY.webp";var ee="/assets/arisa-v5/hitB768-XR5FIHAI.webp";var ae="/assets/arisa-v5/loadA1440-IQUNGXZ2.webp";var ie="/assets/arisa-v5/hitA1440-66NBOORS.webp";var se="/assets/arisa-v5/loadB1440-BK4FAVK4.webp";var re="/assets/arisa-v5/hitB1440-76I65NI5.webp";var B=(b,e="0 0 24 24")=>'<svg aria-hidden="true" viewBox="'+e+'">'+b+"</svg>",ze=B('<path d="M5 2h5v20H5zm10 0h5v20h-5z"/>'),Re=B('<path d="M5 2l16 10L5 22Z"/>'),$e=B('<path d="M3.2 9a9.1 9.1 0 0 1 17.6.6M3 12.4 2.7 15M6.3 18.7c1.8-4.6-.2-7.7 2.5-10.1a5.35 5.35 0 0 1 8.82 4c0 4.9-1.3 7.6-1.8 8.6M9 21c1.5-2.4 1.56-6.45 1.6-8.8a1.65 1.65 0 0 1 3.3 0c0 3.6-.37 6.96-1.6 9.85M21 13c0 1.8-.34 3.6-.6 4.6" stroke-width="1.4"/>'),Me=B([4,10,18,9,14,6,3].map((b,e)=>'<path d="M'+(2+e*4)+" "+(12-b/2)+"v"+b+'"/>').join(""),"0 0 28 24"),oe=[[qt,Pt,Yt,Bt],[It,Ht,te,ee],[ae,ie,se,re]],ht=[702/1518,.75,1.6],ne=[[Kt,Xt,Rt,At],[$t,Mt,Qt,Dt],[Nt,Ft,zt,Ct]],le=b=>[390,768,1440].map(e=>b.map(s=>"/assets/daylight-v1/sun-"+s+e+".webp")),ce=le(["loadA","hitA","loadB","hitB"]),fe=le(["cover","cracked","open","portrait"]),Qe=B('<path d="M3 12h17m-7-7 7 7-7 7"/>'),Ce=B('<path d="M12 12C10 9.3 8.8 7 6.1 7a5 5 0 0 0 0 10c4.9 0 6.9-10 11.8-10a5 5 0 0 1 0 10c-2.7 0-4-2.4-5.9-5Z"/>'),De=b=>B('<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.7 5.7M6.9 10h6.2'+(b?"":"M10 6.9v6.2")+'"/>');function ei(b=document.body,{onEnd:e=()=>{},onReveal:s=()=>{},onPassage:f=()=>{},sound:l=!1,autoplay:p=!0,daylight:d=()=>0,embedded:O=!1}={}){let i=document.createElement("bc-breach"),n=i.attachShadow({mode:"open"}),o=document.activeElement;i.lang="ru",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","BLACKCROWN. Ариса разбивает стекло"),n.innerHTML=`<style>${Et}</style><div class="shell"><div class="still"></div><canvas aria-hidden="true"></canvas></div>
 <section><header><div class="mark">${Vt}BLACKCROWN</div>
 <button class="skip">Пропустить ${B('<path d="m4 5 7 7-7 7m9-14 7 7-7 7" stroke-width="2"/>')}</button></header>
 <footer><button class="pause"></button>
 <button class="hit">${$e}<span>Ударить по стеклу</span></button>
 <div class="explore" hidden><button class="pin" aria-pressed="false">${Ce}<span>Оставить Арису</span></button>
 <i></i><button class="zoom" aria-pressed="false"></button></div>
 <button class="sound" aria-pressed="false" aria-label="Звук"><span>Звук выкл.</span>${Me}</button>
 <div class="progress"><b></b></div></footer></section>`,b.append(i);let a=t=>n.querySelector(t),u=a("canvas"),m=a("b"),w=a(".still"),j=a(".pause"),J=a(".hit"),x=a(".sound"),g=a(".skip"),S=a(".explore"),V=a(".pin"),z=a(".zoom"),I=new AbortController,{signal:H}=I,y=(t,c,k)=>t.addEventListener(c,k,{signal:H}),W=new mt,h={x:0,y:0,focus:!1,still:!1},G=matchMedia("(prefers-reduced-motion:reduce)"),r=new yt,C=d()>=.5,D=C?ce:oe,ot=C?fe:ne,K,E,it=!1,T=!1,nt=0,et=0,R=0,$=0,M=[],Q,jt,St,st=0,_=G.matches||!p,Y=!1,kt=!1,ct=0,Wt=0,F;u.className="theatre";let wt=937+Math.floor(Math.random()*7e4);function xt(t){Y=t,!_&&t&&!W.set(!0)&&(Y=!1),(_||!t)&&W.set(!1),x.setAttribute("aria-pressed",String(Y)),x.querySelector("span").textContent=Y?"Звук вкл.":"Звук выкл."}function X(t){_=t,et=0;let c=t?"Смотреть":"Пауза";j.setAttribute("aria-label",c),j.innerHTML=(t?Re:ze)+"<span>"+c+"</span>",i.toggleAttribute("data-paused",t),xt(Y),t||tt()}function de(t){let[c,k,N,Z]=ot[Q];if(!K)return t<2.48?c:t<5.06?k:r.focus?Z:N;let[U,_t,rt,pt]=D[Q];return t<2.48-.58?c:t<2.48?U:t<2.48+.203?_t:t<5.06-.705?k:t<5.06?rt:t<5.06+.218&&!r.focus?pt:r.focus?Z:N}function ft(){let t=de(r.cursor);jt!==t&&(w.style.backgroundImage="url("+t+")",jt=t)}function lt(t=!1){if(T)return;let c=i.clientWidth,k=i.clientHeight;if(!c||!k||!t&&c===R&&k===$)return;R=c,$=k,Q=c/k<=.66?0:c/k<=1.1?1:2;let N=Math.max(0,(c-k*ht[Q])/2),Z=N+Math.min(k*.067,c*.061),U=N>1?"linear-gradient(90deg, transparent "+N+"px, black "+Z+"px, black calc(100% - "+Z+"px), transparent calc(100% - "+N+"px))":"none";w.style.maskImage=U,w.style.webkitMaskImage=U,E||(ft(),K?.prepare(c,k,D[Q],ht[Q])),E&&(E.resize(R,$,wt,...M),A(0))}function dt(){T||(E?.dispose(),E=null,u.hidden=!0,i.removeAttribute("data-active"),K??=Ot(a(".shell"),wt),K.prepare(R,$,D[Q],ht[Q]),ft(),i.dataset.mode="poster")}function ut(){st=performance.now(),V.setAttribute("aria-pressed",String(r.pinned)),V.querySelector("span").textContent=r.pinned?"Автопереход":"Оставить Арису",V.title=r.pinned?"Включить автоматический переход":"Удерживать кадр с Арисой",z.innerHTML=De(r.focus)+"<span>"+(r.focus?"Дальше":"Ближе")+"</span>",z.setAttribute("aria-label",r.focus?"Общий план":"Крупный план"),z.setAttribute("aria-pressed",String(r.focus)),i.toggleAttribute("data-held",r.pinned),i.toggleAttribute("data-close",r.focus)}function ue(t){i.dataset.phase=St=t;let c=t==="transfer",k=t==="tracking";J.hidden=r.cursor>=5.06,S.hidden=!k,t==="cracked"&&(J.querySelector("span").textContent="Разбить стекло"),(t==="breaking"||k)&&(g.innerHTML="К черепу "+Qe,k&&ut()),c&&!kt&&(kt=!0,W.play("passage"),s()),i.toggleAttribute("data-leave",c)}function A(t){if(!T){if(r.phase==="end"){at();return}if(r.phase!==St&&ue(r.phase),r.phase==="transfer"&&f(r.cursor-9.34),h.daylight=d(),h.focus=r.focus,h.still=_&&(G.matches||!p),E)try{E.frame(r.cursor,t,h,r.time)}catch(c){console.warn("BREACH",c),dt()}else K&&(ft(),K.show(r.cursor-5.06));m.style.transform="scaleX("+Math.min(1,r.cursor/11.82)+")"}}function at(){T||(T=!0,I.abort(),Tt.disconnect(),cancelAnimationFrame(nt),i.remove(),W.dispose(),kt||s(),e(Y),o&&o!==document.body&&o.isConnected&&o.focus({preventScroll:!0}),E?.dispose(),u.width=u.height=1)}function tt(){!nt&&!T&&it&&!_&&!document.hidden&&(nt=requestAnimationFrame(pe))}function pe(t){if(nt=0,T||_||document.hidden)return;let c=et?t-et:0,k=r.pinned&&r.phase==="tracking"&&t-st>1450;if(k&&et&&c<31.5){tt();return}let N=Math.min(85,c);et=t;let Z=r.cursor;F?.down&&r.attend(),r.advance(N/1e3);for(let U of[2.48,5.06]){let _t=E?.point?.x??(U===2.48?.325:.66),rt=(U===2.48?-1:1)*Math.max(.151,Math.abs(_t-.5)*1.47);Z<U-.526&&r.cursor>=U-.526&&W.play("windup",rt);let pt=U-(U===2.48?.155:.18);Z<pt&&r.cursor>=pt&&W.play(U===2.48?"swing":"cross",rt),Z<U&&r.cursor>=U&&W.play(U===2.48?"knock":"strike",rt)}!k&&E&&Wt<2&&c>40&&c<215&&r.cursor<9.34?++ct>=10&&(Wt++,ct=0,E.lower(),lt(!0)):ct=Math.max(0,ct-.25),A(N),tt()}function Gt(){if(r.phase==="transfer"||(G.matches||!p)&&_)return at();r.go(),_&&X(!1),A(0)}function vt(t){if(!T){if(r.exploring){if(t){if(r.enter)return;r.lock(!0),ut(),_&&!G.matches&&X(!1)}else Gt();return}if(r.cursor>=9.34){_&&X(!1);return}if((G.matches||!p)&&_){r.step(),A(0);return}if(t?.clientX!=null){let c=[t.clientX/R,t.clientY/$];r.cursor<2.48-.16?(M=c,E?.aimAt(...M)):r.cursor>=2.48&&r.cursor<5.06-.187&&(M=[M[0],M[1],...c],E?.aimAt(...M))}r.cue(),_&&X(!1),W.play("touch")}}function Jt(t){_||r.cursor>=9.34||(st=performance.now(),h.x=Math.max(-1,Math.min(1,t.clientX/R*2-1)),h.y=Math.max(-1,Math.min(1,t.clientY/$*2-1)),r.attend())}let Lt=t=>t.composedPath().some(c=>c instanceof HTMLButtonElement);y(i,"pointermove",t=>{F&&Math.hypot(t.clientX-F.x,t.clientY-F.y)>8&&(F.moved=!0),t.isPrimary&&Jt(t)}),y(i,"pointerdown",t=>{!t.isPrimary||Lt(t)||(F={x:t.clientX,y:t.clientY,moved:!1,down:!0},Jt(t))}),y(window,"pointerup",()=>{F&&(F.down=!1)}),y(i,"pointercancel",()=>{F=null,h.x=h.y=0}),y(i,"pointerleave",t=>{t.pointerType==="mouse"&&(h.x=h.y=0)}),y(i,"click",t=>{!Lt(t)&&!F?.moved&&vt(t),F=null}),y(j,"click",()=>X(!_)),y(J,"click",()=>vt()),y(x,"click",()=>{xt(!Y),Y&&W.play("tap")}),y(g,"click",()=>r.exploring?Gt():at()),y(V,"click",()=>{r.enter||(r.lock(!r.pinned),ut(),_&&!G.matches&&X(!1),W.play("tap"))}),y(z,"click",()=>{r.enter||(r.zoom(),ut(),_&&!G.matches&&X(!1),_&&A(0),W.play("touch"))}),y(document,"keydown",t=>{if(!(t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Tab"){let c=Array.from(n.querySelectorAll("button")).filter(N=>N.offsetWidth),k=c.indexOf(n.activeElement)+(t.shiftKey?-1:1);n.activeElement||(k=t.shiftKey?c.length-1:0),c[(k+c.length)%c.length].focus({preventScroll:!0}),r.attend()}else if(t.key==="Escape")at();else if(t.key==="p"||t.code==="KeyP")X(!_);else if(t.key.startsWith("Arrow")&&r.exploring)st=performance.now(),t.key==="ArrowLeft"&&(h.x=Math.max(-1,h.x-.3)),t.key==="ArrowRight"&&(h.x=Math.min(1,h.x+.3)),t.key==="ArrowDown"&&(h.y=Math.min(1,h.y+.3)),t.key==="ArrowUp"&&(h.y=Math.max(-1,h.y-.3)),r.attend();else if((t.code==="Space"||t.key==="Enter")&&!n.activeElement)vt();else return;t.preventDefault()}});function bt(){let t=d()>=.5;i.toggleAttribute("data-day",t),t!==C&&(C=t,ot=t?fe:ne,D=t?ce:oe,E||(ft(),K?.prepare(R,$,D[Q],ht[Q]))),!(!it||T)&&(st=performance.now(),r.attend(),_&&!document.hidden&&A(0))}bt(),y(window,"blackcrown:daylight",bt),y(window,"wheel",t=>{O&&Math.abs(t.deltaY)>14&&!t.ctrlKey&&!r.pinned&&at()}),y(document,"visibilitychange",()=>{et=0,tt()}),y(window,"pagehide",()=>{T||X(!0)}),y(G,"change",()=>{G.matches&&X(!0)}),y(u,"webglcontextlost",t=>{t.preventDefault(),dt()});let Tt=new ResizeObserver(()=>lt());return Tt.observe(i),lt(),X(_),xt(l),(async()=>{try{if(!window.WebGL2RenderingContext||!u.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))dt();else{let{build:t}=await import("/assets/arisa-v5/scene-DLNPWG4C.js");if(T)return;let c=await t(u,{embedded:O,signal:H});if(T||K){c.dispose(),K&&!T&&(it=!0,A(0),tt());return}let k=R,N=$,Z=M;try{c.resize(R,$,wt,...M),await c.preheat()}catch(U){throw c.dispose(),U}if(T||K){c.dispose(),K&&!T&&(it=!0,A(0),tt());return}E=c,(k!==R||N!==$||Z!==M)&&lt(!0),E&&(i.dataset.mode="3d",i.setAttribute("data-active",""))}}catch(t){T||(console.warn("BREACH",t),dt())}T||(it=!0,A(0),tt())})(),{finish:at,host:i}}export{ei as mount};
