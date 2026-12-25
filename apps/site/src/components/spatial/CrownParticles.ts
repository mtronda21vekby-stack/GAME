import * as THREE from "three";

// The same surface distribution and rising scan as the Atrium preview.
// Sampling once in the GLB's local space keeps every speck on the moving sculpture.
export function sampleCrown(geometry: THREE.BufferGeometry, count: number) {
  const vertices = geometry.getAttribute("position"),
    normals = geometry.getAttribute("normal");
  if (!vertices || !normals) return;
  const index = geometry.index;
  const corner = (i: number) => (index ? index.getX(i) : i);
  const size = index?.count ?? vertices.count;
  const areas = new Float32Array(size / 3);
  const a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    c = new THREE.Vector3();
  let total = 0;
  for (let i = 0; i < size; i += 3) {
    a.fromBufferAttribute(vertices, corner(i));
    b.fromBufferAttribute(vertices, corner(i + 1));
    c.fromBufferAttribute(vertices, corner(i + 2));
    total += b.sub(a).cross(c.sub(a)).length();
    areas[i / 3] = total;
  }
  if (!total) return;
  const positions = new Float32Array(count * 3),
    directions = new Float32Array(count * 3),
    seeds = new Float32Array(count);
  let seed = 4189,
    face = 0;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const attrs = [vertices, normals];
  for (let k = 0; k < count; k++) {
    const distance = ((k + random()) * total) / count;
    while (face + 1 < areas.length && areas[face] < distance) face++;
    const start = 3 * face,
      i = corner(start),
      j = corner(start + 1),
      l = corner(start + 2);
    const radius = Math.sqrt(random()),
      v = radius * random();
    for (const attr of attrs) {
      a.fromBufferAttribute(attr, i).multiplyScalar(1 - radius);
      a.addScaledVector(b.fromBufferAttribute(attr, j), v);
      a.addScaledVector(c.fromBufferAttribute(attr, l), radius - v);
      if (attr === normals) a.normalize().toArray(directions, k * 3);
      else a.toArray(positions, k * 3);
    }
    seeds[k] = random();
  }
  const surface = new THREE.BufferGeometry();
  surface.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  surface.setAttribute("normal", new THREE.BufferAttribute(directions, 3));
  surface.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
  return surface;
}

const vertexShader = `
  attribute float seed;
  uniform vec2 uRange;
  uniform float uCut, uPixel, uDay;
  varying vec3 vInk;
  void main(){
    float h=(position.y-uRange.x)*uRange.y;
    float dist=h-uCut;
    if(dist<-.014){gl_Position=vec4(0.,0.,2.,1.);gl_PointSize=1.;return;}
    float loose=smoothstep(0.,.17,dist)*pow(seed,8.);
    vec3 p=position+normal*(.0019*loose);
    p.y+=.0022*loose;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec3 n=normalize(normalMatrix*normal);
    float key=max(0.,dot(n,vec3(.49,.62,.61)));
    float front=smoothstep(-.32,.38,dot(n,normalize(-mv.xyz)));
    float edge=1.-smoothstep(0.,.068,abs(dist));
    float energy=(.69+.45*key+.38*seed)*(.35+.65*front);
    vec3 night=mix(vec3(.65,.53,1.),vec3(1.),key*key+.21*seed)*energy;
    vec3 day=mix(vec3(.19,.095,.37),vec3(.42,.23,.81),seed*front);
    day=mix(day,vec3(.99,.94,1.),smoothstep(.82,.98,key+.16*seed)*front);
    vInk=mix(night,day,uDay)+vec3(.89,.84,1.)*edge;
    gl_PointSize=clamp((1.28+seed*.97+edge*.8)*uPixel,.95,5.);
    gl_Position=projectionMatrix*mv;
  }`;
const fragmentShader = `
  varying vec3 vInk;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    if(r>1.)discard;
    gl_FragColor=vec4(vInk*vInk*(1.-.65*r),1.);
    #include <colorspace_fragment>
  }`;

