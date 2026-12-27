import { useEffect, type RefObject } from "react";

// Rounded glass cross-section. Tabulate Snell's law once; the centre of the
// pane is flat, so the native frosted backdrop handles all but the rim.
export function refraction(nearEdge: number) {
  const t = Math.max(0, Math.min(1, nearEdge));
  const incidence = (1 - t) ** 2 * 1.32;
  const inside = Math.asin(Math.sin(incidence) / 1.49);
  return Math.tan(incidence - inside);
}
const curve = Array.from({ length: 129 }, (_, i) => refraction(i / 128));

type Scene = {
  data: Uint8ClampedArray;
  width: number;
  height: number;
  left: number;
  top: number;
  scale: number;
};
function readRoom(root: HTMLElement, img: HTMLImageElement, position: number): Scene | undefined {
  const box = root.getBoundingClientRect();
  const pad = 4;
  const scratch = document.createElement("canvas");
  const ratio = Math.min(1, 720 / img.naturalWidth);
  scratch.width = Math.round(img.naturalWidth * ratio);
  scratch.height = Math.round(img.naturalHeight * ratio);
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  const { width, height } = scratch;
  const scale = Math.max((box.width + 2 * pad) / width, (box.height + 2 * pad) / height);
  ctx.drawImage(img, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);
  scratch.width = scratch.height = 1;
  return {
    data,
    width,
    height,
    scale,
    left: box.left - pad + (box.width + 2 * pad - width * scale) * position,
    top: box.top - pad + (box.height + 2 * pad - height * scale) * 0.5,
  };
}

function refract(canvas: HTMLCanvasElement, room: Scene) {
  const box = canvas.getBoundingClientRect();
  const { width: w, height: h } = box;
  if (w < 24 || h < 24) return;
  const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(960000 / (w * h)));
  const W = Math.round(w * scale),
    H = Math.round(h * scale);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const r = Math.min(parseFloat(getComputedStyle(canvas).borderTopLeftRadius) || 24, w / 2, h / 2);
  const narrow = Math.min(w, h) < 100;
  const bevel = narrow ? 7 : w < 480 ? 9 : 13;
  const depth = narrow ? 28 : 52;
  const q = Math.min(Math.ceil(Math.max(bevel, r) * scale), Math.floor(Math.min(W, H) / 2));
  const sx = w / W,
    sy = h / H;

  // Four small strips, no full-screen per-pixel pass, no animation loop.
  function strip(x0: number, y0: number, width: number, height: number) {
    if (!ctx || width < 1 || height < 1) return;
    const pixels = ctx.createImageData(width, height);
    let dst = 0;
    for (let j = 0; j < height; j++) {
      const y = (j + y0 + 0.5) * sy;
      const vy = y - Math.min(h - r, Math.max(r, y));
      for (let i = 0; i < width; i++, dst += 4) {
        const x = (i + x0 + 0.5) * sx;
        const vx = x - Math.min(w - r, Math.max(r, x));
        const length = Math.sqrt(vx * vx + vy * vy);
        const d = r - length;
        if (d < 0 || d >= bevel || length < 0.01) continue;
        const nx = vx / length,
          ny = vy / length;
        const t = d / bevel;
        const offset = depth * curve[Math.round(128 * t)];
        const px = Math.min(
          room.width - 1,
          Math.max(0, Math.floor((box.left + x - room.left - nx * offset) / room.scale))
        );
        const py = Math.min(
          room.height - 1,
          Math.max(0, Math.floor((box.top + y - room.top - ny * offset) / room.scale))
        );
        const src = (py * room.width + px) * 4;
        const facing = -(nx * 0.61 + ny * 0.79);
        const edge = Math.max(0, 1 - Math.abs(d - 0.95) / 1.1);
        const glint =
          (0.22 + 0.78 * Math.abs(facing)) * (edge * 149 + 35 * Math.max(0, 1 - Math.abs(d - 3.6) / 2.6));
        const gain = 0.82 + 0.28 * Math.abs(facing);
        pixels.data[dst] = room.data[src] * gain + glint * (1 - 0.09 * facing);
        pixels.data[dst + 1] = room.data[src + 1] * gain + glint;
        pixels.data[dst + 2] = room.data[src + 2] * gain + glint * (1 + 0.13 * facing);
        pixels.data[dst + 3] = Math.round(229 * (1 - t) ** 1.3);
      }
    }
    ctx.putImageData(pixels, x0, y0);
  }
  strip(0, 0, W, q);
  strip(0, H - q, W, q);
  strip(0, q, q, H - 2 * q);
  strip(W - q, q, q, H - 2 * q);
}

export function useOptics(root: RefObject<HTMLElement>, scene: string, contrast = false) {
  useEffect(() => {
    const host = root.current;
    if (
      !host ||
      contrast ||
      typeof ResizeObserver === "undefined" ||
      matchMedia("(prefers-reduced-transparency: reduce)").matches
    )
      return;
    const wall = host.querySelector(".bcroom-background");
    if (!wall) return;
    const panes = Array.from(host.querySelectorAll<HTMLCanvasElement>("canvas.bcroom-optics"));
    // Resolve the image selected by the stylesheet in both the site and the
    // isolated static preview. Never sample user covers or page content.
    const src = getComputedStyle(wall, "::before").backgroundImage.match(/^url\(["']?([^"')]+)["']?\)$/)?.[1];
    if (!src || new URL(src, location.href).origin !== location.origin) return;
    const img = new Image();
    let disposed = false,
      timeout = 0;
    function draw() {
      if (disposed || document.hidden || !host || !wall || !img.naturalWidth) return;
      const pos = parseFloat(getComputedStyle(wall, "::before").backgroundPositionX);
      try {
        const room = readRoom(host, img, Number.isFinite(pos) ? pos / 100 : 0.5);
        if (!room) return;
        for (const pane of panes) refract(pane, room);
      } catch {
        // A browser can deny readback. The CSS bevel is independent of canvas.
        for (const pane of panes) pane.width = 0;
      }
    }
    function schedule() {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(draw, 125);
    }
    const observe = new ResizeObserver(schedule);
    for (const pane of panes) observe.observe(pane);
    observe.observe(host);
    document.addEventListener("visibilitychange", schedule);
    img.onload = schedule;
    img.src = src;
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      observe.disconnect();
      img.onload = null;
      document.removeEventListener("visibilitychange", schedule);
      for (const pane of panes) pane.width = pane.height = 0;
    };
  }, [root, scene, contrast]);
}
