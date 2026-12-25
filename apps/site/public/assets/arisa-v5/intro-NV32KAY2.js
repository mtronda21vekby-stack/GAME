import{c as Vt}from"/assets/arisa-v5/chunk-RBTVZWZK.js";function Nt(J,a){let i=document.createElement("canvas"),o=i.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),d=new Image,W=[new Image,new Image,new Image,d],n=!1,c=[],r,e,u;J.append(i);function m(w,U,x,h){let j=x[3],V=Math.min(1.5,devicePixelRatio,Math.sqrt(13e5/(w*U)));if(r=i.width=l.width=Math.round(w*V),e=i.height=l.height=Math.round(U*V),!r||!e)return;let et=.5+(h<.6?.171:h<1.1?.153:.121)*h*e/r,A=.425;u!==j&&(u=j,W.forEach((F,R)=>{F.src=x[R]})),n=!1,c=Vt(r/e,et,A,a).map(({p:F,cx:R,cy:$,n:y,speed:O,group:v})=>{let N=new Path2D;for(let[s,at]of F)N.lineTo((s-R)*e,(at-$)*e);return N.closePath(),{path:N,cx:R,cy:$,n:y,speed:O,group:v,hx:et,hy:A}})}function g(w){if(w>1.98)return n&&(o.clearRect(0,0,r,e),n=!1),!1;if(!o||!d.complete||!d.naturalWidth||w<0)return!1;if(!n){let U=e/d.height,x=d.width*U,h=d.height*U;p.fillStyle=u.includes("/daylight-v1/")?"#f3f2f7":"#030911",p.fillRect(0,0,r,e),p.drawImage(d,(r-x)/2,(e-h)/2,x,h),n=!0}o.clearRect(0,0,r,e);for(let{path:U,cx:x,cy:h,n:j,group:V,speed:B,hx:et,hy:A}of c){let F=x-et*r/e,R=h-A,$=Math.hypot(F,R)||1,y=Math.max(0,w-.006-Math.min(.28,$*.208)-(.012+.072*Math.min(1,$*2))*B),O=x+F/$*y*(B+.28),v=h+R/$*y*(.3+B)+y*y*(1.55+V);v>2.2||(o.save(),o.translate(O*e,v*e),o.rotate(y*(j-.5)*8),o.scale(Math.cos(y*(4+B)),1+.34*y),o.strokeStyle="rgba(195,235,255,.74)",o.lineWidth=1.8,o.stroke(U),o.clip(U),o.drawImage(l,-x*e,-h*e),o.restore())}return!0}return{prepare:m,show:g}}var P=(J,a)=>J+Math.random()*(a-J);var yt=class{constructor(){this.enabled=!1,this.ctx=null,this.bus=null,this._away=!1,this._sync=this._sync.bind(this),this._leave=()=>{this._away=!0,this._sync()},this._return=()=>{this._away=!1,this._sync()},document.addEventListener("visibilitychange",this._sync);for(let a of["blur","pagehide"])window.addEventListener(a,this._leave);for(let a of["focus","pageshow"])window.addEventListener(a,this._return)}get audible(){return this.enabled&&!this._away&&!document.hidden}toggle(){return this.set(!this.enabled)}set(a){if(a){if(!this.ctx||this.ctx.state==="closed"){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;try{this.ctx=new i,this._buffers()}catch{return this.enabled=!1,!1}}this._away=!1}return this.enabled=!!a,this._sync(),this.enabled}_buffers(){let a=this.ctx,i=a.sampleRate,l=(this.noise=a.createBuffer(1,Math.round(i*4.7),i)).getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;let p=this.room=a.createBuffer(2,Math.round(i*1.45),i);for(let d=0;d<2;d++){let W=p.getChannelData(d),n=0;for(let c=Math.round(.021*i);c<W.length;c++){let r=c/i;n+=(P(-1,1)-n)*(.55*Math.exp(-r*3)+.09),W[c]=n*Math.exp(-5.1*r)}for(let c of[.014,.035,.053,.085])W[Math.round(i*(c+P(0,.004)))]+=P(.7,1.4)*Math.exp(-c*7)}}_sync(){let a=this.ctx;if(a){if(this.audible){a.state!=="running"&&a.resume().catch(()=>{}),this.bus||this._start();return}if(this.bus){let i=this.bus;this.bus=null;let o=this.enabled||document.hidden?0:.025,l=a.currentTime+o;i.out.gain.cancelScheduledValues(a.currentTime),i.out.gain.setValueAtTime(i.out.gain.value,a.currentTime),i.out.gain.linearRampToValueAtTime(0,l);for(let d of i.sources)try{d.stop(l)}catch{}let p=()=>{i.out.disconnect(),!this.bus&&a.state==="running"&&a.suspend().catch(()=>{})};o?setTimeout(p,42):p()}}}_start(){let a=this.ctx,i=a.currentTime,o=a.createGain();o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.73,i+.065),o.connect(a.destination);let l=a.createDynamicsCompressor();l.threshold.value=-13,l.knee.value=8,l.ratio.value=7,l.attack.value=.003,l.release.value=.21,l.connect(o);let p=a.createBiquadFilter();p.type="highpass",p.frequency.value=25,p.Q.value=.57,p.connect(l);let d=a.createConvolver();d.buffer=this.room;let W=a.createGain();W.gain.value=.235,d.connect(W),W.connect(p);let n=a.createGain();n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.83,i+1.5),n.connect(p),this.bus={out:o,mix:p,reverb:d,bed:n,sources:new Set,last:{}};for(let[c,r,e]of[[1,.056,0],[1.0053,.031,-.24],[1.4992,.019,.25],[2,.014,.19],[2.0063,.012,-.42],[3,.006,.54],[4.001,.003,-.35]]){let u=a.createOscillator(),m=a.createGain();u.frequency.value=43.6535*c,m.gain.value=r,u.connect(m),this._pan(m,e).connect(n),this._run(u,i)}for(let c of[-1,1]){let r=a.createBufferSource(),e=a.createBiquadFilter();r.buffer=this.noise,r.loop=!0,r.playbackRate.value=c===1?.875:.965,e.type="bandpass",e.frequency.value=980+c*170,e.Q.value=.59;let u=a.createOscillator(),m=a.createGain();u.frequency.value=.055+c*.012,m.gain.value=460,u.connect(m),m.connect(e.frequency);let g=a.createGain();g.gain.value=.021,r.connect(e),e.connect(g),this._pan(g,.7*c).connect(n),this._run(u,i),this._run(r,i,null,c===1?1.6:0)}}_run(a,i,o=null,l=null){let p=this.bus.sources;p.add(a),a.onended=()=>{p.delete(a),a.disconnect()},l===null?a.start(i):a.start(i,l),o!==null&&a.stop(o)}_pan(a,i){if(!i||!this.ctx.createStereoPanner)return a;let o=this.ctx.createStereoPanner();return o.pan.value=i,a.connect(o),o}play(a,i=0){if(!this.audible||!this.bus)return;let{ctx:o,bus:l}=this;o.state!=="running"&&o.resume().catch(()=>{});let p=o.currentTime;if(p-(l.last[a]??-10)<(a==="strike"?.25:.07))return;l.last[a]=p;let d=p+.006,W=(r,e,u,m,g,w,U)=>{let x=o.createGain();x.gain.setValueAtTime(0,e),x.gain.linearRampToValueAtTime(m,e+w),x.gain.exponentialRampToValueAtTime(2e-5,e+u),r.connect(x);let h=this._pan(x,g);h.connect(l.mix),U&&h.connect(l.reverb)},n=(r,e,u,m,g,w=0,U=.003,x="sine")=>{let h=o.createOscillator(),j=d+r;h.type=x,h.frequency.setValueAtTime(e,j),h.frequency.exponentialRampToValueAtTime(u,j+Math.min(.33,m*.75)),W(h,j,m,g,w,U,e>90),this._run(h,j,j+m+.01)},c=(r,e,u,m,g,w=0,U=.002,x=.78)=>{let h=o.createBufferSource(),j=o.createBiquadFilter(),V=d+r;h.buffer=this.noise,j.type="bandpass",j.Q.value=x,j.frequency.setValueAtTime(e,V),j.frequency.exponentialRampToValueAtTime(u,V+m*.8),h.connect(j),W(j,V,m,g,w,U,!0),this._run(h,V,V+m+.01,P(0,2))};switch(a){case"windup":c(0,830,240,.29,.069,i,.086,1.05),c(.094,2770,1640,.23,.032,-i*.65,.056),c(.155,670,1150,.23,.062,i*.82,.073);break;case"swing":case"cross":{let r=a==="cross",e=r?1:.77,u=r?.123:.106;c(0,192,770,.362,.25*e,i*1.18,u,.68),c(.031,860,3180,.225,.13*e,i,u*.78,.83),c(.06,3170,411,.158,.061*e,i*.69,u*.5,.68);break}case"knock":l.bed.gain.cancelScheduledValues(d),l.bed.gain.setTargetAtTime(.35,d,.009),l.bed.gain.setTargetAtTime(.83,d+.104,.24),c(0,1230,227,.145,.56,i,.001),c(.006,376,108,.452,.46,i*.81,.004,.62),n(.001,184,48,.155,.39,i*.78,.0018),n(.006,85,51,.59,.285,i*.46,.005),n(.012,397,323,.192,.084,i*.92,.002,"triangle"),n(.019,829,809,.454,.053,i*1.06,.0018);for(let[r,e]of[.014,.023,.041,.059,.098,.146,.294,.503].entries()){let u=r%2===0?-1:1,m=i*.62+u*(.07+.067*r),g=P(1510,3450),w=.174/(1+r*.37);c(e,g*1.64,1280,.052,w,m,8e-4,1.05),n(e+.002,g,g*.977,.096,w*.221,m,.001)}break;case"passage":l.bed.gain.setTargetAtTime(.16,d,.28),c(0,146,2430,1.15,.19,-.23,.64,.42),c(.55,2180,275,1.67,.112,.41,.55,.79),n(0,49,34,1.17,.13,-.14,.57),n(.82,96,41,1.4,.22,.14,.062);for(let[r,e]of[6,9,13.5,18,26.99].entries())n(.46+r*.078,43.6535*e*1.041,43.6535*e,1.46-r*.071,.046-r*.005,r*.29-.62,.14),n(.57+r*.07,43.6535*e*2.004,43.6535*e*2,.94,.018,.57-r*.29,.097);break;case"strike":l.bed.gain.cancelScheduledValues(d),l.bed.gain.setTargetAtTime(.23,d,.013),l.bed.gain.setTargetAtTime(.83,d+.19,.35),n(0,181,44,.188,.43,i*.68),c(.002,1280,295,.14,.438,i,.001,.77),c(.036,2480,5800,.54,.133,.06,.063,.96),n(.013,66,36,1.48,.39,0,.016),n(.011,109,79,.65,.155,i*.52,.004,"triangle"),c(0,2380,490,.165,.546,i*1.05),c(.011,518,140,.76,.46,i*.61),c(.033,5230,3910,.45,.19,.16);for(let[r,e,u]of[[0,815,.088],[.009,1283,.06],[.022,2822,.044]])n(r,e,e*.97,.43,u,i,.001);for(let r=0;r<13;r++){let e=.017+(r/13)**1.9*1.05+P(0,.024),u=P(1540,4370),m=P(-.86,.86),g=.045*(1-r/15);n(e,u,u*.993,P(.12,.55),g,m,.001),n(e,u*1.54,u*1.52,.159,g*.39,m,.001),c(e,6100,3400,.064,g*2.1,m,.001)}break;case"touch":n(0,127,65,.44,.155),c(0,1530,790,.165,.072,.25),n(.014,523,523,.54,.036,.28,.009),n(.042,786,785,.48,.016,.38,.023);break;case"link":for(let[r,e]of[6,9,12,16].entries())n(r*.074,43.6535*e*.986,43.6535*e,.98,.052-r*.009,r*.19-.29,.018);c(0,1e3,3460,.515,.037,.23,.23);break;case"reset":c(0,2130,170,.81,.14,-.12,.265),n(0,521,174,.65,.042,.26,.081),n(.046,174,43.6,.902,.093,0,.24);break;case"tap":n(0,394,263,.129,.045,0,.001),c(0,1850,940,.084,.039);break}}dispose(){document.removeEventListener("visibilitychange",this._sync);for(let a of["blur","pagehide"])window.removeEventListener(a,this._leave);for(let a of["focus","pageshow"])window.removeEventListener(a,this._return);this.set(!1),this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.ctx=null}};var Kt=`:host {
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
`;var Ft=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 31"><g fill="#f4fcfc"><path d="M0 4L12 12L17 25H8ZM14 14L24 0L34 14L29 25L24 16L19 25ZM36 12L48 4L40 25H31Z"/><path d="M9 27H39L37.5 30H10.5Z"/></g></svg>
`;var Xt="/assets/arisa-v5/cover1440-K3W55INT.webp";var Zt="/assets/arisa-v5/cover390-HPLUTBSM.webp";var zt="/assets/arisa-v5/cracked1440-FREPUZ7S.webp";var Rt="/assets/arisa-v5/cracked390-7AT5CUMP.webp";var kt=class{cursor=0;time=0;dwell=0;pinned=!1;focus=!1;fastTo=0;carry=0;enter=!1;get phase(){return this.cursor<2.48?"ready":this.cursor<5.06?"cracked":this.cursor<6.24?"breaking":this.cursor<9.34?"tracking":this.cursor<11.82?"transfer":"end"}get exploring(){return this.cursor>=5.06&&this.cursor<9.34}attend(){this.exploring&&!this.enter&&(this.dwell=2.45)}lock(a){this.pinned=a,this.dwell=a?0:1.56}zoom(){this.focus=!this.focus,this.lock(!0)}go(){this.exploring&&(this.enter=!0,this.lock(!1),this.dwell=0,this.cursor>=5.06+1.6&&(this.cursor=9.34))}cue(){this.cursor<2.48?this.cursor=Math.max(this.cursor,2.48-1.17):this.cursor<5.06&&(this.fastTo=5.06-1.29)}step(){this.carry=0,this.cursor<2.48?this.cursor=2.48+.83:this.cursor<5.06?(this.cursor=6.24+.92,this.lock(!0)):this.cursor=11.82,this.time=this.cursor}advance(a,i=0){this.time+=a,this.dwell=Math.max(0,this.dwell-a);let o=Math.min(this.carry,a*.19);this.carry-=o;let l=this.cursor>2.48+.375?Math.min(Math.max(0,this.fastTo-this.cursor),a*2.05):0,p=this.cursor+a+o+Math.max(i,l),d=this.cursor<2.48?2.48:this.cursor<5.06?5.06:1/0;if(p>=d){this.carry+=p-d,this.cursor=d;return}if(this.exploring){let W=5.06+1.6;if(this.enter&&p>=W){this.cursor=9.34;return}if((this.dwell>0||this.pinned)&&p>=W){this.cursor=Math.max(this.cursor,W);return}}this.cursor=p}};var Mt="/assets/arisa-v5/open1440-RULJNKFV.webp";var Qt="/assets/arisa-v5/open390-OCDEZ3QJ.webp";var Ct="/assets/arisa-v5/cover768-6GTE6FDX.webp";var Dt="/assets/arisa-v5/cracked768-VIGQOQDP.webp";var At="/assets/arisa-v5/open768-W7OU3BL2.webp";var qt="/assets/arisa-v5/portrait1440-FCRIWUJ2.webp";var Pt="/assets/arisa-v5/portrait768-AYDDGOCB.webp";var Yt="/assets/arisa-v5/portrait390-FY5IQQPB.webp";var Bt="/assets/arisa-v5/loadA390-OG53D3AX.webp";var It="/assets/arisa-v5/hitA390-ITJ24CKH.webp";var Ht="/assets/arisa-v5/loadB390-CEA476TV.webp";var te="/assets/arisa-v5/hitB390-DNGLUIWF.webp";var ee="/assets/arisa-v5/loadA768-4GR6SU7A.webp";var ae="/assets/arisa-v5/hitA768-Q7AOC2YP.webp";var ie="/assets/arisa-v5/loadB768-DRJ4P2VY.webp";var se="/assets/arisa-v5/hitB768-XR5FIHAI.webp";var re="/assets/arisa-v5/loadA1440-IQUNGXZ2.webp";var oe="/assets/arisa-v5/hitA1440-66NBOORS.webp";var ne="/assets/arisa-v5/loadB1440-BK4FAVK4.webp";var ce="/assets/arisa-v5/hitB1440-76I65NI5.webp";var H=(J,a="0 0 24 24")=>'<svg aria-hidden="true" viewBox="'+a+'">'+J+"</svg>",Me=H('<path d="M5 2h5v20H5zm10 0h5v20h-5z"/>'),Qe=H('<path d="M5 2l16 10L5 22Z"/>'),Ce=H('<path d="M3.2 9a9.1 9.1 0 0 1 17.6.6M3 12.4 2.7 15M6.3 18.7c1.8-4.6-.2-7.7 2.5-10.1a5.35 5.35 0 0 1 8.82 4c0 4.9-1.3 7.6-1.8 8.6M9 21c1.5-2.4 1.56-6.45 1.6-8.8a1.65 1.65 0 0 1 3.3 0c0 3.6-.37 6.96-1.6 9.85M21 13c0 1.8-.34 3.6-.6 4.6" stroke-width="1.4"/>'),De=H([4,10,18,9,14,6,3].map((J,a)=>'<path d="M'+(2+a*4)+" "+(12-J/2)+"v"+J+'"/>').join(""),"0 0 28 24"),fe=[[Bt,It,Ht,te],[ee,ae,ie,se],[re,oe,ne,ce]],wt=[702/1518,.75,1.6],le=[[Zt,Rt,Qt,Yt],[Ct,Dt,At,Pt],[Xt,zt,Mt,qt]],pe=J=>[390,768,1440].map(a=>J.map(i=>"/assets/daylight-v1/sun-"+i+a+".webp")),de=pe(["loadA","hitA","loadB","hitB"]),ue=pe(["cover","cracked","open","portrait"]),Ae=H('<path d="M3 12h17m-7-7 7 7-7 7"/>'),qe=H('<path d="M12 12C10 9.3 8.8 7 6.1 7a5 5 0 0 0 0 10c4.9 0 6.9-10 11.8-10a5 5 0 0 1 0 10c-2.7 0-4-2.4-5.9-5Z"/>'),Pe=J=>H('<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.7 5.7M6.9 10h6.2'+(J?"":"M10 6.9v6.2")+'"/>');function si(J=document.body,{onEnd:a=()=>{},onReveal:i=()=>{},onPassage:o=()=>{},onReady:l=()=>{},onTracking:p=()=>{},leadIn:d=()=>0,sound:W=!1,autoplay:n=!0,daylight:c=()=>0,embedded:r=!1}={}){let e=document.createElement("bc-breach"),u=e.attachShadow({mode:"open"}),m=document.activeElement;e.lang="ru",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","BLACKCROWN. Нора разбивает стекло"),u.innerHTML=`<style>${Kt}</style><div class="shell"><div class="still"></div><canvas aria-hidden="true"></canvas></div>
 <section><header><div class="mark">${Ft}BLACKCROWN</div>
 <button class="skip">Пропустить ${H('<path d="m4 5 7 7-7 7m9-14 7 7-7 7" stroke-width="2"/>')}</button></header>
 <footer><button class="pause"></button>
 <button class="hit">${Ce}<span>Ударить по стеклу</span></button>
 <div class="explore" hidden><button class="pin" aria-pressed="false">${qe}<span>Оставить Нору</span></button>
 <i></i><button class="zoom" aria-pressed="false"></button></div>
 <button class="sound" aria-pressed="false" aria-label="Звук"><span>Звук выкл.</span>${De}</button>
 <div class="progress"><b></b></div></footer></section>`,J.append(e);let g=t=>u.querySelector(t),w=g("canvas"),U=g("b"),x=g(".still"),h=g(".pause"),j=g(".hit"),V=g(".sound"),B=g(".skip"),et=g(".explore"),A=g(".pin"),F=g(".zoom"),R=new AbortController,{signal:$}=R,y=(t,f,k)=>t.addEventListener(f,k,{signal:$}),O=new yt,v={x:0,y:0,focus:!1,still:!1},N=matchMedia("(prefers-reduced-motion:reduce)"),s=new kt,at=c()>=.5,rt=at?de:fe,Wt=at?ue:le,X,L,ot=!1,b=!1,ft=0,it=0,M=0,Q=0,C=[],D,Gt,Jt,nt=0,S=N.matches||!n,I=!1,xt=!1,lt=0,Lt=0,Z;w.className="theatre";let vt=937+Math.floor(Math.random()*7e4);function _t(t){I=t,!S&&t&&!O.set(!0)&&(I=!1),(S||!t)&&O.set(!1),V.setAttribute("aria-pressed",String(I)),V.querySelector("span").textContent=I?"Звук вкл.":"Звук выкл."}function z(t){S=t,it=0;let f=t?"Смотреть":"Пауза";h.setAttribute("aria-label",f),h.innerHTML=(t?Qe:Me)+"<span>"+f+"</span>",e.toggleAttribute("data-paused",t),_t(I),t||tt()}function me(t){let[f,k,E,K]=Wt[D];if(!X)return t<2.48?f:t<5.06?k:s.focus?K:E;let[T,St,ct,gt]=rt[D];return t<2.48-.58?f:t<2.48?T:t<2.48+.203?St:t<5.06-.705?k:t<5.06?ct:t<5.06+.218&&!s.focus?gt:s.focus?K:E}function dt(){let t=me(s.cursor);Gt!==t&&(x.style.backgroundImage="url("+t+")",Gt=t)}function ut(t=!1){if(b)return;let f=e.clientWidth,k=e.clientHeight;if(!f||!k||!t&&f===M&&k===Q)return;M=f,Q=k,D=f/k<=.66?0:f/k<=1.1?1:2;let E=Math.max(0,(f-k*wt[D])/2),K=E+Math.min(k*.067,f*.061),T=E>1?"linear-gradient(90deg, transparent "+E+"px, black "+K+"px, black calc(100% - "+K+"px), transparent calc(100% - "+E+"px))":"none";x.style.maskImage=T,x.style.webkitMaskImage=T,L||(dt(),X?.prepare(f,k,rt[D],wt[D])),L&&(L.resize(M,Q,vt,...C),q(0))}function pt(){b||(L?.dispose(),L=null,w.hidden=!0,e.removeAttribute("data-active"),X??=Nt(g(".shell"),vt),X.prepare(M,Q,rt[D],wt[D]),dt(),e.dataset.mode="poster")}function mt(){nt=performance.now(),A.setAttribute("aria-pressed",String(s.pinned)),A.querySelector("span").textContent=s.pinned?"Автопереход":"Оставить Нору",A.title=s.pinned?"Включить автоматический переход":"Удерживать кадр с Норой",F.innerHTML=Pe(s.focus)+"<span>"+(s.focus?"Дальше":"Ближе")+"</span>",F.setAttribute("aria-label",s.focus?"Общий план":"Крупный план"),F.setAttribute("aria-pressed",String(s.focus)),e.toggleAttribute("data-held",s.pinned),e.toggleAttribute("data-close",s.focus)}function ge(t){e.dataset.phase=Jt=t;let f=t==="transfer",k=t==="tracking";j.hidden=s.cursor>=5.06,et.hidden=!k,t==="cracked"&&(j.querySelector("span").textContent="Разбить стекло"),(t==="breaking"||k)&&(B.innerHTML="К черепу "+Ae,k&&(mt(),p())),f&&!xt&&(xt=!0,O.play("passage"),i()),e.toggleAttribute("data-leave",f)}function q(t){if(!b){if(s.phase==="end"){st();return}if(s.phase!==Jt&&ge(s.phase),s.phase==="transfer"&&o(s.cursor-9.34),v.daylight=c(),v.focus=s.focus,v.still=S&&(N.matches||!n),L)try{L.frame(s.cursor,t,v,s.time)}catch(f){console.warn("BREACH",f),pt()}else X&&(dt(),X.show(s.cursor-5.06));U.style.transform="scaleX("+Math.min(1,s.cursor/11.82)+")"}}function st(){b||(b=!0,R.abort(),Et.disconnect(),cancelAnimationFrame(ft),e.remove(),O.dispose(),xt||i(),a(I),m&&m!==document.body&&m.isConnected&&m.focus({preventScroll:!0}),L?.dispose(),w.width=w.height=1)}function tt(){!ft&&!b&&ot&&!S&&!document.hidden&&(ft=requestAnimationFrame(ye))}function ye(t){if(ft=0,b||S||document.hidden)return;let f=it?t-it:0,k=s.pinned&&s.phase==="tracking"&&t-nt>1450;if(k&&it&&f<31.5){tt();return}let E=Math.min(85,f);it=t;let K=s.cursor;Z?.down&&s.attend(),s.advance(E/1e3,d(K,E/1e3,2.48,5.06));for(let T of[2.48,5.06]){let St=L?.point?.x??(T===2.48?.325:.66),ct=(T===2.48?-1:1)*Math.max(.151,Math.abs(St-.5)*1.47);K<T-.526&&s.cursor>=T-.526&&O.play("windup",ct);let gt=T-(T===2.48?.155:.18);K<gt&&s.cursor>=gt&&O.play(T===2.48?"swing":"cross",ct),K<T&&s.cursor>=T&&O.play(T===2.48?"knock":"strike",ct)}!k&&L&&Lt<2&&f>40&&f<215&&s.cursor<9.34?++lt>=10&&(Lt++,lt=0,L.lower(),ut(!0)):lt=Math.max(0,lt-.25),q(E),tt()}function bt(){if(s.phase==="transfer"||(N.matches||!n)&&S)return st();s.go(),S&&z(!1),q(0)}function jt(t){if(!b){if(s.exploring){if(t){if(s.enter)return;s.lock(!0),mt(),S&&!N.matches&&z(!1)}else bt();return}if(s.cursor>=9.34){S&&z(!1);return}if((N.matches||!n)&&S){s.step(),q(0);return}if(t?.clientX!=null){let f=[t.clientX/M,t.clientY/Q];s.cursor<2.48-.16?(C=f,L?.aimAt(...C)):s.cursor>=2.48&&s.cursor<5.06-.187&&(C=[C[0],C[1],...f],L?.aimAt(...C))}s.cue(),S&&z(!1),O.play("touch")}}function Tt(t){S||s.cursor>=9.34||(nt=performance.now(),v.x=Math.max(-1,Math.min(1,t.clientX/M*2-1)),v.y=Math.max(-1,Math.min(1,t.clientY/Q*2-1)),s.attend())}let Ut=t=>t.composedPath().some(f=>f instanceof HTMLButtonElement);y(e,"pointermove",t=>{Z&&Math.hypot(t.clientX-Z.x,t.clientY-Z.y)>8&&(Z.moved=!0),t.isPrimary&&Tt(t)}),y(e,"pointerdown",t=>{!t.isPrimary||Ut(t)||(Z={x:t.clientX,y:t.clientY,moved:!1,down:!0},Tt(t))}),y(window,"pointerup",()=>{Z&&(Z.down=!1)}),y(e,"pointercancel",()=>{Z=null,v.x=v.y=0}),y(e,"pointerleave",t=>{t.pointerType==="mouse"&&(v.x=v.y=0)}),y(e,"click",t=>{!Ut(t)&&!Z?.moved&&jt(t),Z=null}),y(h,"click",()=>z(!S)),y(j,"click",()=>jt()),y(V,"click",()=>{_t(!I),I&&O.play("tap")}),y(B,"click",()=>s.exploring?bt():st()),y(A,"click",()=>{s.enter||(s.lock(!s.pinned),mt(),S&&!N.matches&&z(!1),O.play("tap"))}),y(F,"click",()=>{s.enter||(s.zoom(),mt(),S&&!N.matches&&z(!1),S&&q(0),O.play("touch"))}),y(document,"keydown",t=>{if(!(t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Tab"){let f=Array.from(u.querySelectorAll("button")).filter(E=>E.offsetWidth),k=f.indexOf(u.activeElement)+(t.shiftKey?-1:1);u.activeElement||(k=t.shiftKey?f.length-1:0),f[(k+f.length)%f.length].focus({preventScroll:!0}),s.attend()}else if(t.key==="Escape")st();else if(t.key==="p"||t.code==="KeyP")z(!S);else if(t.key.startsWith("Arrow")&&s.exploring)nt=performance.now(),t.key==="ArrowLeft"&&(v.x=Math.max(-1,v.x-.3)),t.key==="ArrowRight"&&(v.x=Math.min(1,v.x+.3)),t.key==="ArrowDown"&&(v.y=Math.min(1,v.y+.3)),t.key==="ArrowUp"&&(v.y=Math.max(-1,v.y-.3)),s.attend();else if((t.code==="Space"||t.key==="Enter")&&!u.activeElement)jt();else return;t.preventDefault()}});function Ot(){let t=c()>=.5;e.toggleAttribute("data-day",t),t!==at&&(at=t,Wt=t?ue:le,rt=t?de:fe,L||(dt(),X?.prepare(M,Q,rt[D],wt[D]))),!(!ot||b)&&(nt=performance.now(),s.attend(),S&&!document.hidden&&q(0))}Ot(),y(window,"blackcrown:daylight",Ot),y(window,"wheel",t=>{r&&Math.abs(t.deltaY)>14&&!t.ctrlKey&&!s.pinned&&st()}),y(document,"visibilitychange",()=>{it=0,tt()}),y(window,"pagehide",()=>{b||z(!0)}),y(N,"change",()=>{N.matches&&z(!0)}),y(w,"webglcontextlost",t=>{t.preventDefault(),pt()});let Et=new ResizeObserver(()=>ut());return Et.observe(e),ut(),z(S),_t(W),(async()=>{try{if(!window.WebGL2RenderingContext||!w.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))pt();else{let{build:t}=await import("/assets/arisa-v5/scene-DLNPWG4C.js");if(b)return;let f=await t(w,{embedded:r,signal:$});if(b||X){f.dispose(),X&&!b&&(ot=!0,q(0),tt());return}let k=M,E=Q,K=C;try{f.resize(M,Q,vt,...C),await f.preheat()}catch(T){throw f.dispose(),T}if(b||X){f.dispose(),X&&!b&&(ot=!0,q(0),tt());return}L=f,(k!==M||E!==Q||K!==C)&&ut(!0),L&&(e.dataset.mode="3d",e.setAttribute("data-active",""))}}catch(t){b||(console.warn("BREACH",t),pt())}b||(ot=!0,q(0),l(!S&&!!L),tt())})(),{finish:st,host:e}}export{si as mount};
