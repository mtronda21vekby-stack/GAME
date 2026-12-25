import { describe, expect, it } from "vitest";
import { Group, PerspectiveCamera, Raycaster, Vector2, Vector3 } from "three";
import { SkullOrbit } from "../../src/components/spatial/SkullOrbit";
import { applyWindowParallax } from "../../src/components/spatial/SpatialAxis";
import { homeOrbit } from "../../src/motion/orbitPose";

function stage(aspect = 390/844) {
  const camera = new PerspectiveCamera(35,aspect,.1,240);
  const mount = new Vector3(3.2, 14, 70), axis = 18.33;
  const pivot = new Vector3(0, .338*axis, 0);
  const sculpture = new Group();
  const orbit = new SkullOrbit();
  function reset() {
    sculpture.position.copy(mount);
    sculpture.rotation.set(0,0,0);
    camera.position.copy(pivot).add(mount);
    camera.position.z += 22;
    camera.lookAt(pivot.clone().add(mount));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
  function update(down = 0) {
    orbit.apply(camera,sculpture,mount,axis,down,16);
    sculpture.updateMatrixWorld();
    camera.updateMatrixWorld();
  }
  reset();
  return { camera, pivot, sculpture, orbit, reset, update };
}

describe("skull inspection", () => {
  it.each([320/568, 390/844, 768/1024, 844/390])("reveals the real back geometry, keeps the centre and hit ray at aspect %f", aspect => {
    const { camera, pivot, sculpture, orbit, reset, update } = stage(aspect);
    for (const x of [-1,-.5,0,.5,1]) {
      reset();
      applyWindowParallax(camera,{x:.34,y:-.4});
      camera.updateMatrixWorld();
      const anchor = sculpture.localToWorld(pivot.clone()).project(camera);
      orbit.set({x, y:.1, z:.9},true);
      update();
      expect(camera.position.z).toBeGreaterThan(82);
      const origin = sculpture.localToWorld(pivot.clone()).project(camera);
      expect(Math.hypot(origin.x-anchor.x,origin.y-anchor.y)).toBeLessThan(1e-8);
      const face = sculpture.localToWorld(pivot.clone().add(new Vector3(0,0,1.8))).project(camera);
      const rear = sculpture.localToWorld(pivot.clone().sub(new Vector3(0,0,1.8))).project(camera);
      if (Math.abs(x)===1) expect(rear.z).toBeLessThan(face.z);
      if (x===0) expect(face.z).toBeLessThan(rear.z);
      if (Math.abs(x)===.5) expect(Math.sign(rear.x-face.x)).toBe(Math.sign(x));
      const crown = sculpture.localToWorld(pivot.clone().add(new Vector3(.8,2,0)));
      const onScreen = crown.clone().project(camera);
      const ray = new Raycaster();
      ray.setFromCamera(new Vector2(onScreen.x,onScreen.y),camera);
      expect(ray.ray.distanceToPoint(crown)).toBeLessThan(1e-8);
    }
  });
  it("tracks height and distance, handles reversals and completely releases the gate camera", () => {
    const { camera, pivot, sculpture, orbit, reset, update } = stage();
    const eye = camera.position.clone();
    orbit.set({x:0,y:1,z:1},true);
    update();
    const local = sculpture.worldToLocal(camera.position.clone());
    expect(local.y).toBeGreaterThan(pivot.y+4);
    expect(local.distanceTo(pivot)).toBeLessThan(19);
    orbit.set({x:-1,y:-1,z:-1});
    for(let i=0;i<5;i++){reset();update();}
    orbit.set({x:1,y:0,z:0});
    reset();update(.21);
    expect(camera.position).toEqual(eye);
    expect(sculpture.quaternion.w).toBe(1);
    orbit.set(homeOrbit());
    for(let i=0;i<80;i++){reset();update();}
    expect(orbit.moving).toBe(false);
    expect(camera.position).toEqual(eye);
    expect(sculpture.quaternion.w).toBe(1);
  });
});
