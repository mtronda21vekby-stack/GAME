// The three pieces use the same six voices, with different meters and scales.
// Render the selected short loop into memory only on a user gesture.
const pieces = [
  { pitch: 110, steps: [0, 7, 14, 19, 15, 12, 7, 2], roots: [0, -5, -2, -7] },
  { pitch: 130.8128, steps: [0, 12, 3, 10, 7, 15, 19, 12], roots: [0, 3, -5, -2] },
  { pitch: 98, steps: [12, 16, 19, 26, 24, 19, 7, 9], roots: [0, -3, -5, -7] }
];
const hz = (pitch, n) => pitch * Math.pow(2, n / 12);
const tau = Math.PI * 2;

export function mix(ctx, index, duration) {
  const rate = 24000;
  const buffer = ctx.createBuffer(2, duration * rate, rate);
  const left = buffer.getChannelData(0),
    right = buffer.getChannelData(1);
  const { pitch, steps, roots } = pieces[index];
  const spacing = duration / 96;
  let seed = 2718;
  for (let n = 0; n < 96; n++) {
    const root = roots[Math.floor(n / 24)];
    const bass = hz(pitch, root - 12);
    const note = hz(pitch, root + steps[n % 8] + 12);
    const pan = 0.48 + 0.26 * Math.sin(n * 2.4);
    const start = Math.round(n * spacing * rate);
    const isBeat = n % 4 === 0;
    for (let j = 0; j < rate * spacing * 3 && start + j < left.length; j++) {
      const t = j / rate;
      const beat = t / spacing;
      const a = tau * note * t;
      const bell =
        0.155 *
        Math.min(1, t * 72) *
        Math.exp(-beat * 2.7) *
        (Math.sin(a + 0.5 * Math.sin(2.001 * a) * Math.exp(-beat * 3)) + 0.15 * Math.sin(a * 3.02));
      let center = 0;
      if (n % 2 === 0) {
        const b = tau * bass * t;
        center += 0.16 * Math.min(1, t * 24) * Math.exp(-beat * 1.45) * (Math.sin(b) + 0.25 * Math.sin(2 * b));
      }
      if (isBeat && index !== 2) {
        center += 0.23 * Math.sin(tau * (47 * t + 2.2 * (1 - Math.exp(-41 * t)))) * Math.exp(-13 * t);
      } else if (t < 0.09 && n % 2 === 1) {
        seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
        center += (seed / 2147483648) * 0.023 * Math.exp(-t * 74);
      }
      left[start + j] += center + bell * pan;
      right[start + j] += center + bell * (1 - pan);
    }
  }
  const delay = Math.round(spacing * 1.5 * rate);
  for (let i = delay; i < left.length; i++) {
    const out = Math.min(1, (left.length - i) / (rate * 1.15));
    left[i] = out * (left[i] + right[i - delay] * 0.28);
    right[i] = out * (right[i] + left[i - delay] * 0.28);
  }
  return buffer;
}
