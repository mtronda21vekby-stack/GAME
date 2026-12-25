// A 15 × 15 die. Each lit cell has a reproducible flight path, including
// on a partial or reversed drag. No sprites, image downloads or idle loop.
function etch(lines: string[]) {
  const points: number[][] = [];
  lines.forEach((line, y) => {
    for (let x = 0; x < line.length; x++) {
      if (line[x] !== "#") continue;
      const i = points.length + 1;
      const angle = i * 2.399963;
      const radius = 1.3 + ((i * 37) % 19) * 0.23;
      points.push([x, y, Math.cos(angle) * radius, Math.sin(angle) * radius, ((i * 29) % 31) / 31]);
    }
  });
  return points;
}

const moon = etch([
  "...............",
  ".....###.......",
  "...####....#...",
  "..####....###..",
  "..####.....#...",
  ".#####.........",
  ".#####..#......",
  ".######........",
  ".#######.....#.",
  "..############.",
  "..###########..",
  "...#########...",
  "....#######....",
  "......###......",
  "..............."
]);

const sun = etch([
  ".......#.......",
  ".......#.......",
  "..#....#....#..",
  "...#.......#...",
  "......###......",
  ".....#####.....",
  "....#######....",
  "###.#######.###",
  "....#######....",
  ".....#####.....",
  "......###......",
  "...#.......#...",
  "..#....#....#..",
  ".......#.......",
  ".......#......."
]);

export function pixelFace(canvas: HTMLCanvasElement) {
  canvas.width = canvas.height = 120;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const icon = document.createElement("span");
    icon.className = "bcSymbol";
    canvas.replaceWith(icon);
    return (p: number) => {
      icon.textContent = p < 0.5 ? "☾" : "☀";
    };
  }
  function scatter(cells: number[][], phase: number, tint: string) {
    if (!ctx || phase >= 1) return;
    ctx.fillStyle = tint;
    for (let i = 0; i < cells.length; i++) {
      const [x, y, dx, dy, delay] = cells[i];
      const t = Math.min(1, Math.max(0, phase * 1.38 - delay * 0.38));
      const size = 7.5 - t * 3.45;
      ctx.globalAlpha = 1 - t ** 4;
      ctx.fillRect((x + 0.5 + dx * t) * 8 - size / 2, (y + 0.5 + dy * t) * 8 - size / 2, size, size);
    }
  }
  return (p: number) => {
    ctx.clearRect(0, 0, 120, 120);
    scatter(moon, p * 1.48, "#fbfbff");
    scatter(sun, (1 - p) * 1.48, "#38363b");
  };
}
