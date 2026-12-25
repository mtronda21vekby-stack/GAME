import { mix } from "./audio.js";
const $ = (selector) => document.querySelector(selector);
const tracks = [...document.querySelectorAll("nav button")];
const durations = [24, 30, 36];
const paper = ["#d3ff43", "#ff7045", "#a398ff"];
const record = $(".disk canvas");
const c = record.getContext("2d");
const wave = $("#wave");
const w = wave.getContext("2d");
const slider = $(".seek input");
const volume = $(".volume input");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const tau = 2 * Math.PI;
let ctx,
  source,
  gain,
  buffer,
  frame,
  started = 0,
  position = 0,
  track = 0,
  drift = 0;
let cursor = 0,
  rotation = 0,
  last = 0,
  lastClock = -1;
const clock = (t) => "0:" + String(Math.floor(t)).padStart(2, "0");

function artwork(angle) {
  const scale = record.width / 1000;
  c.setTransform(scale, 0, 0, scale, 500 * scale, 500 * scale);
  c.clearRect(-500, -500, 1000, 1000);
  const lines = record.width < 610 ? 85 : 140;
  c.strokeStyle = "#0a0b09";
  c.lineWidth = 298 / lines;
  c.lineJoin = "round";
  const lobes = [3, 5, 2][track];
  c.rotate(angle * 0.23 - 0.4);
  for (let s = 0; s < lines; s++) {
    const k = s / (lines - 1);
    const lift = Math.sin(k * Math.PI);
    const tilt = k * 1.6 + angle * 0.15;
    const twist = k * 4.85 + angle;
    c.beginPath();
    for (let j = 0; j <= 200; j++) {
      const a = (j * tau) / 200;
      const r =
        111 +
        k * 301 +
        (31 + 58 * lift) * Math.sin(a * lobes + twist) +
        32 * Math.cos(a * 2 - k * 6 + angle * 0.6);
      const x = r * Math.cos(a);
      const y = r * Math.sin(a) * (0.82 + 0.11 * Math.sin(tilt));
      c.lineTo(x + 52 * lift * Math.sin(a * 2 + tilt), y + 70 * lift * Math.cos(a * 2 + tilt));
    }
    c.closePath();
    c.stroke();
  }
}
function waveform() {
  const height = wave.height;
  const count = Math.floor(wave.width / 8);
  const beat = position / durations[track];
  w.clearRect(0, 0, wave.width, height);
  for (let i = 0; i < count; i++) {
    const x = i / count;
    const h =
      (0.08 + 0.65 * Math.abs(Math.sin(22 * x + track) * Math.sin(i * 3.8 + 1)) + 0.21 * Math.cos(i * i) ** 2) *
      height;
    w.fillStyle = x < beat ? "#090a07" : "#0809075e";
    w.fillRect((i * wave.width) / count, (height - h) / 2, 4, h);
  }
  w.fillStyle = "#090a07";
  w.fillRect((wave.width - 3) * beat, 0, 3, height);
  $("#elapsed").textContent = clock(position);
  slider.value = position;
  slider.setAttribute("aria-valuetext", clock(position) + " из " + clock(durations[track]));
}
function resize() {
  record.height = record.width = Math.round(record.clientWidth * Math.min(2, devicePixelRatio));
  wave.width = wave.clientWidth * 2;
  wave.height = wave.clientHeight * 2;
  artwork(rotation);
  waveform();
}
function tick(now) {
  frame = 0;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (source) {
    position = Math.min(durations[track], Math.max(0, ctx.currentTime - started));
    if (now - lastClock >= 60) {
      waveform();
      lastClock = now;
    }
  }
  if (!reduce.matches) {
    if (source) drift += dt * 0.48;
    rotation += (cursor + drift - rotation) * (1 - Math.exp(-dt * 6));
    artwork(rotation);
  }
  if (source || (!reduce.matches && Math.abs(rotation - cursor - drift) > 0.001)) queue();
}
function queue() {
  if (!frame) frame = requestAnimationFrame(tick);
}
function controls() {
  $("#play").setAttribute("aria-label", source ? "Пауза" : "Слушать");
  $("#play-symbol").setAttribute("d", source ? "M4 3H10V21H4ZM14 3H20V21H14Z" : "M5 2v20l16-10Z");
}
function stop() {
  if (!source) return;
  position = Math.max(0, ctx.currentTime - started);
  const previous = source;
  previous.onended = null;
  source = null;
  previous.stop();
  previous.disconnect();
  controls();
}
function play() {
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      gain = ctx.createGain();
      gain.connect(ctx.destination);
      gain.gain.value = Number(volume.value);
    }
    if (ctx.state !== "running")
      ctx.resume().catch(() => {
        stop();
        $("#error").textContent = "Коснитесь кнопки воспроизведения ещё раз.";
      });
    buffer ??= mix(ctx, track, durations[track]);
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(gain);
    source.onended = () => {
      source.disconnect();
      source = null;
      position = 0;
      waveform();
      controls();
    };
    if (position >= durations[track]) position = 0;
    started = ctx.currentTime - position;
    source.start(0, position);
    $("#error").textContent = "";
    controls();
    queue();
  } catch {
    source = null;
    controls();
    $("#error").textContent = "Браузер не смог воспроизвести звук.";
  }
}
function select(n) {
  const playing = !!source;
  stop();
  track = (n + tracks.length) % tracks.length;
  position = 0;
  buffer = null;
  tracks.forEach((button, i) => button.setAttribute("aria-pressed", String(i === track)));
  document.documentElement.style.setProperty("--paper", paper[track]);
  $("meta[name=theme-color]").content = paper[track];
  $(".now").textContent = "0" + (track + 1) + " / " + tracks[track].querySelector("strong").textContent;
  slider.max = durations[track];
  $("#total").textContent = clock(durations[track]);
  drift += 1.6;
  artwork(rotation);
  waveform();
  queue();
  if (playing) play();
}
tracks.forEach((button, i) => {
  button.onclick = () => {
    if (track === i) {
      source ? stop() : play();
    } else {
      select(i);
      if (!source) play();
    }
  };
});
$("#prev").onclick = () => select(track - 1);
$("#next").onclick = () => select(track + 1);
$("#play").onclick = () => (source ? stop() : play());
slider.oninput = () => {
  const playing = !!source;
  stop();
  position = Number(slider.value);
  waveform();
  if (playing) play();
};
volume.oninput = () => {
  if (gain) gain.gain.setTargetAtTime(Number(volume.value), ctx.currentTime, 0.012);
};
window.addEventListener(
  "pointermove",
  (e) => {
    if (reduce.matches) return;
    cursor = (e.clientX / innerWidth - 0.5) * 1.2 + (e.clientY / innerHeight - 0.5) * 0.45;
    queue();
  },
  { passive: true }
);
window.addEventListener("pagehide", () => {
  stop();
  cancelAnimationFrame(frame);
  frame = 0;
  ctx?.close();
  ctx = buffer = gain = undefined;
});
new ResizeObserver(resize).observe(record);
window.addEventListener("resize", resize);
resize();
