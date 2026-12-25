import { PerspectiveCamera, Raycaster, Vector2, Vector3 } from "three";
import { describe, expect, it } from "vitest";
import { applyWindowParallax, LAB_PLANE_DEPTH } from "../../src/components/spatial/SpatialAxis";
import { gateSlope, gateX, installationFrames, seaY, studioZ } from "../../src/components/spatial/SpatialPortrait";
import { flightPath, flightRoll } from "../../src/components/spatial/FlightPath";

describe("off-axis phone viewpoint", () => {
  it("leaves the original camera unchanged at neutral and rejects invalid input", () => {
    const camera = new PerspectiveCamera(35, 390 / 844, .1, 240);
    camera.position.set(6, 2, studioZ + 22);
    const rest = camera.clone();
    for (const tilt of [{x:0, y:0}, {x:NaN, y:1}, {x:1, y:Infinity}]) {
      applyWindowParallax(camera, tilt);
      expect(camera.position).toEqual(rest.position);
      expect(camera.projectionMatrix).toEqual(rest.projectionMatrix);
      expect(camera.projectionMatrixInverse).toEqual(rest.projectionMatrixInverse);
    }
  });

  it.each([[390,844], [844,390], [1024,1366]])("keeps the subject centred and touch rays aligned at %i × %i", (width, height) => {
    const camera = new PerspectiveCamera(35, width / height, .1, 240);
    camera.position.set(6, 2, studioZ + 22);
    const subject = new Vector3(6, 2, studioZ);
    const near = new Vector3(6, 2, studioZ + 3);
    const far = new Vector3(6, 2, studioZ - 5);
    applyWindowParallax(camera, {x:1, y:1});
    camera.updateMatrixWorld();
    expect(camera.fov).toBe(35);
    const anchor = subject.project(camera);
    expect(Math.hypot(anchor.x, anchor.y)).toBeLessThan(1e-10);
    const front = near.clone().project(camera), rear = far.project(camera);
    expect(front.x).toBeLessThan(-.02);
    expect(front.y).toBeGreaterThan(.01);
    expect(rear.x).toBeGreaterThan(.02);
    expect(rear.y).toBeLessThan(-.01);
    const picker = new Raycaster();
    picker.setFromCamera(new Vector2(front.x, front.y), camera);
    expect(picker.ray.distanceToPoint(near)).toBeLessThan(1e-8);
  });

  it("keeps the whole LAB control registered with its plane after projection", () => {
    const camera = new PerspectiveCamera(42, 390 / 844, .1, 240);
    camera.position.set(14, -8.7, studioZ - 58);
    camera.rotateZ(-.08);
    camera.updateMatrixWorld();
    const print = new Vector3(.38, -.98, -LAB_PLANE_DEPTH).applyMatrix4(camera.matrixWorld);
    const target = print.clone().project(camera);
    applyWindowParallax(camera, {x:-1, y:1});
    camera.updateMatrixWorld();
    expect(print.project(camera).distanceTo(target)).toBeLessThan(1e-10);
  });

  it("clears the steel gate and crosses sea level only once at all four limits", () => {
    const stops = { intro:2.09/5, inspectionEnd:1.44/5, projects:[0,.22,.44,.66].map(t=>(2.44+1.48*t)/5), exit:3.74/5, lab:4.4/5 };
    const camera = new PerspectiveCamera(35, 390 / 844, .1, 240);
    const frames = installationFrames([], stops, 18.328, camera.aspect, 844, true, false);
    const track = flightPath(camera, frames, 1.8);
    for (const x of [-1,1]) for (const y of [-1,1]) {
      let crossings = 0, inGate = 0, submerged = false;
      for (let step = 0; step <= 500; step++) {
        const p = step / 500;
        track(p);
        camera.rotateZ(flightRoll(p, stops.projects[3], stops.exit, stops.lab));
        applyWindowParallax(camera, {x, y});
        const eye = camera.position;
        if (eye.z < studioZ - 3 && eye.z > studioZ - 9) {
          expect(Math.abs(eye.x - gateX - gateSlope * (eye.y - 3.9))).toBeLessThan(.8);
          inGate++;
        }
        if (submerged !== (eye.y < seaY)) crossings++;
        submerged = eye.y < seaY;
      }
      expect(inGate).toBeGreaterThan(0);
      expect(crossings).toBe(1);
    }
  });
});
