// Sprite stacking on WebGL: every slice of a stack is a real horizontal quad,
// drawn with one InstancedMesh per asset. The orthographic oblique camera does
// the classic "rotate, squash, lift" for free, and the depth buffer sorts
// slices between objects. Slices are alpha-tested (no blending), lit, cast and
// receive shadows.
import * as THREE from "three";

export interface StackInfo {
  file: string;
  slices: number;
  w: number;
  h: number;
}

/** Pixel offset (image x right, image y down = unit front) from the slice centre. */
export interface Offset2 {
  x: number;
  y: number;
}

const _m = new THREE.Matrix4();
const _s = new THREE.Matrix4();

function patchSliceUv(mat: THREE.Material) {
  // Geometry UVs are pre-scaled to one slice cell; aSlice shifts to the slice's cell.
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader =
      "attribute vec2 aSlice;\n" +
      sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n\tvMapUv += aSlice;");
  };
  mat.customProgramCacheKey = () => "stack-slices";
}

export class StackKind {
  readonly name: string;
  readonly info: StackInfo;
  readonly mesh: THREE.InstancedMesh;
  private readonly aSlice: THREE.InstancedBufferAttribute;
  private used = 0;
  private readonly freeList: number[] = [];
  private readonly image: CanvasImageSource;
  private readonly cols: number;
  private readonly rows: number;

