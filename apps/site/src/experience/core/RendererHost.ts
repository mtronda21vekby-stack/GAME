import * as THREE from "three";
import type { QualityPreset } from "../quality/qualityPresets";

type RendererHostOptions = {
  container: HTMLElement;
  preset: QualityPreset;
  onContextState: (state: "ready" | "lost") => void;
  powerPreference?: WebGLPowerPreference;
};

export class RendererHost {
  readonly renderer: THREE.WebGLRenderer;
  private readonly container: HTMLElement;
  private readonly onContextState: (state: "ready" | "lost") => void;
  private dprCap: number;
  private width = 0;
  private height = 0;
  private pixelRatio = 0;

  constructor({ container, preset, onContextState, powerPreference = "high-performance" }: RendererHostOptions) {
    this.container = container;
    this.onContextState = onContextState;
    this.dprCap = preset.dprCap;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      alpha: false,
      antialias: preset.antialias,
      powerPreference,
      stencil: false,
      depth: true,
    });
    if (!context) throw new Error("WebGL2 unavailable");
    this.renderer = new THREE.WebGLRenderer({ canvas, context, alpha:false, antialias:preset.antialias, powerPreference });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.86;
    this.renderer.setClearColor(0x010205, 1);
    this.renderer.domElement.className = "bcExperienceCanvas";
    this.renderer.domElement.dataset.bcNexusCanvas = "true";
    this.renderer.domElement.setAttribute("aria-hidden", "true");
    this.renderer.domElement.addEventListener("webglcontextlost", this.handleContextLost);
    this.renderer.domElement.addEventListener("webglcontextrestored", this.handleContextRestored);
    this.container.append(this.renderer.domElement);
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    this.onContextState("lost");
  };

  private handleContextRestored = () => {
    this.renderer.resetState();
    this.onContextState("ready");
  };

  setPreset(preset: QualityPreset, width = this.width || window.innerWidth, height = this.height || window.innerHeight) {
    this.dprCap = preset.dprCap;
    this.resize(width, height);
  }

  setExposure(exposure: number) {
    this.renderer.toneMappingExposure = Math.min(1.06, Math.max(0.78, exposure));
  }

  resize(width: number, height: number, force = false) {
    const safeWidth = Math.max(1, Math.round(width));
    const safeHeight = Math.max(1, Math.round(height));
    const pixelRatio = Math.min(window.devicePixelRatio || 1, this.dprCap);
    if (!force && safeWidth === this.width && safeHeight === this.height && pixelRatio === this.pixelRatio) return;
    this.width = safeWidth;
    this.height = safeHeight;
    // setPixelRatio reallocates the previous canvas. Apply both sizes in
    // the same call, without clearing the multisample buffer twice.
    this.pixelRatio = pixelRatio;
    this.renderer.setDrawingBufferSize(safeWidth, safeHeight, pixelRatio);
  }

  dispose() {
    const canvas = this.renderer.domElement;
    canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    canvas.removeEventListener("webglcontextrestored", this.handleContextRestored);
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    canvas.remove();
  }
}
