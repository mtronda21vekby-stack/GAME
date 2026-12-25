import { Euler, MathUtils, Quaternion, Vector3, type Object3D, type PerspectiveCamera } from "three";
import { clampAxis, homeOrbit, type OrbitPose } from "../../motion/orbitPose";

const axes = ["x","y","z"] as const;

/** Local inspection of the skull. The ordinary scroll camera and the model
 * mount are restored before every sample. Nothing is carried into the gate. */
export class SkullOrbit {
  private readonly current = homeOrbit();
  private readonly target = homeOrbit();
  private readonly pivot = new Vector3();
  private readonly lens = new Quaternion();
  private readonly relative = new Quaternion();
  private readonly angles = new Euler(0, 0, 0, "YXZ");
  moving = false;

  set(pose: OrbitPose, immediate = false) {
    for (const i of axes) {
      const goal = Number.isFinite(pose[i]) ? clampAxis(pose[i]) : 0;
      this.target[i] = goal;
      if (immediate) this.current[i] = goal;
    }
    this.moving = !immediate && axes.some(i => this.current[i] !== this.target[i]);
  }

  apply(camera: PerspectiveCamera, sculpture: Object3D, mount: Vector3, axis: number, down: number, dt: number) {
    const pose = this.current;
    if (this.moving && dt > 0) {
      const elapsed = Math.min(50, dt);
      const response = -Math.expm1(-elapsed / 66);
      // A recenter or a rejected impulse must never jump a half-turn in a frame.
      const maxStep = elapsed * .0037;
      this.moving = false;
      for (const i of axes) {
        const delta = this.target[i] - pose[i];
        if (Math.abs(delta) < .00035) pose[i] = this.target[i];
        else {
          pose[i] += MathUtils.clamp(delta * response, -maxStep, maxStep);
          this.moving = true;
        }
      }
    }
    if ((!pose.x && !pose.y && !pose.z) || down >= .2) return;
    const weight = 1 - MathUtils.smoothstep(down, .012, .2);
    const yaw = pose.x * Math.PI * weight;
    const elevation = pose.y * .48 * weight;
    // Short landscape screens need the jaw clear of the title.
    const close = MathUtils.lerp(.205, .105, MathUtils.smoothstep(camera.aspect, 1.12, 1.65));
    const distance = 1 - pose.z * (pose.z > 0 ? close : .205) * weight;
    this.pivot.copy(mount);
    this.pivot.y += axis * .338;

    // The installation hangs immediately in front of a steel wall. Give the
    // room a real, bounded camera arc and express the rest of the orbit in
    // the sculpture's frame. At the eye this is exactly the full orbit:
    // inverse(lens) * (lens * inverse(view)) = inverse(view).
    this.lens.setFromEuler(this.angles.set(-elevation * .35, .34 * Math.sin(yaw), 0));
    this.relative.setFromEuler(this.angles.set(-elevation, yaw, 0)).invert().premultiply(this.lens);
    camera.position.sub(this.pivot).multiplyScalar(distance).applyQuaternion(this.lens).add(this.pivot);
    camera.quaternion.premultiply(this.lens);
    camera.updateMatrixWorld();
    sculpture.position.sub(this.pivot).applyQuaternion(this.relative).add(this.pivot);
    sculpture.quaternion.premultiply(this.relative);
  }
}
