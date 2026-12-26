// Volumetric pixel FX. Fire, smoke and flash particles do not draw colour
// directly: they splat soft blobs of *density* (R = heat, G = smoke, B = flash)
// into their own low-res buffer, depth-tested against the scene. The upscale
// pass then turns density into stepped palette bands with a 1px dark rim, so
// overlapping puffs merge into one hand-drawn-looking fireball or smoke column
// (the "scalar density buffer -> stepped ramp" rule from the sprite-stacking skill).
import * as THREE from "three";
import { PX } from "./util";

export interface VolProfile {
  /** values sampled evenly over the particle's life, linearly interpolated */
  heat: number[];
  smoke: number[];
  flash?: number[];
}

const VERT = /* glsl */ `
attribute float aSize;
uniform float px;
attribute vec3 aHSF;
uniform float depthBias;
varying vec3 vHSF;
varying float vSeed;
void main() {
  vSeed = float(gl_VertexID);
  vHSF = aHSF;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z -= depthBias * gl_Position.w;
  gl_PointSize = max(1.0, floor(aSize * px + 0.5));
}
`;
const FRAG = /* glsl */ `
uniform sampler2D tDepth;
uniform vec2 res;
uniform float rough;
varying vec3 vHSF;
varying float vSeed;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r2 = dot(q, q) * 4.0;
  if (r2 > 1.0) discard;
  float scene = texture2D(tDepth, gl_FragCoord.xy / res).x;
  if (gl_FragCoord.z > scene + 0.00002) discard; // hidden behind a stack
  float f = 1.0 - r2 * r2;
  vec3 c = vHSF * f;
  // rich look: every puff is torn by its own noise, so a lone one is a wisp instead of a disc
  if (rough > 0.0) c.g *= mix(1.0, smoothstep(0.22, 0.72, vnoise(gl_PointCoord * 3.6 + vec2(vSeed * 1.37, vSeed * 0.71))) * 1.3, rough);
  gl_FragColor = vec4(c, 1.0);
}
`;

function sample(arr: number[], t: number) {
  const x = Math.min(0.9999, Math.max(0, t)) * (arr.length - 1);
  const i = Math.floor(x);
  return arr[i] + (arr[Math.min(arr.length - 1, i + 1)] - arr[i]) * (x - i);
}

export class VolumeParticles {
  readonly points: THREE.Points;
  readonly scene = new THREE.Scene();
  private readonly cap: number;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly life: Float32Array;
  private readonly age: Float32Array;
  private readonly size0: Float32Array;
  private readonly size1: Float32Array;
  private readonly drag: Float32Array;
  private readonly lift: Float32Array;
  private readonly wind: Float32Array;
  private readonly prof: (VolProfile | null)[];
  private readonly hsf: Float32Array;
  private readonly size: Float32Array;
  private readonly geo = new THREE.BufferGeometry();
  private readonly mat: THREE.ShaderMaterial;
  private next = 0;
  live = 0;

  constructor(cap: number, depth: THREE.DepthTexture) {
    this.cap = cap;
    this.pos = new Float32Array(cap * 3);
    this.vel = new Float32Array(cap * 3);
    this.life = new Float32Array(cap);
    this.age = new Float32Array(cap);
    this.size0 = new Float32Array(cap);
    this.size1 = new Float32Array(cap);
    this.drag = new Float32Array(cap);
    this.lift = new Float32Array(cap);
    this.wind = new Float32Array(cap);
    this.prof = new Array(cap).fill(null);
    this.hsf = new Float32Array(cap * 3);
    this.size = new Float32Array(cap);
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aHSF", new THREE.BufferAttribute(this.hsf, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { px: PX, tDepth: { value: depth }, res: { value: new THREE.Vector2(1, 1) }, depthBias: { value: 0.004 }, rough: { value: 0 } },
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      transparent: true,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
  }

  /** 0 = round puffs (the game), 1 = torn ones */
  set rough(v: number) {
    this.mat.uniforms.rough.value = v;
  }

