import { SPATIAL_BRAND_MODEL } from "./brandModel";

export const compactSculpture = "(max-width:760px), (max-width:1000px) and (max-height:520px)";
type Progress = (loaded: number, total: number, phase?: "download") => void;

// This transfer can run while Nora is in motion. The GLTF decoder, second
// WebGL context and shaders only get the main thread once the glass has fallen.
async function readSculpture(url: string, controller: AbortController, progress: Progress) {
  const response = await fetch(url, { signal: controller.signal });
  if (!response.ok) throw new Error("brand_" + response.status);
  const total = Number(response.headers.get("content-length")) || 0;
  let bytes: ArrayBuffer;
  // Decoded stream size is known only without content encoding. A bounded
  // destination preserves progress without keeping a second GLB in chunks.
  if (
    response.body &&
    !response.headers.has("content-encoding") &&
    Number.isSafeInteger(total) &&
    total > 0 &&
    total <= 8 * 1024 * 1024
  ) {
    const reader = response.body.getReader(),
      buffer = new Uint8Array(total);
    let loaded = 0,
      last = performance.now();
    progress(0, total, "download");
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer.set(value, loaded);
      loaded += value.byteLength;
      if (performance.now() - last > 120) {
        progress(loaded, total, "download");
        last = performance.now();
      }
    }
    if (loaded !== total) throw new Error("Truncated sculpture");
    bytes = buffer.buffer;
  } else bytes = await response.arrayBuffer();
  return bytes;
}

export function downloadSculpture(compact: boolean, progress: Progress) {
  const controller = new AbortController();
  const url = compact ? SPATIAL_BRAND_MODEL.mobileUrl : SPATIAL_BRAND_MODEL.url;
  progress(0, 1);
  const bytes = readSculpture(url, controller, progress);
  // A prefetched request can fail before the renderer awaits it. The original
  // promise still rejects for the renderer, which shows its normal fallback.
  void bytes.catch(() => {});
  return { compact, url, controller, bytes };
}

export type SculptureDownload = ReturnType<typeof downloadSculpture>;