  constructor(name: string, info: StackInfo, texture: THREE.Texture, capacity: number) {
    this.name = name;
    this.info = info;
    const layout = texture.userData as AtlasLayout;
    this.image = layout.strip;
    this.cols = layout.cols;
    this.rows = layout.rows;
    const n = info.slices;
    const geo = new THREE.PlaneGeometry(info.w, info.h);
    geo.rotateX(-Math.PI / 2); // image top -> -z (rear), image bottom -> +z (front)
    const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
    const hu = 0.5 / info.w, hv = 0.5 / info.h;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (hu + uv.getX(i) * (1 - 2 * hu)) / this.cols, (hv + uv.getY(i) * (1 - 2 * hv)) / this.rows);
    }
    const total = capacity * n;
    this.aSlice = new THREE.InstancedBufferAttribute(new Float32Array(total * 2), 2);
    geo.setAttribute("aSlice", this.aSlice);

    const mat = new THREE.MeshLambertMaterial({ map: texture, alphaTest: 0.5, side: THREE.DoubleSide });
    patchSliceUv(mat);
    const depth = new THREE.MeshDepthMaterial({ map: texture, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking });
    patchSliceUv(depth);

    this.mesh = new THREE.InstancedMesh(geo, mat, total);
    this.mesh.customDepthMaterial = depth;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.name = name;
    // per-instance tint (white = untouched; wrecks are darkened)
    const white = new THREE.Color(1, 1, 1);
    for (let i = 0; i < total; i++) this.mesh.setColorAt(i, white);
  }

  /** Reserve one object (all its slices). */
  alloc(pivot: Offset2 = { x: 0, y: 0 }): StackInstance {
    const n = this.info.slices;
    const reuse = this.freeList.pop();
    if (reuse !== undefined) return new StackInstance(this, reuse, pivot);
    const start = this.used * n;
    if (start + n > this.mesh.instanceMatrix.count) throw new Error(`${this.name}: capacity exceeded`);
    this.used++;
    for (let z = 0; z < n; z++)
      this.aSlice.setXY(start + z, (z % this.cols) / this.cols, 1 - (Math.floor(z / this.cols) + 1) / this.rows);
    this.aSlice.needsUpdate = true;
    this.mesh.count = this.used * n;
    return new StackInstance(this, start, pivot);
  }

  /** the original horizontal slice strip (for 2D icon rendering) */
  get stripImage() {
    return this.image;
  }

  get capacityLeft() {
    return this.mesh.instanceMatrix.count / this.info.slices - this.used + this.freeList.length;
  }

  /** Hide an object's slices and return its slot to the pool. */
  release(start: number) {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let z = 0; z < this.info.slices; z++) this.mesh.setMatrixAt(start + z, zero);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.tint(start, new THREE.Color(1, 1, 1));
    this.freeList.push(start);
  }

  tint(start: number, c: THREE.Color) {
    for (let z = 0; z < this.info.slices; z++) this.mesh.setColorAt(start + z, c);
    this.mesh.instanceColor!.needsUpdate = true;
  }

  /** Centroid of a slice's opaque pixels, as an offset from the slice centre. */
  sliceCentroid(slice: number): Offset2 {
    const { w, h } = this.info;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    ctx.drawImage(this.image, slice * w, 0, w, h, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    let sx = 0, sy = 0, k = 0;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        if (d[(y * w + x) * 4 + 3] > 128) { sx += x; sy += y; k++; }
    return k ? { x: sx / k - (w - 1) / 2, y: sy / k - (h - 1) / 2 } : { x: 0, y: 0 };
  }

  writeSlices(start: number, world: THREE.Matrix4, pivot: Offset2) {
    const n = this.info.slices;
    for (let z = 0; z < n; z++) {
      // pivot: shift so the pivot pixel sits on the local origin; slice z at height z + 0.5
      _s.makeTranslation(-pivot.x, z + 0.5, -pivot.y);
      _m.multiplyMatrices(world, _s);
      this.mesh.setMatrixAt(start + z, _m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** where one slice sits, relative to its stack */
export interface SlicePose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  scale: number;
}
const _o: SlicePose = { x: 0, y: 0, z: 0, yaw: 0, scale: 1 };
const _p = new THREE.Matrix4();
const _sc = new THREE.Vector3();
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

export class StackInstance {
  private readonly last = new THREE.Matrix4();
  private hidden = false;
  constructor(readonly kind: StackKind, private readonly start: number, public pivot: Offset2) {}
  get height() {
    return this.kind.info.slices;
  }
  /** the pose last written */
  get pose(): THREE.Matrix4 {
    return this.last;
  }
  setMatrix(world: THREE.Matrix4) {
    this.last.copy(world);
    if (!this.hidden) this.kind.writeSlices(this.start, world, this.pivot);
  }
  /** pose with every slice shifted by a world-space offset (trees leaning, cloth flapping) */
  setBent(world: THREE.Matrix4, bend: (slice: number) => { x: number; z: number }) {
    this.last.copy(world);
    if (this.hidden) return;
    const mesh = this.kind.mesh;
    for (let z = 0; z < this.kind.info.slices; z++) {
      _s.makeTranslation(-this.pivot.x, z + 0.5, -this.pivot.y);
      _m.multiplyMatrices(world, _s);
      const b = bend(z);
      _m.elements[12] += b.x;
      _m.elements[14] += b.z;
      mesh.setMatrixAt(this.start + z, _m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  /** Pose with every slice moved on its own (paper effects): f changes the local offset, turn and scale of a slice;
   *  scale 0 hides it. */
  setShaped(world: THREE.Matrix4, f: (slice: number, o: SlicePose) => void) {
    this.last.copy(world);
    if (this.hidden) return;
    const mesh = this.kind.mesh;
    for (let z = 0; z < this.kind.info.slices; z++) {
      _o.x = _o.z = _o.yaw = 0;
      _o.y = z + 0.5;
      _o.scale = 1;
      f(z, _o);
      if (_o.scale <= 0.01) {
        mesh.setMatrixAt(this.start + z, HIDDEN);
        continue;
      }
      _p.makeTranslation(-this.pivot.x, 0, -this.pivot.y);
      _s.makeRotationY(_o.yaw).scale(_sc.set(_o.scale, 1, _o.scale)).setPosition(_o.x, _o.y, _o.z).multiply(_p);
      _m.multiplyMatrices(world, _s);
      mesh.setMatrixAt(this.start + z, _m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  /** fog of war: collapse the slices without forgetting the pose */
  setHidden(h: boolean) {
    if (h === this.hidden) return;
    this.hidden = h;
    if (h) for (let z = 0; z < this.kind.info.slices; z++) this.kind.mesh.setMatrixAt(this.start + z, HIDDEN);
    else this.kind.writeSlices(this.start, this.last, this.pivot);
    this.kind.mesh.instanceMatrix.needsUpdate = true;
  }
  tint(c: THREE.Color) {
    this.kind.tint(this.start, c);
  }
  release() {
    this.kind.release(this.start);
  }
}

export class StackLibrary {
  readonly kinds = new Map<string, StackKind>();
  constructor(
    private readonly manifest: Record<string, StackInfo>,
    private readonly textures: Map<string, THREE.Texture>,
  ) {}

  static async load(base: string): Promise<{ manifest: Record<string, StackInfo>; textures: Map<string, THREE.Texture> }> {
    const manifest = (await (await fetch(`${base}/stacks.json`)).json()) as Record<string, StackInfo>;
    const loader = new THREE.TextureLoader();
    const textures = new Map<string, THREE.Texture>();
    await Promise.all(
      Object.entries(manifest).map(async ([name, info]) => {
        const t = await loader.loadAsync(`${base}/${info.file}`);
        const img = t.image as HTMLImageElement;
        if (img.width !== info.w * info.slices) throw new Error(`${name}: strip width does not match ${info.slices} x ${info.w}`);
        textures.set(name, pixelTexture(toAtlas(t, info)));
      }),
    );
    return { manifest, textures };
  }

  /** Create kinds with exact capacities (objects per asset). */
  build(counts: Record<string, number>, scene: THREE.Scene) {
    for (const [name, count] of Object.entries(counts)) {
      if (!count) continue;
      const info = this.manifest[name];
      const tex = this.textures.get(name);
      if (!info || !tex) throw new Error(`missing stack ${name}`);
      const kind = new StackKind(name, info, tex, count);
      this.kinds.set(name, kind);
      scene.add(kind.mesh);
    }
  }

  get(name: string): StackKind {
    const k = this.kinds.get(name);
    if (!k) throw new Error(`stack ${name} not built`);
    return k;
  }
}

interface AtlasLayout {
  cols: number;
  rows: number;
  strip: CanvasImageSource;
}

/** Many GPUs cap textures at 8192 px: wrap strips wider than MAX_W into rows of slices. */
const MAX_W = 4096;
function toAtlas(t: THREE.Texture, info: StackInfo): THREE.Texture {
  const img = t.image as HTMLImageElement;
  if (img.width <= MAX_W) {
    t.userData = { cols: info.slices, rows: 1, strip: img } satisfies AtlasLayout;
    return t;
  }
  const cols = Math.floor(MAX_W / info.w), rows = Math.ceil(info.slices / cols);
  const c = document.createElement("canvas");
  c.width = cols * info.w;
  c.height = rows * info.h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  for (let z = 0; z < info.slices; z++)
    g.drawImage(img, z * info.w, 0, info.w, info.h, (z % cols) * info.w, Math.floor(z / cols) * info.h, info.w, info.h);
  const atlas = new THREE.CanvasTexture(c);
  atlas.userData = { cols, rows, strip: img } satisfies AtlasLayout;
  t.dispose();
  return atlas;
}

export function pixelTexture(t: THREE.Texture) {
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}
