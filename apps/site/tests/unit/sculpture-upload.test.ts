import { afterEach, expect, it, vi } from "vitest";
import { Group, Mesh, MeshStandardMaterial, Texture, type WebGLRenderer } from "three";
import { frameLoop } from "../../src/experience/core/FrameLoop";
import { uploadSculpture } from "../../src/components/spatial/prepareSculpture";

afterEach(() => vi.restoreAllMocks());

function setup() {
  const queued = new Map<number, (now: number) => void>();
  let ticket = 0;
  vi.spyOn(frameLoop, "request").mockImplementation(cb => {
    queued.set(++ticket, cb);
    return ticket;
  });
  vi.spyOn(frameLoop, "cancel").mockImplementation(id => { queued.delete(id); });
  const renderFrame = async () => {
    const frame = [...queued.values()];
    queued.clear();
    for (const fn of frame) fn(10);
    await Promise.resolve();
  };
  const diffuse = new Texture(), packed = new Texture();
  const root = new Group();
  const material = new MeshStandardMaterial({ map: diffuse, roughnessMap: packed, metalnessMap: packed });
  root.add(new Mesh(undefined, material), new Mesh(undefined, material));
  const initTexture = vi.fn();
  const renderer = { initTexture, getContext: () => ({ isContextLost: () => false }) } as unknown as WebGLRenderer;
  const controller = new AbortController();
  const done = uploadSculpture(renderer, root, controller.signal);
  return { controller, queued, renderFrame, done, diffuse, packed, initTexture };
}

it("uploads unique maps on separate frames even across shared meshes", async () => {
  const s = setup();
  expect(s.initTexture).not.toHaveBeenCalled();
  await s.renderFrame();
  expect(s.initTexture.mock.calls).toEqual([[s.diffuse]]);
  await s.renderFrame();
  await s.done;
  expect(s.initTexture.mock.calls).toEqual([[s.diffuse], [s.packed]]);
  expect(s.queued.size).toBe(0);
});

it("releases pending uploads on navigation", async () => {
  const s = setup();
  await s.renderFrame();
  s.controller.abort();
  await s.done;
  expect(s.queued.size).toBe(0);
  expect(s.initTexture).toHaveBeenCalledOnce();
});
