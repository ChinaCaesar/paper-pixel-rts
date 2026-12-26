// 切片堆叠：每层切片是一个真实的水平四边形，同一部件的所有层用一个 InstancedMesh 画完。
// 正交斜俯视镜头自然得到“旋转、压扁、逐层抬高”，前后遮挡交给深度缓冲。
import * as THREE from "three";

const MAX_W = 4096; // 很多显卡的贴图上限是 8192，切片条带超宽时折成多行
const _m = new THREE.Matrix4();
const _s = new THREE.Matrix4();
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

export async function loadImage(url) {
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch {
    throw new Error(`图片加载失败：${url}`);
  }
  return img;
}

function toAtlas(img, { slices, w, h }) {
  if (img.width !== w * slices || img.height !== h) throw new Error("切片图尺寸与 slices.json 不一致，请重新切片");
  const cols = Math.min(slices, Math.floor(MAX_W / w)), rows = Math.ceil(slices / cols);
  const c = document.createElement("canvas");
  c.width = cols * w;
  c.height = rows * h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.imageSmoothingEnabled = false;
  for (let z = 0; z < slices; z++)
    g.drawImage(img, z * w, 0, w, h, (z % cols) * w, Math.floor(z / cols) * h, w, h);
  const map = new THREE.CanvasTexture(c);
  map.magFilter = map.minFilter = THREE.NearestFilter;
  map.generateMipmaps = false;
  map.colorSpace = THREE.NoColorSpace;
  return { map, cols, rows, ctx: g };
}

export class StackKind {
  /** spinRadius > 0：只转动每层中心这个半径内的像素（涵道里的风扇），外圈不动 */
  constructor(info, img, capacity = 1, spinRadius = 0) {
    this.info = info;
    this.capacity = capacity;
    this.used = 0;
    const { slices, w, h } = info, total = slices * capacity;
    this.atlas = toAtlas(img, info);
    this.uniforms = {
      cellPx: { value: new THREE.Vector2(w, h) },
      grid: { value: new THREE.Vector2(this.atlas.cols, this.atlas.rows) },
      spinR: { value: spinRadius },
      whiten: { value: 0 },
    };
    const geo = new THREE.PlaneGeometry(w, h);
    geo.rotateX(-Math.PI / 2); // 图片上边 = 车尾（-z），下边 = 车头（+z）
    this.aSlice = new THREE.InstancedBufferAttribute(new Float32Array(total * 2), 2);
    this.aSpin = new THREE.InstancedBufferAttribute(new Float32Array(total), 1);
    geo.setAttribute("aSlice", this.aSlice);
    geo.setAttribute("aSpin", this.aSpin);
    const opts = { map: this.atlas.map, alphaTest: 0.5, side: THREE.DoubleSide };
    const mat = this.patch(new THREE.MeshLambertMaterial(opts), true);
    this.mesh = new THREE.InstancedMesh(geo, mat, total);
    this.mesh.customDepthMaterial = this.patch(new THREE.MeshDepthMaterial({ ...opts, depthPacking: THREE.RGBADepthPacking }), false);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    const white = new THREE.Color(1, 1, 1);
    for (let i = 0; i < total; i++) this.mesh.setColorAt(i, white);
  }

  patch(mat, lit) {
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.uniforms);
      sh.vertexShader =
        "attribute vec2 aSlice;\nattribute float aSpin;\nvarying vec2 vCell;\nvarying vec2 vOrigin;\nvarying float vSpin;\n" +
        sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n\tvCell = uv; vOrigin = aSlice; vSpin = aSpin;");
      sh.fragmentShader =
        `varying vec2 vCell;
varying vec2 vOrigin;
varying float vSpin;
uniform vec2 cellPx;
uniform vec2 grid;
uniform float spinR;
uniform float whiten;
vec2 sliceUv() {
  vec2 p = floor(vCell * cellPx) + 0.5;
  vec2 q = p - cellPx * 0.5;
  if (spinR > 0.0 && dot(q, q) < spinR * spinR) {
    float c = cos(vSpin), s = sin(vSpin);
    p = floor(vec2(c * q.x - s * q.y, s * q.x + c * q.y) + cellPx * 0.5) + 0.5;
  }
  return vOrigin + clamp(p, vec2(0.5), cellPx - 0.5) / cellPx / grid;
}
` +
        sh.fragmentShader.replace("#include <map_fragment>",
          "diffuseColor *= texture2D(map, sliceUv());" + (lit ? "\n\tdiffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), whiten);" : ""));
    };
    mat.customProgramCacheKey = () => "paper-stack";
    return mat;
  }

  alloc(pivot = { x: 0, y: 0 }) {
    if (this.used >= this.capacity) throw new Error("切片实例数量超出容量");
    const n = this.info.slices, start = this.used++ * n, { cols, rows } = this.atlas;
    for (let z = 0; z < n; z++)
      this.aSlice.setXY(start + z, (z % cols) / cols, 1 - (Math.floor(z / cols) + 1) / rows);
    this.aSlice.needsUpdate = true;
    this.mesh.count = this.used * n;
    return new Stack(this, start, pivot);
  }

  /** 某一层不透明像素的重心，相对该层中心（用来自动找炮塔座圈和转轴） */
  centroid(z) {
    const { w, h } = this.info, { cols, ctx } = this.atlas;
    const d = ctx.getImageData((z % cols) * w, Math.floor(z / cols) * h, w, h).data;
    let sx = 0, sy = 0, k = 0;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        if (d[(y * w + x) * 4 + 3] > 128) { sx += x; sy += y; k++; }
    return k ? { x: sx / k - (w - 1) / 2, y: sy / k - (h - 1) / 2 } : { x: 0, y: 0 };
  }

  dispose() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.mesh.customDepthMaterial.dispose();
    this.atlas.map.dispose();
    this.mesh.dispose();
  }
}

export class Stack {
  constructor(kind, start, pivot) {
    this.kind = kind;
    this.start = start;
    this.pivot = pivot;
  }
  /** layer(z, elements)：逐层修改世界矩阵；返回 false 则隐藏这一层 */
  write(world, layer) {
    const { mesh, info } = this.kind;
    for (let z = 0; z < info.slices; z++) {
      _s.makeTranslation(-this.pivot.x, z + 0.5, -this.pivot.y);
      _m.multiplyMatrices(world, _s);
      const shown = !layer || layer(z, _m.elements) !== false;
      mesh.setMatrixAt(this.start + z, shown ? _m : HIDDEN);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  tint(color) {
    const { mesh, info } = this.kind;
    for (let z = 0; z < info.slices; z++) mesh.setColorAt(this.start + z, color);
    mesh.instanceColor.needsUpdate = true;
  }
  spin(angle) {
    const { aSpin, info } = this.kind;
    for (let z = 0; z < info.slices; z++) aSpin.setX(this.start + z, angle);
    aSpin.needsUpdate = true;
  }
}
