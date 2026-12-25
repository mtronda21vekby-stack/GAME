import { describe, expect, it, vi } from "vitest";
import {
  BoxGeometry,
  BufferGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Points,
  ShaderMaterial,
  ShaderLib,
  WebGLRenderer
} from "three";
import { CrownParticles, sampleCrown } from "../../src/components/spatial/CrownParticles";
import { finishHeroMaterials } from "../../src/components/spatial/SpatialHeroMaterial";

function sculpture() {
  const model = new Group();
  for (const name of ["SKULL", "CROWN", "SPINE"]) {
    const mesh = new Mesh(new BoxGeometry(), new MeshStandardMaterial());
    mesh.name = name;
    mesh.material.name = "BLACKCROWN_" + name + "_PBR";
    model.add(mesh);
  }
  return model;
}

describe("Atrium crown", () => {
  it("places stable surface samples on indexed and non-indexed triangles", () => {
    const cube = new BoxGeometry();
    const first = sampleCrown(cube, 120)!;
    const second = sampleCrown(cube.toNonIndexed(), 120)!;
    expect(first.attributes.position.array).toEqual(second.attributes.position.array);
    const p = first.attributes.position;
    for (let i = 0; i < p.count; i++)
      expect(
        Math.max(Math.abs(p.getX(i)), Math.abs(p.getY(i)), Math.abs(p.getZ(i)))
      ).toBeCloseTo(0.5);
    expect(sampleCrown(new BufferGeometry(), 3)).toBeUndefined();
  });

  it("shares one cut between the actual metal and its particles without touching the face or spine", () => {
    const model = sculpture(),
      field = new CrownParticles();
    finishHeroMaterials(model, false, field);
    field.attach(model, false);
    const dots = model.getObjectByName("Crown surface samples") as Points<
      BufferGeometry,
      ShaderMaterial
    >;
    expect(dots.geometry.attributes.position.count).toBe(24200);
    for (const child of model.children) {
      const mesh = child as Mesh<BufferGeometry, MeshStandardMaterial>;
      const shader = { ...ShaderLib.standard, uniforms: {} } as Parameters<
        MeshStandardMaterial["onBeforeCompile"]
      >[0];
      mesh.material.onBeforeCompile(shader, {} as WebGLRenderer);
      expect(shader.fragmentShader.includes("if(head>uCut)discard")).toBe(
        mesh.name === "CROWN"
      );
      if (mesh.name === "CROWN")
        expect(shader.uniforms.uCut).toBe(dots.material.uniforms.uCut);
      expect(mesh.material.transparent).toBe(false);
    }
    field.dispose();
  });

  it("starts in points, reverses mid-scan, follows scroll and respects reduced motion", () => {
    const field = new CrownParticles(),
      model = sculpture();
    field.attach(model, true);
    const sample = (ms = 0, scroll = 0, reduced = false) =>
      field.update(ms, scroll, 1, reduced, 0);
    expect(sample()).toBe(0);
    field.setMetal(true);
    for (let i = 0; i < 6; i++) sample(80);
    expect(sample(40)).toBeCloseTo(0.5);
    field.setMetal(false);
    expect(sample(0)).toBeCloseTo(0.5);
    expect(sample(40)).toBeLessThan(0.5);
    for (let i = 0; i < 7; i++) sample(80);
    expect(field.moving).toBe(false);
    expect(sample()).toBe(0);
    expect(sample(0, 0.096)).toBeCloseTo(0.5);
    expect(sample(0, 0.2)).toBe(1);
    expect(sample()).toBe(0);
    expect(sample(0, 0, true)).toBe(1);
    field.setMetal(true);
    for (let i = 0; i < 14; i++) sample(80);
    expect(sample()).toBe(1);
    expect(model.getObjectByName("Crown surface samples")?.visible).toBe(false);
    field.dispose();
  });

  it("replaces the LOD without leaks, keeping the selected finish", () => {
    const model = sculpture(),
      field = new CrownParticles();
    field.attach(model, true);
    const old = model.getObjectByName("Crown surface samples") as Points<
      BufferGeometry,
      ShaderMaterial
    >;
    expect(old.geometry.attributes.position.count).toBe(8800);
    const geometry = vi.spyOn(old.geometry, "dispose"),
      material = vi.spyOn(old.material, "dispose");
    field.setMetal(true, true);
    field.attach(model, false);
    expect(field.update(0, 0, 1, false, 1)).toBe(1);
    expect(old.parent).toBeNull();
    expect(geometry).toHaveBeenCalledOnce();
    expect(material).toHaveBeenCalledOnce();
    field.dispose();
    expect(model.getObjectByName("Crown surface samples")).toBeUndefined();
    field.setMetal(false, true);
    expect(field.update(0, 0, 1, false, 0)).toBe(1);
  });
});