  setResolution(w: number, h: number) {
    (this.mat.uniforms.res.value as THREE.Vector2).set(w, h);
  }

  emit(p: VolProfile, size: [number, number], drag: number, lift: number, wind: number,
    x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, sizeMul = 1) {
    const i = this.next;
    this.next = (this.next + 1) % this.cap;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life;
    this.age[i] = 0;
    this.size0[i] = size[0] * sizeMul;
    this.size1[i] = size[1] * sizeMul;
    this.drag[i] = drag;
    this.lift[i] = lift;
    this.wind[i] = wind;
    this.prof[i] = p;
  }

  /** push smoke and fire outward from a point (rotor wash cutting through a smoke column) */
  repel(x: number, y: number, z: number, r: number, acc: number, dt: number, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz), curl = Math.min(1, v / 120) * 0.9;
    for (let i = 0; i < this.cap; i++) {
      if (!this.prof[i]) continue;
      const dx = this.pos[i * 3] - x, dy = this.pos[i * 3 + 1] - y, dz = this.pos[i * 3 + 2] - z;
      const d = Math.hypot(dx, dy, dz) || 1;
      if (d >= r) continue;
      const a = (acc * (1 - d / r) * dt) / d;
      this.vel[i * 3] += dx * a;
      this.vel[i * 3 + 1] += dy * a * 0.4;
      this.vel[i * 3 + 2] += dz * a;
      if (curl > 0) {
        // the sides of the channel roll back behind the ship
        const side = Math.sign(dx * vz - dz * vx) || 1, c = acc * (1 - d / r) * dt * curl * side;
        this.vel[i * 3] += (-dz / d) * c;
        this.vel[i * 3 + 2] += (dx / d) * c;
        this.age[i] += dt * 1.6 * (1 - d / r); // thinner where it was cut
      }
    }
  }

  clear() {
    this.age.fill(1e9);
  }
  update(dt: number) {
    let live = 0;
    for (let i = 0; i < this.cap; i++) {
      const p = this.prof[i];
      if (!p) continue;
      const t = (this.age[i] += dt) / this.life[i];
      if (t >= 1) {
        this.prof[i] = null;
        this.size[i] = 0;
        this.hsf[i * 3] = this.hsf[i * 3 + 1] = this.hsf[i * 3 + 2] = 0;
        continue;
      }
      live++;
      const f = Math.exp(-this.drag[i] * dt);
      this.vel[i * 3] = this.vel[i * 3] * f + this.wind[i] * dt;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * f + this.lift[i] * dt;
      this.vel[i * 3 + 2] *= f;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] = Math.max(0.5, this.pos[i * 3 + 1] + this.vel[i * 3 + 1] * dt);
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.hsf[i * 3] = sample(p.heat, t);
      this.hsf[i * 3 + 1] = sample(p.smoke, t);
      this.hsf[i * 3 + 2] = p.flash ? sample(p.flash, t) : 0;
      this.size[i] = Math.max(1, Math.round(this.size0[i] + (this.size1[i] - this.size0[i]) * t));
    }
    this.live = live;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aHSF.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

/** Tread marks pressed into the snow, recycled ring buffer of small quads. */
export class TrackMarks {
  readonly mesh: THREE.InstancedMesh;
  private next = 0;
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly up = new THREE.Vector3(0, 1, 0);
  constructor(private readonly cap = 5000) {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshLambertMaterial({ color: 0x8ea0bd, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }
  clear() {
    this.next = this.mesh.count = 0;
  }
  add(x: number, z: number, yaw: number, w: number, l: number) {
    this.m.compose(new THREE.Vector3(x, 0.15, z), this.q.setFromAxisAngle(this.up, yaw), new THREE.Vector3(w, 1, l));
    this.mesh.setMatrixAt(this.next, this.m);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.next = (this.next + 1) % this.cap;
    this.mesh.count = Math.min(this.cap, this.mesh.count + 1);
  }
}
