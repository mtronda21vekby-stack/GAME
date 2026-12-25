import { describe, expect, it } from "vitest";
import {
  BoxGeometry,
  BufferGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  type WebGLRenderer
} from "three";
import { CrownParticles } from "../../src/components/spatial/CrownParticles";
import { finishHeroMaterials } from "../../src/components/spatial/SpatialHeroMaterial";

function crownSetup(shared = false) {
  const root = new Group();
  const field = new CrownParticles();
  const camera = new PerspectiveCamera(55, 1, 0.01, 100);
  camera.position.z = 5;
  camera.updateMatrixWorld();
  const metal = new MeshStandardMaterial();
  const crown = new Mesh(new BoxGeometry(), metal);
  crown.name = "CROWN";
  root.add(crown);
  if (shared) root.add(new Mesh(new BoxGeometry(), [metal]));
  finishHeroMaterials(root, false, field);
  field.attach(root, false);
  const dots = crown.children[0] as Points<BufferGeometry, ShaderMaterial>;
  const afterDraw = () =>
    dots.onAfterRender({} as WebGLRenderer, new Scene(), camera, dots.geometry, dots.material, root);
  return { field, camera, crown, metal, dots, afterDraw };
}

describe("point-only crown draw", () => {
  it("keeps the initial upload and every speck, hit and partial cut", () => {
    const { field, camera, crown, metal, dots, afterDraw } = crownSetup();
    const draw = (scroll = 0, reduced = false) => field.update(16, scroll, 2, reduced, 0);
    draw();
    expect(metal.visible).toBe(true);
    afterDraw();
    draw();
    expect(metal.visible).toBe(false);
    expect(crown.visible).toBe(true);
    expect(dots.visible).toBe(true);
    expect(dots.geometry.attributes.position.count).toBe(24200);
    // The centre is below the crest hit box and must still hit actual metal.
    expect(field.hit(new Vector2(), camera)).toBe(true);
    draw(0.05);
    expect(metal.visible && dots.visible).toBe(true);
    draw(0, true);
    expect(metal.visible).toBe(true);
    expect(dots.visible).toBe(false);
    draw();
    expect(metal.visible).toBe(false);
    field.setMetal(true);
    draw();
    expect(metal.visible && dots.visible).toBe(true);
    field.setMetal(false, true);
    draw();
    expect(metal.visible).toBe(false);
    field.dispose();
    expect(metal.visible).toBe(true);
  });

  it("never hides a shared material or a replacement that has not rendered yet", () => {
    const { field, metal, afterDraw } = crownSetup(true);
    afterDraw();
    field.update(16, 0, 1, false, 0);
    expect(metal.visible).toBe(true);
    const next = new Mesh(new BoxGeometry(), new MeshStandardMaterial());
    next.name = "CROWN";
    field.attach(next, true);
    field.update(16, 0, 1, false, 0);
    expect(next.material.visible).toBe(true);
    field.dispose();
  });
});
