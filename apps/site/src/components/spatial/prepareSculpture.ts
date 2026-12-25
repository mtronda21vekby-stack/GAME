import type { Mesh, MeshStandardMaterial, Object3D, Texture, WebGLRenderer } from "three";
import { frameLoop } from "../../experience/core/FrameLoop";

/** Bound each piece of initial upload work to a separate display interval.
 * A cancelled navigation must release the callback and its captured model. */
export function nextUploadFrame(signal: AbortSignal): Promise<void> {
  if (signal.aborted) return Promise.resolve();
  return new Promise(resolve => {
    function finish() {
      signal.removeEventListener("abort", cancel);
      resolve();
    }
    function cancel() {
      frameLoop.cancel(id);
      finish();
    }
    const id = frameLoop.request(finish, "sculpture-upload");
    signal.addEventListener("abort", cancel, { once: true });
  });
}

export async function uploadSculpture(
  renderer: WebGLRenderer, root: Object3D, signal: AbortSignal
) {
  // GLTFLoader may expose the same packed ORM image under several sampler
  // names. Let Three own the actual storage, and submit each texture once.
  const maps = new Set<Texture>();
  root.traverse(node => {
    const mesh = node as Mesh;
    if (!mesh.isMesh) return;
    for (const m of (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as MeshStandardMaterial[]) {
      for (const map of [m.map, m.roughnessMap, m.metalnessMap, m.aoMap, m.normalMap]) {
        if (map) maps.add(map);
      }
    }
  });
  for (const map of maps) {
    await nextUploadFrame(signal);
    if (signal.aborted || renderer.getContext().isContextLost()) return;
    renderer.initTexture(map);
  }
}
