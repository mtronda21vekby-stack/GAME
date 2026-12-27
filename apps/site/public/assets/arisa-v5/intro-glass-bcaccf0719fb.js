import { c as Kt } from "/assets/arisa-v5/chunk-RBTVZWZK.js";
function Xt(T, e) {
  let a = document.createElement("canvas"),
    f = a.getContext("2d"),
    d = document.createElement("canvas"),
    m = d.getContext("2d"),
    u = new Image(),
    G = [new Image(), new Image(), new Image(), u],
    c = !1,
    l = [],
    o,
    i,
    r;
  T.append(a);
  function p(y, v, S, h) {
    let W = S[3],
      V = Math.min(1.5, devicePixelRatio, Math.sqrt(13e5 / (y * v)));
    if (o = a.width = d.width = Math.round(y * V), i = a.height = d.height = Math.round(v * V), !o || !i) return;
    const scale = Math.max(i,o/h);
    let tt = .5 + (h < .6 ? .171 : h < 1.1 ? .153 : .121) * h * scale / o,
      at = .5 - .075 * scale / i;
    r !== W && (r = W, G.forEach((Z, N) => {
      Z.src = S[N];
    })), c = !1, l = Kt(o / i, tt, at, e).map(({
      p: Z,
      cx: N,
      cy: $,
      n: K,
      speed: x,
      group: E
    }) => {
      let k = new Path2D();
      for (let [X, s] of Z) k.lineTo((X - N) * i, (s - $) * i);
      return k.closePath(), {
        path: k,
        cx: N,
        cy: $,
        n: K,
        speed: x,
        group: E,
        hx: tt,
        hy: at
      };
    });
  }
  function w(y) {
    if (y > 1.98) return c && (f.clearRect(0, 0, o, i), c = !1), !1;
    if (!f || !u.complete || !u.naturalWidth || y < 0) return !1;
    if (!c) {
      let v = Math.max(i / u.height, o / u.width),
        S = u.width * v,
        h = u.height * v;
      m.fillStyle = r.includes("/daylight-v1/") ? "#f3f2f7" : "#030911", m.fillRect(0, 0, o, i), m.drawImage(u, (o - S) / 2, (i - h) / 2, S, h), c = !0;
    }
    f.clearRect(0, 0, o, i);
    for (let {
      path: v,
      cx: S,
      cy: h,
      n: W,
      group: V,
      speed: q,
      hx: tt,
      hy: at
    } of l) {
      let Z = S - tt * o / i,
        N = h - at,
        $ = Math.hypot(Z, N) || 1,
        K = Math.max(0, y - .006 - Math.min(.28, $ * .208) - (.012 + .072 * Math.min(1, $ * 2)) * q),
        x = S + Z / $ * K * (q + .28),
        E = h + N / $ * K * (.3 + q) + K * K * (1.55 + V);
      E > 2.2 || (f.save(), f.translate(x * i, E * i), f.rotate(K * (W - .5) * 8), f.scale(Math.cos(K * (4 + q)), 1 + .34 * K),
      f.strokeStyle="rgba(8,29,43,.77)", f.lineWidth=2.35, f.stroke(v), f.clip(v),
      f.drawImage(d, -S*i+Math.sin(K*6)*i*.012*(W-.5), -h*i+Math.sin(K*9)*i*.008*(.5-q)),
      f.fillStyle="rgba(172,221,252,"+Math.pow(Math.max(0,Math.cos(14*W+K*9)),16)*Math.min(.41,K*4)+")",
      f.fill(v), f.strokeStyle="rgba(195,235,255,"+(.18+.63*Math.abs(Math.cos(11*W+K*6)))+")",
      f.lineWidth=1.55+Math.abs(Math.sin(9*K))*1.9, f.stroke(v), f.restore());
    }
    return !0;
  }
  return {
    prepare: p,
    show: w
  };
}
var P = (T, e) => T + Math.random() * (e - T);
var ht = class {
  constructor() {
    this.enabled = !1, this.ctx = null, this.bus = null, this._away = !1, this._sync = this._sync.bind(this), this._leave = () => {
      this._away = !0, this._sync();
    }, this._return = () => {
      this._away = !1, this._sync();
    }, document.addEventListener("visibilitychange", this._sync);
    for (let e of ["blur", "pagehide"]) window.addEventListener(e, this._leave);
    for (let e of ["focus", "pageshow"]) window.addEventListener(e, this._return);
  }
  get audible() {
    return this.enabled && !this._away && !document.hidden;
  }
  toggle() {
    return this.set(!this.enabled);
  }
  set(e) {
    if (e) {
      if (!this.ctx || this.ctx.state === "closed") {
        let a = window.AudioContext || window.webkitAudioContext;
        if (!a) return !1;
        try {
          this.ctx = new a(), this._buffers();
        } catch {
          return this.enabled = !1, !1;
        }
      }
      this._away = !1;
    }
    return this.enabled = !!e, this._sync(), this.enabled;
  }
  _buffers() {
    let e = this.ctx,
      a = e.sampleRate,
      d = (this.noise = e.createBuffer(1, Math.round(a * 4.7), a)).getChannelData(0);
    for (let u = 0; u < d.length; u++) d[u] = Math.random() * 2 - 1;
    let m = this.room = e.createBuffer(2, Math.round(a * 1.45), a);
    for (let u = 0; u < 2; u++) {
      let G = m.getChannelData(u),
        c = 0;
      for (let l = Math.round(.021 * a); l < G.length; l++) {
        let o = l / a;
        c += (P(-1, 1) - c) * (.55 * Math.exp(-o * 3) + .09), G[l] = c * Math.exp(-5.1 * o);
      }
      for (let l of [.014, .035, .053, .085]) G[Math.round(a * (l + P(0, .004)))] += P(.7, 1.4) * Math.exp(-l * 7);
    }
  }
  _sync() {
    let e = this.ctx;
    if (e) {
      if (this.audible) {
        e.state !== "running" && e.resume().catch(() => {}), this.bus || this._start();
        return;
      }
      if (this.bus) {
        let a = this.bus;
        this.bus = null;
        let f = this.enabled || document.hidden ? 0 : .025,
          d = e.currentTime + f;
        a.out.gain.cancelScheduledValues(e.currentTime), a.out.gain.setValueAtTime(a.out.gain.value, e.currentTime), a.out.gain.linearRampToValueAtTime(0, d);
        for (let u of a.sources) try {
          u.stop(d);
        } catch {}
        let m = () => {
          a.out.disconnect(), !this.bus && e.state === "running" && e.suspend().catch(() => {});
        };
        f ? setTimeout(m, 42) : m();
      }
    }
  }
  _start() {
    let e = this.ctx,
      a = e.currentTime,
      f = e.createGain();
    f.gain.setValueAtTime(0, a), f.gain.linearRampToValueAtTime(.73, a + .065), f.connect(e.destination);
    let d = e.createDynamicsCompressor();
    d.threshold.value = -13, d.knee.value = 8, d.ratio.value = 7, d.attack.value = .003, d.release.value = .21, d.connect(f);
    let m = e.createBiquadFilter();
    m.type = "highpass", m.frequency.value = 25, m.Q.value = .57, m.connect(d);
    let u = e.createConvolver();
    u.buffer = this.room;
    let G = e.createGain();
    G.gain.value = .235, u.connect(G), G.connect(m);
    let c = e.createGain();
    c.gain.setValueAtTime(0, a), c.gain.linearRampToValueAtTime(.83, a + 1.5), c.connect(m), this.bus = {
      out: f,
      mix: m,
      reverb: u,
      bed: c,
      sources: new Set(),
      last: {}
    };
    for (let [l, o, i] of [[1, .056, 0], [1.0053, .031, -.24], [1.4992, .019, .25], [2, .014, .19], [2.0063, .012, -.42], [3, .006, .54], [4.001, .003, -.35]]) {
      let r = e.createOscillator(),
        p = e.createGain();
      r.frequency.value = 43.6535 * l, p.gain.value = o, r.connect(p), this._pan(p, i).connect(c), this._run(r, a);
    }
    for (let l of [-1, 1]) {
      let o = e.createBufferSource(),
        i = e.createBiquadFilter();
      o.buffer = this.noise, o.loop = !0, o.playbackRate.value = l === 1 ? .875 : .965, i.type = "bandpass", i.frequency.value = 980 + l * 170, i.Q.value = .59;
      let r = e.createOscillator(),
        p = e.createGain();
      r.frequency.value = .055 + l * .012, p.gain.value = 460, r.connect(p), p.connect(i.frequency);
      let w = e.createGain();
      w.gain.value = .021, o.connect(i), i.connect(w), this._pan(w, .7 * l).connect(c), this._run(r, a), this._run(o, a, null, l === 1 ? 1.6 : 0);
    }
  }
  _run(e, a, f = null, d = null) {
    let m = this.bus.sources;
    m.add(e), e.onended = () => {
      m.delete(e), e.disconnect();
    }, d === null ? e.start(a) : e.start(a, d), f !== null && e.stop(f);
  }
  _pan(e, a) {
    if (!a || !this.ctx.createStereoPanner) return e;
    let f = this.ctx.createStereoPanner();
    return f.pan.value = a, e.connect(f), f;
  }
  play(e, a = 0) {
    if (!this.audible || !this.bus) return;
    let {
      ctx: f,
      bus: d
    } = this;
    f.state !== "running" && f.resume().catch(() => {});
    let m = f.currentTime;
    if (m - (d.last[e] ?? -10) < (e === "strike" ? .25 : .07)) return;
    d.last[e] = m;
    let u = m + .006,
      G = (o, i, r, p, w, y, v) => {
        let S = f.createGain();
        S.gain.setValueAtTime(0, i), S.gain.linearRampToValueAtTime(p, i + y), S.gain.exponentialRampToValueAtTime(2e-5, i + r), o.connect(S);
        let h = this._pan(S, w);
        h.connect(d.mix), v && h.connect(d.reverb);
      },
      c = (o, i, r, p, w, y = 0, v = .003, S = "sine") => {
        let h = f.createOscillator(),
          W = u + o;
        h.type = S, h.frequency.setValueAtTime(i, W), h.frequency.exponentialRampToValueAtTime(r, W + Math.min(.33, p * .75)), G(h, W, p, w, y, v, i > 90), this._run(h, W, W + p + .01);
      },
      l = (o, i, r, p, w, y = 0, v = .002, S = .78) => {
        let h = f.createBufferSource(),
          W = f.createBiquadFilter(),
          V = u + o;
        h.buffer = this.noise, W.type = "bandpass", W.Q.value = S, W.frequency.setValueAtTime(i, V), W.frequency.exponentialRampToValueAtTime(r, V + p * .8), h.connect(W), G(W, V, p, w, y, v, !0), this._run(h, V, V + p + .01, P(0, 2));
      };
    switch (e) {
      case "windup":
        l(0, 830, 240, .29, .069, a, .086, 1.05), l(.094, 2770, 1640, .23, .032, -a * .65, .056), l(.155, 670, 1150, .23, .062, a * .82, .073);
        break;
      case "swing":
      case "cross":
        {
          let o = e === "cross",
            i = o ? 1 : .77,
            r = o ? .123 : .106;
          l(0, 192, 770, .362, .25 * i, a * 1.18, r, .68), l(.031, 860, 3180, .225, .13 * i, a, r * .78, .83), l(.06, 3170, 411, .158, .061 * i, a * .69, r * .5, .68);
          break;
        }
      case "knock":
        d.bed.gain.cancelScheduledValues(u), d.bed.gain.setTargetAtTime(.35, u, .009), d.bed.gain.setTargetAtTime(.83, u + .104, .24), l(0, 1230, 227, .145, .56, a, .001), l(.006, 376, 108, .452, .46, a * .81, .004, .62), c(.001, 184, 48, .155, .39, a * .78, .0018), c(.006, 85, 51, .59, .285, a * .46, .005), c(.012, 397, 323, .192, .084, a * .92, .002, "triangle"), c(.019, 829, 809, .454, .053, a * 1.06, .0018);
        for (let [o, i] of [.014, .023, .041, .059, .098, .146, .294, .503].entries()) {
          let r = o % 2 === 0 ? -1 : 1,
            p = a * .62 + r * (.07 + .067 * o),
            w = P(1510, 3450),
            y = .174 / (1 + o * .37);
          l(i, w * 1.64, 1280, .052, y, p, 8e-4, 1.05), c(i + .002, w, w * .977, .096, y * .221, p, .001);
        }
        break;
      case "passage":
        d.bed.gain.setTargetAtTime(.16, u, .28), l(0, 146, 2430, 1.15, .19, -.23, .64, .42), l(.55, 2180, 275, 1.67, .112, .41, .55, .79), c(0, 49, 34, 1.17, .13, -.14, .57), c(.82, 96, 41, 1.4, .22, .14, .062);
        for (let [o, i] of [6, 9, 13.5, 18, 26.99].entries()) c(.46 + o * .078, 43.6535 * i * 1.041, 43.6535 * i, 1.46 - o * .071, .046 - o * .005, o * .29 - .62, .14), c(.57 + o * .07, 43.6535 * i * 2.004, 43.6535 * i * 2, .94, .018, .57 - o * .29, .097);
        break;
      case "strike":
        d.bed.gain.cancelScheduledValues(u), d.bed.gain.setTargetAtTime(.23, u, .013), d.bed.gain.setTargetAtTime(.83, u + .19, .35), c(0, 181, 44, .188, .43, a * .68), l(.002, 1280, 295, .14, .438, a, .001, .77), l(.036, 2480, 5800, .54, .133, .06, .063, .96), c(.013, 66, 36, 1.48, .39, 0, .016), c(.011, 109, 79, .65, .155, a * .52, .004, "triangle"), l(0, 2380, 490, .165, .546, a * 1.05), l(.011, 518, 140, .76, .46, a * .61), l(.033, 5230, 3910, .45, .19, .16);
        for (let [o, i, r] of [[0, 815, .088], [.009, 1283, .06], [.022, 2822, .044]]) c(o, i, i * .97, .43, r, a, .001);
        for (let o = 0; o < 13; o++) {
          let i = .017 + (o / 13) ** 1.9 * 1.05 + P(0, .024),
            r = P(1540, 4370),
            p = P(-.86, .86),
            w = .045 * (1 - o / 15);
          c(i, r, r * .993, P(.12, .55), w, p, .001), c(i, r * 1.54, r * 1.52, .159, w * .39, p, .001), l(i, 6100, 3400, .064, w * 2.1, p, .001);
        }
        break;
      case "touch":
        c(0, 127, 65, .44, .155), l(0, 1530, 790, .165, .072, .25), c(.014, 523, 523, .54, .036, .28, .009), c(.042, 786, 785, .48, .016, .38, .023);
        break;
      case "link":
        for (let [o, i] of [6, 9, 12, 16].entries()) c(o * .074, 43.6535 * i * .986, 43.6535 * i, .98, .052 - o * .009, o * .19 - .29, .018);
        l(0, 1e3, 3460, .515, .037, .23, .23);
        break;
      case "reset":
        l(0, 2130, 170, .81, .14, -.12, .265), c(0, 521, 174, .65, .042, .26, .081), c(.046, 174, 43.6, .902, .093, 0, .24);
        break;
      case "tap":
        c(0, 394, 263, .129, .045, 0, .001), l(0, 1850, 940, .084, .039);
        break;
    }
  }
  dispose() {
    document.removeEventListener("visibilitychange", this._sync);
    for (let e of ["blur", "pagehide"]) window.removeEventListener(e, this._leave);
    for (let e of ["focus", "pageshow"]) window.removeEventListener(e, this._return);
    this.set(!1), this.ctx && this.ctx.state !== "closed" && this.ctx.close().catch(() => {}), this.ctx = null;
  }
};
var Ft = `:host {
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
`;
var Zt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 31"><g fill="#f4fcfc"><path d="M0 4L12 12L17 25H8ZM14 14L24 0L34 14L29 25L24 16L19 25ZM36 12L48 4L40 25H31Z"/><path d="M9 27H39L37.5 30H10.5Z"/></g></svg>
`;
var zt = "/assets/arisa-v5/cover1440-K3W55INT.webp";
var Rt = "/assets/arisa-v5/cover390-HPLUTBSM.webp";
var Mt = "/assets/arisa-v5/cracked1440-FREPUZ7S.webp";
var $t = "/assets/arisa-v5/cracked390-7AT5CUMP.webp";
var wt = class {
  cursor = 0;
  time = 0;
  dwell = 0;
  pinned = !1;
  focus = !1;
  fastTo = 0;
  carry = 0;
  enter = !1;
  get phase() {
    return this.cursor < 2.48 ? "ready" : this.cursor < 5.06 ? "cracked" : this.cursor < 6.24 ? "breaking" : this.cursor < 9.34 ? "tracking" : this.cursor < 11.82 ? "transfer" : "end";
  }
  get exploring() {
    return this.cursor >= 5.06 && this.cursor < 9.34;
  }
  attend() {
    this.exploring && !this.enter && (this.dwell = 2.45);
  }
  lock(e) {
    this.pinned = e, this.dwell = e ? 0 : 1.56;
  }
  zoom() {
    this.focus = !this.focus, this.lock(!0);
  }
  go() {
    this.exploring && (this.enter = !0, this.lock(!1), this.dwell = 0, this.cursor >= 5.06 + 1.6 && (this.cursor = 9.34));
  }
  cue() {
    this.cursor < 2.48 ? this.cursor = Math.max(this.cursor, 2.48 - 1.17) : this.cursor < 5.06 && (this.fastTo = 5.06 - 1.29);
  }
  step() {
    this.carry = 0, this.cursor < 2.48 ? this.cursor = 2.48 + .83 : this.cursor < 5.06 ? (this.cursor = 6.24 + .92, this.lock(!0)) : this.cursor = 11.82, this.time = this.cursor;
  }
  advance(e, a = 0) {
    this.time += e, this.dwell = Math.max(0, this.dwell - e);
    let f = Math.min(this.carry, e * .19);
    this.carry -= f;
    let d = this.cursor > 2.48 + .375 ? Math.min(Math.max(0, this.fastTo - this.cursor), e * 2.05) : 0,
      m = this.cursor + e + f + Math.max(a, d),
      u = this.cursor < 2.48 ? 2.48 : this.cursor < 5.06 ? 5.06 : 1 / 0;
    if (m >= u) {
      this.carry += m - u, this.cursor = u;
      return;
    }
    if (this.exploring) {
      let G = 5.06 + 1.6;
      if (this.enter && m >= G) {
        this.cursor = 9.34;
        return;
      }
      if ((this.dwell > 0 || this.pinned) && m >= G) {
        this.cursor = Math.max(this.cursor, G);
        return;
      }
    }
    this.cursor = m;
  }
};
var Ct = "/assets/arisa-v5/open1440-RULJNKFV.webp";
var Dt = "/assets/arisa-v5/open390-OCDEZ3QJ.webp";
var At = "/assets/arisa-v5/cover768-6GTE6FDX.webp";
var qt = "/assets/arisa-v5/cracked768-VIGQOQDP.webp";
var Yt = "/assets/arisa-v5/open768-W7OU3BL2.webp";
var Pt = "/assets/arisa-v5/portrait1440-FCRIWUJ2.webp";
var Bt = "/assets/arisa-v5/portrait768-AYDDGOCB.webp";
var It = "/assets/arisa-v5/portrait390-FY5IQQPB.webp";
var Ht = "/assets/arisa-v5/loadA390-OG53D3AX.webp";
var te = "/assets/arisa-v5/hitA390-ITJ24CKH.webp";
var ee = "/assets/arisa-v5/loadB390-CEA476TV.webp";
var ae = "/assets/arisa-v5/hitB390-DNGLUIWF.webp";
var ie = "/assets/arisa-v5/loadA768-4GR6SU7A.webp";
var se = "/assets/arisa-v5/hitA768-Q7AOC2YP.webp";
var re = "/assets/arisa-v5/loadB768-DRJ4P2VY.webp";
var oe = "/assets/arisa-v5/hitB768-XR5FIHAI.webp";
var ne = "/assets/arisa-v5/loadA1440-IQUNGXZ2.webp";
var ce = "/assets/arisa-v5/hitA1440-66NBOORS.webp";
var fe = "/assets/arisa-v5/loadB1440-BK4FAVK4.webp";
var le = "/assets/arisa-v5/hitB1440-76I65NI5.webp";
var H = (T, e = "0 0 24 24") => '<svg aria-hidden="true" viewBox="' + e + '">' + T + "</svg>",
  Ce = H('<path d="M5 2h5v20H5zm10 0h5v20h-5z"/>'),
  De = H('<path d="M5 2l16 10L5 22Z"/>'),
  Ae = H('<path d="M3.2 9a9.1 9.1 0 0 1 17.6.6M3 12.4 2.7 15M6.3 18.7c1.8-4.6-.2-7.7 2.5-10.1a5.35 5.35 0 0 1 8.82 4c0 4.9-1.3 7.6-1.8 8.6M9 21c1.5-2.4 1.56-6.45 1.6-8.8a1.65 1.65 0 0 1 3.3 0c0 3.6-.37 6.96-1.6 9.85M21 13c0 1.8-.34 3.6-.6 4.6" stroke-width="1.4"/>'),
  qe = H([4, 10, 18, 9, 14, 6, 3].map((T, e) => '<path d="M' + (2 + e * 4) + " " + (12 - T / 2) + "v" + T + '"/>').join(""), "0 0 28 24"),
  de = [[Ht, te, ee, ae], [ie, se, re, oe], [ne, ce, fe, le]],
  xt = [702 / 1518, .75, 1.6],
  ue = [[Rt, $t, Dt, It], [At, qt, Yt, Bt], [zt, Mt, Ct, Pt]],
  ge = T => [390, 768, 1440].map(e => T.map(a => "/assets/daylight-v1/sun-" + a + e + ".webp")),
  pe = ge(["loadA", "hitA", "loadB", "hitB"]),
  me = ge(["cover", "cracked", "open", "portrait"]),
  Ye = H('<path d="M3 12h17m-7-7 7 7-7 7"/>'),
  Pe = H('<path d="M12 12C10 9.3 8.8 7 6.1 7a5 5 0 0 0 0 10c4.9 0 6.9-10 11.8-10a5 5 0 0 1 0 10c-2.7 0-4-2.4-5.9-5Z"/>'),
  Be = T => H('<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.7 5.7M6.9 10h6.2' + (T ? "" : "M10 6.9v6.2") + '"/>');
// One clock, anchored to entry into tracking or the most recent input.
// No timers survive an unmount, a tab switch or a playback pause.
class GlassIdle {
  constructor(random = Math.random){
    this.random = random;
    this.handR={};
    this.handL={};
    this.reset();
  }
  clearHand(h){
    h.reach=h.press=h.slide=h.pulse=0;
  }
  reset(){
    this.start=null;
    this.returning=null;
    this.cue=0;
    this.next=5000;
    this.previous=0;
    this.streak=0;
    this.clearHand(this.handR);
    this.clearHand(this.handL);
  }
  touch(now){
    if (!this.returning && (this.handR.reach>0 || this.handL.reach>0)) {
      this.returning={now, R:{...this.handR}, L:{...this.handL}};
    }
    this.start=now;
    this.cue=this.previous=this.streak=0;
    this.next=5000;
  }
  play(at) {
    // First right, then both. After that vary the hand, interval and lead.
    let count=this.cue===0 ? 1 : this.cue===1 ? 2 : (this.random()<.5 ? 1 : 2);
    if(count===this.previous && this.streak>=2) count=3-count;
    this.streak=count===this.previous ? this.streak+1 : 1;
    this.previous=count;
    const rightFirst=this.cue===0 || (this.cue!==1 && this.random()<.5);
    const lead=rightFirst ? this.handR : this.handL;
    const follow=rightFirst ? this.handL : this.handR;
    lead.at=at;
    lead.tempo=this.cue<2 ? 1 : .93+.14*this.random();
    lead.hold=this.cue===0 ? 0 : count===2 ? 420+this.random()*290 : this.random()*380;
    follow.at=count===2 ? at+120+this.random()*140 : Infinity;
    follow.tempo=lead.tempo*(.96+.06*this.random());
    follow.hold=Math.max(0,lead.hold-125);
    this.contacted=false;
    this.cue++;
    this.next=this.cue===1 ? 10000 : at+5380+this.random()*2250;
  }
  update(now, held=false) {
    const ease=(t,a,b)=>{
      const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
      return u*u*u*(10+u*(-15+6*u));
    };
    if(held || this.start===null) this.touch(now);
    if(this.returning){
      const {now:start,R,L}=this.returning;
      const t=now-start;
      const retract=(hand,from)=>{
        hand.press=from.press*(1-ease(t,0,170));
        hand.reach=from.reach*(1-ease(t,0,565));
        hand.slide=from.slide*(1-ease(t,0,565));
        hand.pulse=from.pulse;
      };
      retract(this.handR,R);
      retract(this.handL,L);
      if(t>=565)this.returning=null;
      return true;
    }
    const age=now-this.start;
    // Drop obsolete cues on a stalled renderer instead of replaying a burst.
    if(age>=this.next) this.play(age-this.next<=250?this.next:age);
    if(!this.cue) return true;
    // If a stall skipped the entire hold, show the actual contact pose
    // once, without delaying the next cue or stacking stale gestures.
    const leadAt=Math.min(this.handR.at,this.handL.at);
    const missed=!this.contacted && age-leadAt>2100 && age<this.next-450;
    const pose=hand=>{
      const t=missed && Number.isFinite(hand.at) ? 1610 : (age-hand.at)/hand.tempo, d=hand.hold;
      if(t<=0 || t>=3330+d){this.clearHand(hand);return;}
      hand.reach=ease(t,0,1160)*(1-ease(t,2130+d,3330+d));
      hand.press=ease(t,880,1240)*(1-ease(t,2030+d,2320+d));
      hand.slide=ease(t,1440+d*.4,2090+d);
      hand.pulse=ease(t,1060,2050+d);
    };
    pose(this.handR);
    pose(this.handL);
    if (Number(this.handR.press>.78)+Number(this.handL.press>.78)===this.previous) this.contacted=true;
    return true;
  }
}

// Project a fading mist imprint onto the glass, anchored at the point of
// initial contact. The moving highlight follows the actual pad and rolls off
// its edge. One canvas serves both the live rig and the lightweight player.
function glassHighlights(host) {
  const layer=document.createElement('canvas');
  layer.className="glass-contact";
  layer.setAttribute('aria-hidden','true');
  layer.style.cssText='display:none;position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none';
  host.style.isolation="isolate";
  host.append(layer);
  const ctx=layer.getContext('2d'),marks=[null,null];
  let ox=0,oy=0;
  const stamp=(shine)=>{
    const tile=document.createElement("canvas");tile.width=tile.height=128;
    const c=tile.getContext("2d");
    if(!c)return tile;
    c.translate(64,64);
    const wash=c.createRadialGradient(-5,-9,1,0,0,63);
    const stops=shine?["rgba(8,19,38,.24)","rgba(68,98,146,.12)","rgba(190,217,255,.37)","rgba(157,179,255,.11)","rgba(195,230,255,0)"]
    :["rgba(213,230,251,.44)","rgba(173,204,224,.59)","rgba(222,239,252,.47)","rgba(202,223,253,.14)","rgba(218,237,255,0)"];
    [.0,.26,.43,.63,1].forEach((x,i)=>wash.addColorStop(x,stops[i]));
    c.fillStyle=wash;c.fillRect(-64,-64,128,128);
    if(shine){
      c.lineCap="round";
      for(const [start,extent,r,width,color] of [[3.45,1.19,25,2.9,"#e7faffbd"],[4.26,.56,30,1.5,"#fff7"],[.52,.99,26,3,"#04142180"]]){
        c.beginPath();c.arc(0,0,r,start,start+extent);
        c.strokeStyle=color;c.lineWidth=width;c.stroke();
      }
    }else{
      c.globalCompositeOperation="destination-out";
      for(let i=-30;i<31;i+=3.2){
        c.beginPath();c.moveTo(-42,i);c.quadraticCurveTo(-5,i-13,42,i+8);
        c.lineWidth=1.3;c.strokeStyle="#0004";c.stroke();
      }
    }
    return tile;
  };
  const wet=stamp(false),edge=stamp(true);
  function reflect(w,h,t,pose,strength) {
    const tx=pose.x*.09+pose.tiltX*.052,ty=pose.y*.05+pose.tiltY*.033;
    ox+=(tx-ox)*.11;oy+=(ty-oy)*.11;
    const shift=h*(.021*Math.sin(.55*t)+ox);
    ctx.save();
    ctx.globalAlpha=strength;
    ctx.translate(shift,h*(.009*Math.cos(.4*t)+oy));
    ctx.transform(1,0,-.39,1,0,0);
    const light=(x,width,opacity,from,to)=>{
      const g=ctx.createLinearGradient(0,from,0,to);
      g.addColorStop(0,"rgba(192,222,255,"+opacity+")");
      g.addColorStop(.36,"rgba(196,210,255,"+opacity*.54+")");
      g.addColorStop(1,"rgba(155,179,239,0)");
      ctx.fillStyle=g;ctx.fillRect(x,-.15*h,width,h*1.3);
    };
    const x=.24*w+.19*h;
    light(x-.112*h,.053*h,.104,0,h*.81);
    light(x-.053*h,.051*h,.065,0,h*.67);
    light(x,.0029*h,.25,-.09*h,h*.81);
    light(x+.005*h,.0014*h,.115,0,h*.78);
    light(x+w*.65,.029*h,.08,h,0);
    light(x+w*.65+.034*h,.0023*h,.15,h,.29*h);
    ctx.restore();
  }
  return function glow(pose,cursor,time,w,h,poster=false) {
    if(!ctx)return;
    if(!pose || !w || !h || cursor>=9.34) {
      marks[0]=marks[1]=null;
      layer.style.display="none";return;
    }
    if(!poster && !marks[0] && !marks[1] && !pose.padsR && !pose.padsL) {
      layer.style.display="none";return;
    }
    const ratio=Math.min(window.devicePixelRatio||1,1.6,Math.sqrt(1200000/(w*h)));
    const width=Math.round(w*ratio),height=Math.round(h*ratio);
    if(layer.width!==width || layer.height!==height) {
      layer.width=width;layer.height=height;marks[0]=marks[1]=null;
    }
    layer.style.display="block";
    ctx.setTransform(width/w,0,0,height/h,0,0);
    ctx.clearRect(0,0,w,h);
    if(poster)reflect(w,h,time,pose,cursor<5.06?1:.7*Math.min(1,(cursor-5.06)/1.15));
    const put=(tile,x,y,a,b,rotation,alpha)=>{
      ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(rotation);
      ctx.drawImage(tile,-a,-b,a*2,b*2);ctx.restore();
    };
    function imprint(side,pads,hand) {
      const pressure=hand?.press||0;
      let mark=marks[side];
      if(pads && pressure>.04){
        // Project from the tip of the glove toward the pad, keeping the
        // highlight on the glove even when the fingers are spread.
        const points=pads.map((p,i)=>{
          const inset=i===0?0:poster ? .032 : i===5 ? .092 : .061;
          return [(p.x+(pads[0].x-p.x)*inset)*w,(p.y+(pads[0].y-p.y)*inset)*h];
        });
        const [[x,y],[mx,my]]=points;
        const span=Math.hypot(mx-x,my-y);
        if(!mark) mark=marks[side]={first:points.map(point=>point.slice())};
        // The print dries behind a dragged hand. Keep the wet trail local.
        for (let j=0;j<points.length;j++) {
          const from=mark.first[j], to=points[j];
          const dx=to[0]-from[0], dy=to[1]-from[1];
          const mix=1-Math.min(1,span*.52/Math.max(.1,Math.hypot(dx,dy)));
          from[0]+=dx*mix; from[1]+=dy*mix;
        }
        Object.assign(mark,{points,span,last:time,alpha:Math.max(pressure,mark.alpha||0)});
      }
      if(!mark)return;
      const elapsed=Math.max(0,time-mark.last);
      if(elapsed>=1.65){marks[side]=null;return;}
      const {points,span,first}=mark;
      const steam=.29*mark.alpha*(1-elapsed/1.65)**2;
      const [[x,y],[mx,my]]=points;
      for(let i=0;i<6;i++){
        const [px,py]=points[i],[ax,ay]=first[i];
        const theta=Math.atan2(i?px-x:mx-x,i?y-py:y-my)*(i===5?.81:.56);
        const force=Math.max(0,(pressure-.045*i)/(1-.045*i));
        const size=span*[.44,.128,.123,.119,.114,.146][i];
        const stretch=i===0?1.19:1.37;
        const distance=Math.hypot(px-ax,py-ay);
        // Thin film swept by each moving fingertip.
        if(distance>2)put(wet,(px+ax)*.5,(py+ay)*.5,size*.82,size*stretch+distance*.64,Math.atan2(ax-px,py-ay),steam*.68);
        put(wet,ax,ay,size,size*stretch,theta,steam*(distance>2?.54:1));
        if(force>.001){
          const r=size*(.72+.29*force);
          if(i===0){
            put(wet,x,y,r*1.32,r*1.26,theta,.21*force);
            put(edge,x+(side?-1:1)*r*.23,y+r*.16,r*.7,r*.94,theta,.18*force);
          }else put(edge,px,py,r,r*stretch,theta,force*(.78+.17*Math.sin(Math.PI*hand.pulse)));
        }
      }
    }
    imprint(0,pose.padsR,pose.handR);imprint(1,pose.padsL,pose.handL);
  };
}
// Both hands share the same skeleton-rendered atlas and decode. The gloves
// only occupy their own screen rectangles. No second browser render loop.
function createLightContact(shell,sheetURL) {
  const sheet=new Image(), close=new Image();
  const portrait=document.createElement("div");
  portrait.style.cssText="position:absolute;inset:0;background:center/cover no-repeat;pointer-events:none;opacity:0";
  const overlay=shell.querySelector(".glass-contact");
  shell.insertBefore(portrait,overlay);
  const glove=flip=>{
    const canvas=document.createElement("canvas");
    canvas.setAttribute('aria-hidden','true');
    canvas.width=390; canvas.height=600;
    canvas.style.cssText="display:none;position:absolute;inset:auto;pointer-events:none;filter:drop-shadow(5px 7px 9px rgba(5,2,18,.4));";
    const ctx=canvas.getContext("2d");
    if(flip && ctx)ctx.setTransform(-1,0,0,1,390,0);
    shell.insertBefore(canvas,overlay);
    // The atlas ends at the lower edge of the original shot. A raised or
    // dragged hand exposes that crop. Continue the glove cuff down toward
    // the elbow using its own final scanline, without a second full texture.
    const sleeve = document.createElement("canvas");
    sleeve.width = 390;
    sleeve.height = 1;
    sleeve.setAttribute("aria-hidden","true");
    sleeve.style.cssText = "display:none;position:absolute;inset:auto;pointer-events:none;transform-origin:top left;";
    shell.insertBefore(sleeve,canvas);
    return {canvas,ctx,flip,sleeve,cuff:sleeve.getContext("2d"),frame:-1};
  };
  const R=glove(false),L=glove(true);
  sheet.src=sheetURL;
  let poster="";
  return (idle,url,w,h)=>{
    if(url!==poster){poster=url;close.src=url;portrait.style.backgroundImage="url("+url+")";}
    const a=idle.handR,b=idle.handL;
    const valid=sheet.naturalWidth>0 && close.naturalWidth>0;
    const amount=valid ? Math.min(1,Math.max(a.reach,b.reach)*3.15) : 0;
    portrait.style.opacity=String(amount*amount*(3-2*amount));
    // Open the framing for the pair, including the small drag after contact.
    const pair=Math.min(1,Math.min(a.reach,b.reach)*1.52);
    const pairFade=pair*pair*(3-2*pair);
    const scale=Math.min(h/844,w/(318+210*pairFade));
    const place=(part,pose)=>{
      const {canvas,ctx,flip,sleeve,cuff}=part;
      if(!amount || pose.reach<=0 || !ctx) {
        sleeve.style.display=canvas.style.display="none";return null;
      }
      const frame=Math.max(0,Math.min(31,Math.round(31*pose.reach)));
      if(frame!==part.frame) {
        ctx.clearRect(0,0,390,600);
        ctx.drawImage(sheet,(frame%8)*390,Math.floor(frame/8)*600,390,600,0,0,390,600);
        if (cuff) {
          cuff.clearRect(0,0,390,1);
          cuff.drawImage(canvas,0,599,390,1,0,0,390,1);
        }
        part.frame=frame;
      }
      const far=w>h ? .11*h : 0;
      const margin=Math.max(2,w/2-(195+69*pairFade)*scale-far)+pose.slide*4*scale;
      let left=flip?w-margin-390*scale:margin;
      let top=h-844*scale+(pose.slide*17+(flip?8:0))*scale;
      if (pose.target) {
        left += (pose.target.x*w-left-(flip?285:105)*scale)*pose.reach;
        top += (pose.target.y*h-top-557*scale)*pose.reach;
      }
      Object.assign(canvas.style,{display:"block",left:left+"px",top:(top+244*scale)+"px",width:(390*scale)+"px",height:(600*scale)+"px"});
      const bottom = top+844*scale;
      // A shadow on the edge of the cropped atlas would cut across the sleeve.
      canvas.style.filter = pose.target ? "none" : "drop-shadow(5px 7px 9px rgba(5,2,18,.4))";
      if (cuff && bottom < h-.25) {
        const depth = h-bottom+2;
        const elbow = flip ? w-42*scale : 42*scale;
        const join = left+(flip ? 308 : 82)*scale;
        const slope = Math.max(-.27, Math.min(.27, (elbow-join)/depth));
        Object.assign(sleeve.style, {
          display:"block", left:left+"px", top:(bottom-1)+"px",
          width:390*scale+"px", height:depth+"px",
          transform:"matrix(1,0,"+slope+",1,0,0)"
        });
      } else sleeve.style.display="none";
      if(!pose.press)return null;
      return [[105,557],[105,358],[155,379],[56,385],[21,438],[232,499]].map(([x,y])=>({x:(left+(flip?390-x:x)*scale)/w,y:(top+y*scale)/h}));
    };
    return [place(R,a),place(L,b)];
  };
}

// Each finger owns one slot throughout its gesture. The same normalized
// targets drive the skinned rig, the poster atlas and the condensation.
class GlassHolds {
  constructor() {
    this.points = new Map();
    this.handR = {reach:0, press:0, slide:0, pulse:0};
    this.handL = {...this.handR};
    this.sides = [this.handR, this.handL];
  }
  down(event, bounds, time) {
    if (this.points.size >= 2 || event.button !== 0 || !bounds.width || !bounds.height) return;
    const x = event.clientX, y = event.clientY;
    this.points.set(event.pointerId, {x, y, bounds, start:time, x0:x, y0:y});
  }
  move({pointerId, clientX:x, clientY:y}) {
    const point = this.points.get(pointerId);
    if (!point) return;
    if (!point.hand && Math.hypot(x-point.x0, y-point.y0) > 12) {
      this.points.delete(pointerId);
      return;
    }
    point.x = x;
    point.y = y;
  }
  up(id, time) {
    const hand = this.points.get(id)?.hand;
    this.points.delete(id);
    if (!hand) return false;
    hand.release = {time, reach:hand.reach, press:hand.press};
    return true;
  }
  cancel(time) {
    for (const id of this.points.keys()) this.up(id, time);
  }
  reset() {
    this.points.clear();
    this.active = this.returning = false;
    for (const hand of this.sides) {
      hand.target = hand.release = null;
      hand.reach = hand.press = hand.pulse = 0;
    }
  }
  update(now) {
    const ease = t => {
      t = Math.max(0, Math.min(1, t));
      return t*t*(3-2*t);
    };
    for (const point of this.points.values()) {
      const elapsed = now - point.start - 5000;
      if (elapsed < 0) continue;
      const b = point.bounds;
      const x = Math.min(1, Math.max(0, (point.x-b.left)/b.width));
      const y = Math.min(1, Math.max(0, (point.y-b.top)/b.height));
      if (!point.hand) {
        const side = x < .5 ? 0 : 1;
        const hand = this.sides[side].target ? this.sides[1-side] : this.sides[side];
        if (hand.target) continue;
        point.hand = hand;
        hand.target = {x, y};
        hand.last = now;
      }
      const hand = point.hand, alpha = 1-Math.exp(-Math.max(0, now-hand.last)/52);
      hand.last = now;
      hand.target.x += (x-hand.target.x)*alpha;
      hand.target.y += (y-hand.target.y)*alpha;
      hand.reach = ease(elapsed/880);
      hand.press = ease((elapsed-665)/280);
      hand.pulse = ease((elapsed-785)/660);
    }
    this.active = this.returning = false;
    for (const hand of this.sides) {
      if (hand.release) {
        const age = now-hand.release.time;
        hand.press = hand.release.press*(1-ease(age/155));
        hand.reach = hand.release.reach*(1-ease(age/560));
        if (age >= 560) hand.target = hand.release = null;
        else this.returning = true;
      }
      if (hand.target) this.active = true;
    }
    return this.active;
  }
}

// React to sustained pressure only. A paused tab, idle frame pacing or a
// one-off compilation stall must never be interpreted as sustained GPU load.
class GlassBudget {
  level = 0;
  pressure = 0;
  headroom = 0;
  blockedUntil = 0;
  sample(dt, now, paced) {
    if (!dt || dt > 500 || paced || now < this.blockedUntil) {
      this.headroom = this.pressure = 0;
      return false;
    }
    this.pressure = dt > 22 ? this.pressure+1 : Math.max(0, this.pressure-.5);
    this.headroom = dt < 19 ? this.headroom+dt : 0;
    if (this.level < 2 && this.pressure >= 12) this.level++;
    else if (this.level > 0 && this.headroom >= 3250) this.level--;
    else return false;
    this.headroom = this.pressure = 0;
    this.blockedUntil = now + 1750;
    return true;
  }
}

function oi(T = document.body, {
  onEnd: e = () => {},
  onReveal: a = () => {},
  onPassage: f = () => {},
  onReady: d = () => {},
  onTracking: m = () => {},
  leadIn: u = () => 0,
  sound: G = !1,
  autoplay: c = !0,
  daylight: l = () => 0,
  getTilt: o,
  embedded: i = !1
} = {}) {
  let r = document.createElement("bc-breach"),
    p = r.attachShadow({
      mode: "open"
    }),
    w = document.activeElement;
  r.lang = "ru", r.setAttribute("role", "dialog"), r.setAttribute("aria-modal", "true"), r.setAttribute("aria-label", "BLACKCROWN. Нора разбивает стекло"), p.innerHTML = `<style>${Ft}</style><div class="shell"><div class="still"></div><canvas aria-hidden="true"></canvas></div>
 <section><header><div class="mark">${Zt}BLACKCROWN</div>
 <button class="skip">Пропустить ${H('<path d="m4 5 7 7-7 7m9-14 7 7-7 7" stroke-width="2"/>')}</button></header>
 <footer><button class="pause"></button>
 <button class="hit">${Ae}<span>Ударить по стеклу</span></button>
 <div class="explore" hidden><button class="pin" aria-pressed="false">${Pe}<span>Оставить Нору</span></button>
 <i></i><button class="zoom" aria-pressed="false"></button></div>
 <button class="sound" aria-pressed="false" aria-label="Звук"><span>Звук выкл.</span>${qe}</button>
 <div class="progress"><b></b></div></footer></section>`, T.append(r);
  let y = t => p.querySelector(t),
    v = y("canvas"),
    S = y("b"),
    h = y(".still"),
    W = y(".pause"),
    V = y(".hit"),
    q = y(".sound"),
    tt = y(".skip"),
    at = y(".explore"),
    Z = y(".pin"),
    N = y(".zoom"),
    $ = new AbortController(),
    {
      signal: K
    } = $,
    x = (t, n, g) => t.addEventListener(n, g, {
      signal: K
    }),
    E = new ht(),
    k = {
      x: 0,
      y: 0,
      tiltX: 0,
      tiltY: 0,
      focus: !1,
      still: !1
    },
    X = matchMedia("(prefers-reduced-motion:reduce)"),
    s = new wt(),
    ft = l() >= .5,
    ot = ft ? pe : de,
    Gt = ft ? me : ue,
    z,
    L,
    nt = !1,
    U = !1,
    lt = 0,
    it = 0,
    Q = 0,
    C = 0,
    D = [],
    A,
    Jt,
    Lt,
    st = 0,
    _ = X.matches || !c,
    I = !1,
    vt = !1,
    R;
  v.className = "theatre";
  const idle = new GlassIdle(), holds = new GlassHolds(), budget = new GlassBudget();
  let hands = idle, previousProgress = -1;
  function releaseTouches(now) {
    holds.cancel(now);
    if (R) { R.down = false; R.moved = true; }
  }
  const rendererLoad = new AbortController();
  const startup = setTimeout(startPoster, 8000);
  K.addEventListener("abort", () => {
    clearTimeout(startup);
    rendererLoad.abort();
  }, {once:true});
  const glow = glassHighlights(y(".shell"));
  let lightContact, skipGesture = false;
  function posterContact() {
    if (X.matches || !c) return;
    if (!lightContact) lightContact = createLightContact(y(".shell"), "/assets/arisa-v5/glove-74ae903939c8.webp");
    [k.padsR,k.padsL] = lightContact(hands,Gt[A][3],Q,C);
    k.handR=hands.handR;k.handL=hands.handL;
    glow(k,s.cursor,s.time,Q,C,true);
  }
  function reportPose(){
    const a=hands.handR,b=hands.handL;
    const count=Number(a.press>.78)+Number(b.press>.78);
    const phase=hands.returning && (hands===idle || !count) ? "return" : count ? "contact" : a.reach>.001 || b.reach>.001 ? "reach" : "";
    const signature=phase+":"+count+":"+idle.cue+":"+(hands===holds);
    if (trackingPhase!==signature) {
      trackingPhase=signature;
      r.toggleAttribute("data-follow", hands===holds);
      if (phase) r.dataset.gesture=phase; else delete r.dataset.gesture;
      if (count) r.dataset.hands=String(count); else delete r.dataset.hands;
      if (idle.cue) r.dataset.cue=String(idle.cue); else delete r.dataset.cue;
    }
  }
  let trackingPhase = "", longFrames = 0;
  function activity(){
    if (s.phase==="tracking") idle.touch(performance.now());
  }
  for (const evt of ["pointerdown","pointerup","pointercancel","pointermove","wheel","keydown"]) {
    window.addEventListener(evt,activity,{capture:true,passive:true,signal:K});
  }
  function presence(time) {
    if ((!L && !z) || s.phase!=="tracking" || s.enter || X.matches || !c || (skipGesture && !idle.returning)) {
      idle.reset();
      holds.reset();
      hands = idle;
      return false;
    }
    hands = holds.update(time) ? holds : idle;
    return idle.update(time,!!R?.down || !!holds.points.size || hands===holds);
  }
  let _t = 937 + Math.floor(Math.random() * 7e4);
  function jt(t) {
    I = t, !_ && t && !E.set(!0) && (I = !1), (_ || !t) && E.set(!1), q.setAttribute("aria-pressed", String(I)), q.querySelector("span").textContent = I ? "Звук вкл." : "Звук выкл.";
  }
  function M(t) {
    _ = t, it = 0, activity();
    if (t) releaseTouches(performance.now());
    let n = t ? "Смотреть" : "Пауза";
    W.setAttribute("aria-label", n), W.innerHTML = (t ? De : Ce) + "<span>" + n + "</span>", r.toggleAttribute("data-paused", t), jt(I), t || et();
  }
  function ye(t) {
    let [n, g, b, F] = Gt[A];
    if (!z) return t < 2.48 ? n : t < 5.06 ? g : s.focus ? F : b;
    let [O, Wt, ct, yt] = ot[A];
    return t < 2.48 - .58 ? n : t < 2.48 ? O : t < 2.48 + .203 ? Wt : t < 5.06 - .705 ? g : t < 5.06 ? ct : t < 5.06 + .218 && !s.focus ? yt : s.focus ? F : b;
  }
  let warmKey="", frames=new Map();
  function warmPoster(url){
    let img=frames.get(url);
    if(img)return img;
    img=new Image();
    img.decoding="async";
    frames.set(url,img);
    img.src=url;
    return img;
  }
  function ut() {
    let t = ye(s.cursor);

    if(z && warmKey!==Gt[A][0]){
      warmKey=Gt[A][0];frames.clear();
      Gt[A].forEach(warmPoster);
    }
    if(Jt===t)return;
    Jt=t;
    const paint=()=>{
      if (!U && Jt===t) h.style.backgroundImage = "url(" + t + ")";
    };
    if(!z || !h.style.backgroundImage) paint();
    else {
      const next=warmPoster(t);
      if(next.complete && next.naturalWidth)paint();
      else if(next.decode) next.decode().then(paint,()=>{});
      else next.addEventListener("load",paint,{once:true});
    }
  }
  function pt(t = !1) {
    if (U) return;
    let n = r.clientWidth,
      g = r.clientHeight;
    if (!n || !g || !t && n === Q && g === C) return;
    // Cached client rectangles are valid until the viewport rotates/resizes.
    if (Q && (n !== Q || g !== C)) releaseTouches(performance.now());
    Q = n, C = g, A = n / g <= .66 ? 0 : n / g <= 1.1 ? 1 : 2;
    L || (ut(), z?.prepare(n, g, ot[A], xt[A])), L && (L.resize(Q, C, _t, ...D), Y(0));
  }
  function mt() {
    if (U || z) return;
    rendererLoad.abort();
    clearTimeout(startup);
    delete r.dataset.quality;
    U || (glow(null), L?.dispose(), L = null, v.hidden = !0, r.removeAttribute("data-active"), z ??= Xt(y(".shell"), _t), z.prepare(Q, C, ot[A], xt[A]), ut(), r.dataset.mode = "poster");
  }
  function staying() {
    return s.pinned || (!skipGesture && c && !X.matches);
  }
  function startPoster() {
    if (U || nt) return;
    mt();
    nt=true;
    Y(0);
    d(false);
    et();
  }
  function gt() {
    st = performance.now(), Z.setAttribute("aria-pressed", String(staying())), Z.querySelector("span").textContent = staying() ? "Автопереход" : "Оставить Нору", Z.title = staying() ? "Включить автоматический переход" : "Удерживать кадр с Норой", N.innerHTML = Be(s.focus) + "<span>" + (s.focus ? "Дальше" : "Ближе") + "</span>", N.setAttribute("aria-label", s.focus ? "Общий план" : "Крупный план"), N.setAttribute("aria-pressed", String(s.focus)), r.toggleAttribute("data-held", staying()), r.toggleAttribute("data-close", s.focus);
  }
  function he(t) {
    r.dataset.phase = Lt = t;
    if (t==="tracking") activity();
    let n = t === "transfer",
      g = t === "tracking";
    V.hidden = s.cursor >= 5.06, at.hidden = !g, t === "cracked" && (V.querySelector("span").textContent = "Разбить стекло"), (t === "breaking" || g) && (tt.innerHTML = "К черепу " + Ye, g && (gt(), m())), n && !vt && (vt = !0, E.play("passage"), a()), r.toggleAttribute("data-leave", n);
  }
  function Y(t) {
    if (!U) {
      if (s.phase === "end") {
        rt();
        return;
      }
      if (s.phase !== Lt && he(s.phase), s.phase === "transfer" && f(s.cursor - 9.34), k.daylight = l(), k.focus = s.focus, k.still = _ && (X.matches || !c), L) try {
        k.handR=hands.handR; k.handL=hands.handL;
        reportPose();
        L.frame(s.cursor, t, k, s.time);
        glow(k,s.cursor,s.time,Q,C);
      } catch (n) {
        console.warn("BREACH", n), mt();
      } else z && (ut(), z.show(s.cursor - 5.06), reportPose(), posterContact());
      if (previousProgress !== s.cursor) {
        previousProgress = s.cursor;
        S.style.transform = "scaleX(" + Math.min(1, s.cursor / 11.82) + ")";
      }
    }
  }
  function rt() {
    U || (U = !0, $.abort(), Nt.disconnect(), cancelAnimationFrame(lt), r.remove(), E.dispose(), vt || a(), e(I), w && w !== document.body && w.isConnected && w.focus({
      preventScroll: !0
    }), L?.dispose(), v.width = v.height = 1);
  }
  function et() {
    !lt && !U && nt && !_ && !document.hidden && (lt = requestAnimationFrame(ke));
  }
  function Tt(t) {
    if (!o || (!L && !z)) return;
    let n = !X.matches && c ? o() : null,
      g = n?.x || 0,
      b = n?.y || 0;
    Math.abs(g - k.tiltX) + Math.abs(b - k.tiltY) > .003 && (st = t), k.tiltX = g, k.tiltY = b;
  }
  function ke(t) {
    if (lt = 0, U || _ || document.hidden) return;
    if (L && it) {
      longFrames = t-it > 530 ? longFrames+1 : 0;
      if (longFrames >= 3) mt();
    }
    Tt(t);
    let n = it ? t - it : 0,
      g = staying() && s.phase === "tracking" && t - st > 1450 &&
        hands !== holds && !hands.handR.reach && !hands.handL.reach;
    if (g && it && n < 31.5) {
      et();
      return;
    }
    let b = Math.min(z ? 450 : 85, n);
    it = t;
    let F = s.cursor;
    const keepPose = presence(t);
    R?.down && s.attend(), s.advance(b / 1e3, u(F, b / 1e3, 2.48, 5.06));
    // Hold the story during a continuous idle interval. Skin, gaze, tilt,
    // breathing and time remain live, with no second timer or render loop.
    if (keepPose && s.cursor>8.78) s.cursor=Math.max(8.78,F);
    for (let O of [2.48, 5.06]) {
      let Wt = L?.point?.x ?? (O === 2.48 ? .325 : .66),
        ct = (O === 2.48 ? -1 : 1) * Math.max(.151, Math.abs(Wt - .5) * 1.47);
      F < O - .526 && s.cursor >= O - .526 && E.play("windup", ct);
      let yt = O - (O === 2.48 ? .155 : .18);
      F < yt && s.cursor >= yt && E.play(O === 2.48 ? "swing" : "cross", ct), F < O && s.cursor >= O && E.play(O === 2.48 ? "knock" : "strike", ct);
    }
    if (L && s.cursor < 9.34 && budget.sample(n,t,g)) {
      L.quality(budget.level);
      L.resize(Q,C,_t,...D);
      r.dataset.quality = String(budget.level);
    }
    Y(b);
    et();
  }
  function Ut() {
    if (s.phase === "transfer" || (X.matches || !c) && _) return rt();
    releaseTouches(performance.now());
    idle.reset(), s.go(), _ && M(!1), Y(0);
  }
  function St(t) {
    if (!U) {
      if (s.exploring) {
        if (t) {
          if (s.enter) return;
          skipGesture=false, s.lock(!0), gt(), _ && !X.matches && M(!1);
        } else Ut();
        return;
      }
      if (s.cursor >= 9.34) {
        _ && M(!1);
        return;
      }
      if ((X.matches || !c) && _) {
        s.step(), Y(0);
        return;
      }
      if (t?.clientX != null) {
        let n = [t.clientX / Q, t.clientY / C];
        s.cursor < 2.48 - .16 ? (D = n, L?.aimAt(...D)) : s.cursor >= 2.48 && s.cursor < 5.06 - .187 && (D = [D[0], D[1], ...n], L?.aimAt(...D));
      }
      s.cue(), _ && M(!1), E.play("touch");
    }
  }
  function Ot(t) {
    _ || s.cursor >= 9.34 || (st = performance.now(), k.x = Math.max(-1, Math.min(1, t.clientX / Q * 2 - 1)), k.y = Math.max(-1, Math.min(1, t.clientY / C * 2 - 1)), s.attend());
  }
  const Et = t => t.composedPath().some(n =>
    n instanceof Element && n.matches("button,a,input,textarea,select,nav,[role=button],[contenteditable]")
  );
  r.addEventListener("touchmove", event => {
    if (hands === holds && event.cancelable && !Et(event)) event.preventDefault();
  }, {passive:false, signal:K});
  x(r, "pointermove", t => {
    holds.move(t);
    if (t.isPrimary) {
      if (R && Math.hypot(t.clientX-R.x, t.clientY-R.y) > 8) R.moved = true;
      Ot(t);
    }
  }), x(r, "pointerdown", t => {
    if (Et(t) || t.button !== 0) return;
    if (!_ && c && !X.matches && !skipGesture && !s.enter && s.phase === "tracking") {
      holds.down(t, r.getBoundingClientRect(), performance.now());
      if (holds.points.has(t.pointerId) && r.hasPointerCapture?.(t.pointerId) === false) {
        try { r.setPointerCapture(t.pointerId); } catch { /* Already cancelled by the browser. */ }
      }
    }
    if (t.isPrimary) {
      R = {x:t.clientX, y:t.clientY, moved:false, down:true};
      Ot(t);
    } else if (R) R.moved = true;
  }), x(window, "pointerup", t => {
    const held = holds.up(t.pointerId, performance.now());
    if (t.isPrimary && R) {
      R.down = false;
      if (held) R.moved = true;
    }
  }), x(window, "pointercancel", t => {
    holds.up(t.pointerId, performance.now());
    if (t.isPrimary) { R = null; k.x = k.y = 0; }
  }), x(r, "lostpointercapture", t => {
    if (holds.points.has(t.pointerId)) {
      holds.up(t.pointerId, performance.now());
      if (t.isPrimary && R) { R.down = false; R.moved = true; }
    }
  }), x(window, "blur", () => {
    releaseTouches(performance.now());
  }), x(r, "pointerleave", t => {
    if (t.pointerType === "mouse") {
      k.x = k.y = 0;
      holds.up(t.pointerId, performance.now());
    }
  }), x(r, "click", t => {
    if (!Et(t)) {
      if (!R?.moved && !holds.points.size) St(t);
      R = null;
    }
  }), x(W, "click", () => M(!_)), x(V, "click", () => St()), x(q, "click", () => {
    jt(!I), I && E.play("tap");
  }), x(tt, "click", () => s.exploring ? Ut() : rt()), x(Z, "click", () => {
    s.enter || (skipGesture=staying(), s.lock(!skipGesture), gt(), _ && !X.matches && M(!1), E.play("tap"));
  }), x(N, "click", () => {
    s.enter || (skipGesture=false, s.zoom(), gt(), _ && !X.matches && M(!1), _ && Y(0), E.play("touch"));
  }), x(document, "keydown", t => {
    if (!(t.altKey || t.metaKey || t.ctrlKey)) {
      if (t.key === "Tab") {
        let n = Array.from(p.querySelectorAll("button")).filter(b => b.offsetWidth),
          g = n.indexOf(p.activeElement) + (t.shiftKey ? -1 : 1);
        p.activeElement || (g = t.shiftKey ? n.length - 1 : 0), n[(g + n.length) % n.length].focus({
          preventScroll: !0
        }), s.attend();
      } else if (t.key === "Escape") rt();else if (t.key === "p" || t.code === "KeyP") M(!_);else if (t.key.startsWith("Arrow") && s.exploring) st = performance.now(), t.key === "ArrowLeft" && (k.x = Math.max(-1, k.x - .3)), t.key === "ArrowRight" && (k.x = Math.min(1, k.x + .3)), t.key === "ArrowDown" && (k.y = Math.min(1, k.y + .3)), t.key === "ArrowUp" && (k.y = Math.max(-1, k.y - .3)), s.attend();else if ((t.code === "Space" || t.key === "Enter") && !p.activeElement) St();else return;
      t.preventDefault();
    }
  });
  function Vt() {
    let t = l() >= .5;
    r.toggleAttribute("data-day", t), t !== ft && (ft = t, Gt = t ? me : ue, ot = t ? pe : de, L || (ut(), z?.prepare(Q, C, ot[A], xt[A]))), !(!nt || U) && (st = performance.now(), s.attend(), _ && !document.hidden && Y(0));
  }
  Vt(), x(window, "blackcrown:daylight", Vt), x(window, "wheel", t => {
    i && Math.abs(t.deltaY) > 14 && !t.ctrlKey && !s.pinned && rt();
  }), x(document, "visibilitychange", () => {
    cancelAnimationFrame(lt);
    lt = it = longFrames = 0;
    releaseTouches(performance.now());
    activity();
    et();
  }), x(window, "pagehide", () => {
    U || M(!0);
  }), x(X, "change", () => {
    X.matches && M(!0);
  }), x(v, "webglcontextlost", t => {
    t.preventDefault();
    if (nt) mt(); else startPoster();
  });
  let Nt = new ResizeObserver(() => pt());
  return Nt.observe(r), pt(), M(_), jt(G), (async () => {
    try {
      if (!window.WebGL2RenderingContext || !v.getContext("webgl2", {
        alpha: !0,
        antialias: !0,
        failIfMajorPerformanceCaveat: !0,
        powerPreference: "high-performance"
      })) mt();else {
        let {
          build: t
        } = await import("/assets/arisa-v5/scene-glass-7902fac1103d.js");
        if (U || z) return;
        let n = await t(v, {
          embedded: i,
          signal: rendererLoad.signal
        });
        if (U || z) {
          n.dispose(), z && !U && (nt = !0, Y(0), et());
          return;
        }
        let g = Q,
          b = C,
          F = D;
        try {
          n.resize(Q, C, _t, ...D), await n.preheat();
        } catch (O) {
          throw n.dispose(), O;
        }
        if (U || z) {
          n.dispose(), z && !U && (nt = !0, Y(0), et());
          return;
        }
        clearTimeout(startup);
        L = n, (g !== Q || b !== C || F !== D) && pt(!0), L && (r.dataset.mode = "3d", r.setAttribute("data-active", ""));
      }
    } catch (t) {
      if (!U && !z) { console.warn("BREACH", t); mt(); }
    }
    U || nt || (nt = !0, _ || Tt(performance.now()), Y(0), d(!_ && !!L), et());
  })(), {
    finish: rt,
    usePoster: startPoster,
    host: r
  };
}
export { oi as mount };
