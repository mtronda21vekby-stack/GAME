import { Matrix4, type PerspectiveCamera } from "three";
import type { SpatialJourneyStops } from "./SpatialAxis";

// Native browsers can keep the old pixel scroll offset on rotation. Retain
// progress within the current camera segment instead. LAB and the document
// below it have separate interactive layouts and keep native scrolling.
export function rotatedProgress(p: number, from: SpatialJourneyStops, to: SpatialJourneyStops) {
  if (p <= 0 || p > from.lab || !from.projects.length || !to.projects.length) return;
  const anchors = (s: SpatialJourneyStops) => [0, s.projects[0], s.exit, s.lab];
  const before = anchors(from), after = anchors(to);
  for (let i = 1; i < before.length; i++) {
    if (p > before[i] || before[i] <= before[i - 1]) continue;
    const fraction = (p - before[i - 1]) / (before[i] - before[i - 1]);
    return after[i - 1] + fraction * (after[i] - after[i - 1]);
  }
}

// The scene is composed and hit-tested in a stable small viewport. Paint
// enough extra rows for collapsed chrome, and on edge-to-edge WebKit for
// the translucent parts of the browser above and below the scrollport.
export function sceneBounds(small: number, large: number, screenHeight: number) {
  const gap = Math.max(0, screenHeight - small);
  // A split window must not allocate a canvas for the entire display.
  const extra = gap <= small * .5 ? gap : 0;
  // Safari exposes the combined inset, not its division between bars. Allow
  // a little overlap for both toolbar placements. In landscape the whole
  // toolbar can sit above the page and disappear when it collapses.
  const top = large === screenHeight ? extra : Math.ceil(extra * .45);
  return { top, height: top + Math.max(large, small + Math.ceil(extra * .7)) };
}

export class SceneFrame {
  height = 1;
  private scale = 1;
  private offset = 0;
  private readonly projection = new Matrix4();
  private readonly inverse = new Matrix4();

  resize(stage: HTMLElement, host: HTMLElement, stageHeight: number, reduced: boolean) {
    const small = Math.max(1, host.clientHeight);
    const large = host.parentElement?.clientHeight ?? small;
    const canFlow = !reduced && matchMedia("(display-mode: browser) and (any-pointer: coarse)").matches &&
      CSS.supports("-webkit-touch-callout: none") &&
      CSS.supports("animation-timeline: view()") && CSS.supports("animation-range: contain 0% exit 100%");
    // iOS may keep screen.width and screen.height in portrait on rotation.
    const width = host.clientWidth;
    const full = Math.abs(screen.width - width) <= 2 ? screen.height :
      Math.abs(screen.height - width) <= 2 ? screen.width : 0;
    const { top, height } = sceneBounds(small, large, canFlow ? full : 0);
    this.height = height;
    this.scale = small / height;
    this.offset = (small + top * 2 - height) / height;
    stage.style.setProperty("--scene-above", top + "px");
    stage.style.setProperty("--scene-height", height + "px");
    if (top) stage.style.setProperty("--scene-travel", stageHeight + "px");
    else stage.style.removeProperty("--scene-travel");
    stage.toggleAttribute("data-edge-flow", top > 0);
  }

  // Extend the frustum only during drawing. Preserve off-centre shots,
  // CSS pixel scale, the LAB surface and the rig's original picking rays.
  begin(camera: PerspectiveCamera) {
    if (this.scale === 1) return;
    this.projection.copy(camera.projectionMatrix);
    this.inverse.copy(camera.projectionMatrixInverse);
    const lens = camera.projectionMatrix.elements;
    lens[5] *= this.scale;
    lens[9] = lens[9] * this.scale + this.offset;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  end(camera: PerspectiveCamera) {
    if (this.scale === 1) return;
    camera.projectionMatrix.copy(this.projection);
    camera.projectionMatrixInverse.copy(this.inverse);
  }

  dispose(stage: HTMLElement) {
    stage.removeAttribute("data-edge-flow");
    stage.style.removeProperty("--scene-above");
    stage.style.removeProperty("--scene-height");
    stage.style.removeProperty("--scene-travel");
  }
}