/** One reversible boundary for the opaque PBR surface and the point cloud. */
export class CrownParticles {
  private readonly range = { value: new THREE.Vector2(0, 1) };
  private readonly cut = { value: 1.08 };
  private readonly pixel = { value: 1 };
  private readonly day = { value: 0 };
  private dots?: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private metal?: THREE.MeshStandardMaterial;
  private warmed = false;
  private readonly crest = new THREE.Box3();
  private scale = 1;
  private extent = 0;
  private target = 0;
  get moving() {
    return this.extent !== this.target;
  }
  setMetal(metal: boolean, immediate = false) {
    this.target = Number(metal);
    if (immediate) this.extent = this.target;
  }
  attach(model: THREE.Object3D, mobile: boolean) {
    const crown = model.getObjectByName("CROWN");
    const surface =
      crown instanceof THREE.Mesh
        ? sampleCrown(crown.geometry, mobile ? 8800 : 24200)
        : undefined;
    this.dispose();
    if (!surface || !(crown instanceof THREE.Mesh)) return;
    crown.geometry.computeBoundingBox();
    const box = crown.geometry.boundingBox as THREE.Box3;
    const height = Math.max(1e-6, box.max.y - box.min.y);
    this.range.value.set(box.min.y, 1 / height);
    // Fill the gaps between the upper spikes for touch. Leave the exposed
    // face below the brow to the independent lighting interaction.
    this.crest.copy(box).expandByScalar(height * 0.055);
    this.crest.min.y = box.min.y + height * 0.54;
    this.scale = mobile ? 1.12 : 1;
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uRange: this.range,
        uCut: this.cut,
        uPixel: this.pixel,
        uDay: this.day
      },
      vertexShader,
      fragmentShader,
      toneMapped: false
    });
    this.dots = new THREE.Points(surface, mat);
    this.dots.name = "Crown surface samples";
    this.dots.frustumCulled = false;
    crown.add(this.dots);
    // Only the dedicated crown finish can be suppressed independently.
    // Keep the first real draw for texture upload before a manual assembly.
    const metal = crown.material;
    if (metal instanceof THREE.MeshStandardMaterial && metal.visible) {
      let shared = false;
      model.traverse(node => {
        if (node === crown || !(node instanceof THREE.Mesh)) return;
        const other = node.material;
        if (Array.isArray(other) ? other.includes(metal) : other === metal) shared = true;
      });
      if (!shared) {
        this.metal = metal;
        this.dots.onAfterRender = () => { this.warmed = true; };
      }
    }
  }
  // The parent is still the complete GLB even where fragments have been clipped.
  hit(point: THREE.Vector2, camera: THREE.Camera) {
    const mesh = this.dots?.parent;
    if (!mesh) return false;
    const ray = new THREE.Raycaster();
    ray.setFromCamera(point, camera);
    const local = ray.ray
      .clone()
      .applyMatrix4(new THREE.Matrix4().copy(mesh.matrixWorld).invert());
    return local.intersectsBox(this.crest) || ray.intersectObject(mesh, false).length > 0;
  }
  patch(shader: Parameters<THREE.MeshStandardMaterial["onBeforeCompile"]>[0]) {
    shader.uniforms.uRange = this.range;
    shader.uniforms.uCut = this.cut;
    shader.vertexShader =
      "varying float vCrownY;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vCrownY=position.y;"
      );
    shader.fragmentShader =
      "uniform vec2 uRange;uniform float uCut;varying float vCrownY;\n" +
      shader.fragmentShader
        .replace(
          "#include <clipping_planes_fragment>",
          `#include <clipping_planes_fragment>
        float head=(vCrownY-uRange.x)*uRange.y;
        if(head>uCut)discard;`
        )
        .replace(
          "#include <opaque_fragment>",
          `
        outgoingLight+=vec3(.89,.7,1.6)*(1.-smoothstep(0.,.042,uCut-head));
        #include <opaque_fragment>`
        );
  }
  update(ms: number, scroll: number, ratio: number, reduced: boolean, day: number) {
    const step = THREE.MathUtils.clamp(ms, 0, 90) / 1040;
    this.extent += THREE.MathUtils.clamp(this.target - this.extent, -step, step);
    // Scrolling temporarily assembles the metal for the camera flight.
    // It must never overwrite the visitor's choice at the top.
    const travel = THREE.MathUtils.smoothstep(scroll, 0.008, 0.184);
    const mix =
      reduced || !this.dots
        ? 1
        : travel + (1 - travel) * THREE.MathUtils.smoothstep(this.extent, 0, 1);
    this.cut.value = mix * 1.16 - 0.08;
    this.pixel.value = ratio * this.scale;
    this.day.value = day;
    if (this.dots) this.dots.visible = mix < 1;
    // At mix=0 every head value is >= 0 and uCut=-.08, so the PBR pass
    // discards every fragment. Keep the parent mesh for transforms and hits.
    if (this.metal && this.warmed) this.metal.visible = mix !== 0;
    return mix;
  }
  dispose() {
    if (!this.dots) return;
    if (this.metal) this.metal.visible = true;
    this.metal = undefined;
    this.warmed = false;
    this.dots.onAfterRender = THREE.Object3D.prototype.onAfterRender;
    this.dots.removeFromParent();
    this.dots.geometry.dispose();
    this.dots.material.dispose();
    this.dots = undefined;
  }
}
