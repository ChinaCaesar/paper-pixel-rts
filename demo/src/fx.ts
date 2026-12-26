// Pixel effects, all drawn in code: square/round point particles in the
// low-res buffer (so every particle is a crisp pixel blob), scorch decals on
// the ground, and the explosion recipe from the reference clip:
// spark -> 1-2 frame white flash -> orange fireball + debris -> smoke column,
// then the wreck keeps burning.
import * as THREE from "three";
import type { PixelPipeline } from "./pipeline";
import { rng, PX } from "./util";
import { TrackMarks, VolumeParticles, type VolProfile } from "./volume";
import type { Sfx } from "./audio";
import type { Wash, WashRings } from "./wash";
import type { Rotors } from "./rotor";
import type { Mist } from "./mist";
import type { ShipKit } from "./shipkit";

const VERT = /* glsl */ `
attribute float aSize;
uniform float px;
attribute vec4 aColor;
uniform float depthBias;
varying vec4 vColor;
varying float vSize;
void main() {
  vColor = aColor;
  vSize = aSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z -= depthBias * gl_Position.w;
  gl_PointSize = max(1.0, floor(aSize * px + 0.5));
}
`;
const FRAG = /* glsl */ `
varying vec4 vColor;
varying float vSize;
void main() {
  if (vColor.a < 0.02) discard;
  // blobs of 4 px and up are round; smaller ones stay square pixels
  if (vSize >= 4.0 && length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vColor;
}
`;

export interface Kind {
  ramp: THREE.Color[];
  size: [number, number];
  alpha: number;
  drag: number;
  gravity: number; // + = rises
  wind?: number;
  fade?: number; // fraction of life spent fading out (default 0.3)
  fadeIn?: number; // fraction of life spent fading in (default 0)
  /** volumetric: splat density into the fx buffer instead of drawing colour */
  vol?: VolProfile;
}

const C = (h: string) => new THREE.Color(h);
export const FLAME: Kind = {
  ramp: [C("#ffffff"), C("#a8f4ff"), C("#3fd0f2"), C("#1f7fd6"), C("#2a4f9e")],
  size: [4, 1], alpha: 1, drag: 2.5, gravity: 0,
};
export const PUFF: Kind = { ramp: [C("#ffffff"), C("#eaf3ff"), C("#c8d8ee")], size: [3, 2], alpha: 0.85, drag: 2.2, gravity: -10 };
export const FLASH: Kind = { ramp: [C("#ffffff")], size: [30, 36], alpha: 1, drag: 0, gravity: 0, vol: { heat: [0.35, 0.2, 0], smoke: [0], flash: [1, 0.6, 0] } };
export const FIREBALL: Kind = {
  ramp: [C("#ffb020")], size: [15, 11], alpha: 1, drag: 3.2, gravity: 16,
  vol: { heat: [0.5, 0.42, 0.3, 0.18, 0.08, 0], smoke: [0, 0, 0.08, 0.22, 0.3, 0] },
};
export const FIRE: Kind = {
  ramp: [C("#ff8a1c")], size: [9, 5], alpha: 1, drag: 1.5, gravity: 34, wind: 6,
  vol: { heat: [0.6, 0.45, 0.26, 0.08], smoke: [0, 0.04, 0.1, 0.08] },
};
export const SMOKE: Kind = {
  ramp: [C("#6c6968")], size: [7, 18], alpha: 1, drag: 0.6, gravity: 20, wind: 16,
  vol: { heat: [0], smoke: [0, 0.5, 0.46, 0.3, 0] },
};
export const SNOWBURST: Kind = { ramp: [C("#ffffff"), C("#e8f1ff"), C("#c9d8ee")], size: [3, 2], alpha: 1, drag: 1.8, gravity: -140, fade: 0.3 };
export const SHOCK: Kind = { ramp: [C("#ffffff"), C("#e3eefc"), C("#bccde6")], size: [3, 4], alpha: 0.95, drag: 4.5, gravity: 4, fade: 0.5 };
export const DEBRIS: Kind = { ramp: [C("#2b2522"), C("#1c1918")], size: [2, 2], alpha: 1, drag: 0.4, gravity: -160, fade: 0.1 };
export const SPARK: Kind = { ramp: [C("#ffffff"), C("#ffe27a"), C("#ff9a2a")], size: [2, 1], alpha: 1, drag: 1.2, gravity: -60, fade: 0.2 };
export const TRACER: Kind = { ramp: [C("#fffbe8"), C("#ffd36a")], size: [3, 2], alpha: 1, drag: 0, gravity: 0, fade: 0 };
export const MISSILE_HEAD: Kind = { ramp: [C("#ffffff"), C("#ffe9a8")], size: [3, 3], alpha: 1, drag: 0, gravity: 0, fade: 0 };
export const TRAIL: Kind = {
  ramp: [C("#b9b6b4")], size: [4, 9], alpha: 1, drag: 1.4, gravity: 6, wind: 8,
  vol: { heat: [0.55, 0.08, 0, 0], smoke: [0.3, 0.42, 0.28, 0] },
};
export const MUZZLE: Kind = { ramp: [C("#ffffff"), C("#ffe07a"), C("#ff9a2a")], size: [7, 3], alpha: 1, drag: 6, gravity: 0, fade: 0.2 };

// ?fx=rich extras
export const EMBER: Kind = { ramp: [C("#fff2b0"), C("#ffb63a"), C("#ff7a22"), C("#c23a16")], size: [2, 1], alpha: 1, drag: 0.9, gravity: 26, wind: 22, fade: 0.25 };
export const SPRAY: Kind = { ramp: [C("#ffffff"), C("#c6ecf7"), C("#7fc4dc")], size: [2, 1], alpha: 0.95, drag: 1.5, gravity: -130, fade: 0.3 };
/** single grains of snow swept along the ground */
export const GRAIN: Kind = { ramp: [C("#ffffff"), C("#fbeedd"), C("#cfdcf2")], size: [1, 1], alpha: 1, drag: 1.7, gravity: -22, wind: 6, fade: 0.35 };
/** a fine haze of water under the jets */
export const MIST: Kind = { ramp: [C("#ffffff"), C("#dff3f8"), C("#a9d8e6")], size: [1, 1], alpha: 0.9, drag: 2.6, gravity: -16, wind: 10, fade: 0.5 };
/** snow shaken out of a tree: lumps that fall, dust that hangs */
export const LUMP: Kind = { ramp: [C("#ffffff"), C("#fdf1e2"), C("#d5e0f2")], size: [3, 1], alpha: 1, drag: 0.8, gravity: -120, fade: 0.15 };
export const DUST: Kind = { ramp: [C("#ffffff"), C("#f3ece8"), C("#c9d6ec")], size: [1, 1], alpha: 0.9, drag: 2.4, gravity: -18, wind: 12, fade: 0.5 };
/** flakes drawn into the fans */
export const INFLOW: Kind = { ramp: [C("#ffffff"), C("#dce8fa")], size: [1, 1], alpha: 0.95, drag: 0, gravity: 0, fade: 0 };
/** wide engine jet (drawn under FLAME's bright core) */
export const JET: Kind = { ramp: [C("#e8ffff"), C("#7fe6fb"), C("#2fb4ea"), C("#1c6fcc"), C("#243f8c")], size: [5, 2], alpha: 1, drag: 2.2, gravity: 0, fade: 0.2 };

export class Particles {
  private readonly cap: number;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly life: Float32Array;
  private readonly age: Float32Array;
  private readonly sizeMul: Float32Array;
  private readonly kind: (Kind | null)[];
  private readonly color: Float32Array;
  private readonly size: Float32Array;
  private readonly geo = new THREE.BufferGeometry();
  readonly points: THREE.Points;
  private next = 0;
  private live = 0;
  /** volumetric kinds are forwarded here */
  volume: VolumeParticles | null = null;

  /** depthBias (clip units) pulls particles toward the camera, e.g. so exhaust
   *  draws over the nozzle it leaves instead of being hidden by the duct. */
  constructor(cap = 4000, depthBias = 0) {
    this.cap = cap;
    this.pos = new Float32Array(cap * 3);
    this.vel = new Float32Array(cap * 3);
    this.life = new Float32Array(cap);
    this.age = new Float32Array(cap).fill(1e9);
    this.sizeMul = new Float32Array(cap).fill(1);
    this.kind = new Array(cap).fill(null);
    this.color = new Float32Array(cap * 4);
    this.size = new Float32Array(cap);
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aColor", new THREE.BufferAttribute(this.color, 4).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
      uniforms: { px: PX, depthBias: { value: depthBias } },
    });
    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
  }

  get count() {
    return this.live;
  }
  set bias(v: number) {
    (this.points.material as THREE.ShaderMaterial).uniforms.depthBias.value = v;
  }

  /** kinds that are not drawn (no snow in the studio) */
  banned: Set<Kind> | null = null;
  emit(k: Kind, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, sizeMul = 1) {
    if (this.banned?.has(k)) return;
    if (k.vol && this.volume)
      return this.volume.emit(k.vol, k.size, k.drag, k.gravity, k.wind ?? 0, x, y, z, vx, vy, vz, life, sizeMul);
    const i = this.next;
    this.next = (this.next + 1) % this.cap;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life;
    this.age[i] = 0;
    this.kind[i] = k;
    this.sizeMul[i] = sizeMul;
  }

  clear() {
    this.age.fill(1e9);
  }
  update(dt: number) {
    let live = 0;
    for (let i = 0; i < this.cap; i++) {
      const k = this.kind[i];
      if (!k) continue;
      const a = (this.age[i] += dt);
      const t = a / this.life[i];
      if (t >= 1) {
        this.kind[i] = null;
        this.color[i * 4 + 3] = 0;
        this.size[i] = 0;
        continue;
      }
      live++;
      const f = Math.exp(-k.drag * dt);
      this.vel[i * 3] = this.vel[i * 3] * f + (k.wind ?? 0) * dt;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * f + k.gravity * dt;
      this.vel[i * 3 + 2] *= f;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      let y = this.pos[i * 3 + 1] + this.vel[i * 3 + 1] * dt;
      if (y < 0.5) {
        y = 0.5;
        this.vel[i * 3] *= 0.5; this.vel[i * 3 + 1] = 0; this.vel[i * 3 + 2] *= 0.5;
      }
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      const c = k.ramp[Math.min(k.ramp.length - 1, Math.floor(t * k.ramp.length))];
      const fade = k.fade ?? 0.3;
      let alpha = fade > 0 && t > 1 - fade ? (1 - t) / fade : 1;
      if (k.fadeIn && t < k.fadeIn) alpha *= t / k.fadeIn;
      this.color[i * 4] = c.r; this.color[i * 4 + 1] = c.g; this.color[i * 4 + 2] = c.b;
      this.color[i * 4 + 3] = k.alpha * alpha;
      this.size[i] = Math.max(1, Math.round((k.size[0] + (k.size[1] - k.size[0]) * t) * this.sizeMul[i]));
    }
    this.live = live;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

/** Falling snow in a box that follows the camera target. */
export class Snowfall {
  readonly points: THREE.Points;
  private readonly pos: Float32Array;
  private readonly speed: Float32Array;
  private readonly n: number;
  constructor(n = 900, private readonly box = { x: 420, y: 220, z: 420 }) {
    this.n = n;
    const r = rng(11);
    this.pos = new Float32Array(n * 3);
    this.speed = new Float32Array(n);
    const color = new Float32Array(n * 4);
    const size = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      this.pos.set([(r() - 0.5) * box.x * 2, r() * box.y, (r() - 0.5) * box.z * 2], i * 3);
      this.speed[i] = 14 + r() * 16;
      color.set([1, 1, 1, 0.75 + r() * 0.25], i * 4);
      size[i] = r() < 0.15 ? 2 : 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("aColor", new THREE.BufferAttribute(color, 4));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
      uniforms: { depthBias: { value: 0 } },
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }
  update(dt: number, t: number, cx: number, cz: number, washes: Wash[] = []) {
    const { x: bx, y: by, z: bz } = this.box;
    for (let i = 0; i < this.n; i++) {
      const s = this.speed[i];
      let x = this.pos[i * 3] + (9 + Math.sin(t * 0.7 + i) * 6) * dt;
      let y = this.pos[i * 3 + 1] - s * dt;
      let z = this.pos[i * 3 + 2] + 4 * dt;
      if (y < 0) y += by;
      for (const w of washes) {
        // swept away by engines and blasts
        const dx = x - w.x, dz = z - w.z, d = Math.hypot(dx, dz) || 1;
        if (d > w.r * 1.3 || y > 90) continue;
        const f = w.s * (1 - d / (w.r * 1.3)) * 190 * dt;
        x += (dx / d) * f;
        z += (dz / d) * f;
        y += f * 0.25;
      }
      x = cx + ((((x - cx + bx) % (2 * bx)) + 2 * bx) % (2 * bx)) - bx;
      z = cz + ((((z - cz + bz) % (2 * bz)) + 2 * bz) % (2 * bz)) - bz;
      this.pos[i * 3] = x;
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] = z;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/** Scorch marks: pixel-art burn decals lying on the snow, recycled ring buffer. */
export class Scorches {
  readonly mesh: THREE.InstancedMesh;
  private next = 0;
  private readonly cap: number;
  constructor(cap = 80) {
    this.cap = cap;
    const S = 40;
    const cv = document.createElement("canvas");
    cv.width = cv.height = S;
    const g = cv.getContext("2d")!;
    const img = g.createImageData(S, S);
    const r = rng(5);
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const lobes = Array.from({ length: 7 }, () => ({ a: r() * Math.PI * 2, s: 0.15 + r() * 0.25 }));
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++) {
        const dx = (x - S / 2 + 0.5) / (S / 2), dy = (y - S / 2 + 0.5) / (S / 2);
        const ang = Math.atan2(dy, dx);
        let rad = 0.62;
        for (const l of lobes) rad += l.s * Math.max(0, Math.cos(ang - l.a)) ** 6;
        const d = Math.hypot(dx, dy) / rad;
        const th = bayer[(y % 4) * 4 + (x % 4)] / 16;
        if (d > 1 - 0.25 * th) continue;
        const i = (y * S + x) * 4;
        const core = d < 0.45, mid = d < 0.75;
        const col = core ? [28, 24, 24] : mid ? [52, 44, 42] : [92, 86, 92];
        img.data.set([...col, 255], i);
      }
    g.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(cv);
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.colorSpace = THREE.NoColorSpace;
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }
  clear() {
    this.next = this.mesh.count = 0;
  }
  add(x: number, z: number, size: number) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, 0.25, z),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI * 2),
      new THREE.Vector3(size, 1, size * (0.85 + Math.random() * 0.3)),
    );
    this.mesh.setMatrixAt(this.next, m);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.next = (this.next + 1) % this.cap;
    this.mesh.count = Math.min(this.cap, this.mesh.count + 1);
  }
}

/** Bright 1-art-pixel line segments: shell tracers, muzzle jets, hit rays.
 *  Each line can live for one frame (projectile streaks, re-added every frame)
 *  or fade out over a short life (muzzle jets). Drawn after particles. */
export class Streaks {
  readonly lines: THREE.LineSegments;
  private readonly cap: number;
  private readonly pos: Float32Array;
  private readonly col: Float32Array;
  private items: { a: number[]; b: number[]; ca: THREE.Color; cb: THREE.Color; life: number; age: number }[] = [];
  constructor(cap = 1200) {
    this.cap = cap;
    this.pos = new Float32Array(cap * 6);
    this.col = new Float32Array(cap * 8);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("color", new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      vertexShader: `attribute vec4 color; varying vec4 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z -= 0.01 * gl_Position.w; }`,
      fragmentShader: `varying vec4 vC; void main(){ if (vC.a < 0.05) discard; gl_FragColor = vC; }`,
      transparent: true, depthWrite: false,
    });
    this.lines = new THREE.LineSegments(geo, mat);
    this.lines.frustumCulled = false;
    this.lines.renderOrder = 4;
  }
  /** a segment a->b; life 0 = this frame only */
  add(ax: number, ay: number, az: number, bx: number, by: number, bz: number, ca: THREE.Color, cb = ca, life = 0) {
    if (this.items.length < this.cap) this.items.push({ a: [ax, ay, az], b: [bx, by, bz], ca, cb, life, age: 0 });
  }
  /** thick line: the segment plus a copy one art pixel lower (reads as 2 px) */
  thick(ax: number, ay: number, az: number, bx: number, by: number, bz: number, ca: THREE.Color, cb = ca, life = 0, px = 1.4) {
    this.add(ax, ay, az, bx, by, bz, ca, cb, life);
    this.add(ax, ay - px, az, bx, by - px, bz, ca, cb, life);
    this.add(ax + px, ay, az, bx + px, by, bz, ca, cb, life);
  }
  update(dt: number) {
    let n = 0;
    for (const it of this.items) {
      const f = it.life > 0 ? 1 - it.age / it.life : 1;
      this.pos.set(it.a, n * 6);
      this.pos.set(it.b, n * 6 + 3);
      this.col.set([it.ca.r, it.ca.g, it.ca.b, f, it.cb.r, it.cb.g, it.cb.b, f], n * 8);
      n++;
      it.age += dt;
    }
    this.items = this.items.filter((it) => it.life > 0 && it.age < it.life);
    this.lines.geometry.setDrawRange(0, n * 2);
    this.lines.geometry.attributes.position.needsUpdate = true;
    this.lines.geometry.attributes.color.needsUpdate = true;
  }
}

/** team weapon colours: tracer core / tail, impact sparks */
export const TEAM_FX = {
  ally: { core: C("#fffbe0"), tail: C("#ffb02a"), hot: C("#ffd25a"), spark: [C("#ffffff"), C("#ffe27a"), C("#ff9a2a")] },
  enemy: { core: C("#fff0e8"), tail: C("#ff3a2a"), hot: C("#ff6a4a"), spark: [C("#ffffff"), C("#ff9a7a"), C("#ff3a2a")] },
};
export const HIT_RING_ALLY: Kind = { ramp: TEAM_FX.ally.spark, size: [2, 1], alpha: 1, drag: 7, gravity: 0, fade: 0.4 };
export const HIT_RING_ENEMY: Kind = { ramp: TEAM_FX.enemy.spark, size: [2, 1], alpha: 1, drag: 7, gravity: 0, fade: 0.4 };
export const SHELL_HEAD_ALLY: Kind = { ramp: [C("#fffef0")], size: [5, 5], alpha: 1, drag: 0, gravity: 0, fade: 0 };
export const SHELL_HEAD_ENEMY: Kind = { ramp: [C("#fff0ea")], size: [5, 5], alpha: 1, drag: 0, gravity: 0, fade: 0 };
export const GLINT: Kind = { ramp: [C("#ffffff"), C("#fff4c0")], size: [6, 2], alpha: 1, drag: 0, gravity: 0, fade: 0.5 };

/** whatever plays the sounds */
export interface SoundOut {
  listener: { x: number; z: number };
  play(kind: Sfx, x?: number, z?: number, size?: number): void;
}

interface Glow {
  light: THREE.PointLight;
  t: number;
  dur: number;
  peak: number;
  owner: object | null;
}

/** Effect recipes shared by all weapons. */
export class Effects {
  readonly fx = new Particles(7000, 0.004);
  readonly flames = new Particles(2000, 0.012);
  readonly scorch = new Scorches();
  readonly tracks = new TrackMarks();
  readonly streaks = new Streaks();
  audio: SoundOut | null = null;
  sfx(kind: Sfx, x?: number, z?: number, size = 1) {
    this.audio?.play(kind, x, z, size);
  }
  readonly volume: VolumeParticles;
  shake = 0;
  /** ?fx=rich: bigger fires, wash rings, moving scenery. Extras draw from their own random sequence (r2),
   *  so a seeded battle plays out exactly the same with and without them. */
  rich = false;
  /** film staging: hold fire, smoke and particles still */
  frozen = false;
  rings: WashRings | null = null;
  rotors: Rotors | null = null;
  mist: Mist | null = null;
  kit: ShipKit | null = null;
  /** extra lights for fires and blasts in the rich look: far reach, so the snow around lights up */
  private readonly fires: { light: THREE.PointLight; t: number; dur: number; peak: number }[] = [];
  washes: Wash[] = [];
  readonly r2 = rng(97);
  private burners: { x: number; y: number; z: number; until: number; size: number; acc: number; acc2: number; light: Glow | null }[] = [];
  private readonly glows: Glow[] = [];
  private clock = 0;

  constructor(scene: THREE.Scene, pipe: PixelPipeline) {
    scene.add(this.fx.points, this.flames.points, this.scorch.mesh, this.tracks.mesh, this.streaks.lines);
    this.volume = new VolumeParticles(6000, pipe.target.depthTexture!);
    this.volume.setResolution(pipe.width, pipe.height);
    pipe.onResize = (w, h) => this.volume.setResolution(w, h);
    this.fx.volume = this.volume;
    // a fixed pool of point lights (fixed count keeps shaders from recompiling)
    for (let i = 0; i < 6; i++) {
      const l = new THREE.PointLight(0xff9a40, 0, 150, 0);
      scene.add(l);
      this.glows.push({ light: l, t: 0, dur: 0, peak: 0, owner: null });
    }
  }

  /** the density-buffer scene, rendered by the pipeline */
  get fxScene() {
    return this.volume.scene;
  }

  /** short orange light burst (explosions, muzzle) */
  glow(x: number, y: number, z: number, peak: number, dur: number, range = 150, color = 0xffa048) {
    const g = this.glows.filter((g) => !g.owner).sort((a, b) => a.light.intensity - b.light.intensity)[0];
    if (!g) return;
    g.light.position.set(x, y, z);
    g.light.distance = range;
    g.light.color.setHex(color);
    // (over the bright morning snow the full strength burns everything out to white)
    Object.assign(g, { t: 0, dur, peak: this.rich ? peak * 0.34 : peak });
  }

  /** snow falling out of a tree that is being shaken; dx, dz = where the wind blows it */
  shed(x: number, y: number, z: number, dx: number, dz: number, n: number) {
    const r = this.r2;
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, q = r() * 9;
      if (r() < 0.3) this.fx.emit(LUMP, x + Math.cos(a) * q, y - r() * y * 0.5, z + Math.sin(a) * q + 3, dx * 30 + (r() - 0.5) * 14, 4 + r() * 14, dz * 30 + (r() - 0.5) * 14, 0.5 + r() * 0.5, 0.7 + r() * 0.4);
      else this.fx.emit(DUST, x + Math.cos(a) * q, y - r() * y * 0.6, z + Math.sin(a) * q + 3, dx * 70 + (r() - 0.5) * 24, r() * 16, dz * 70 + (r() - 0.5) * 24, 0.6 + r() * 0.9);
    }
  }
  addFireLights(scene: THREE.Scene) {
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xff7a2a, 0, 260, 0);
      scene.add(light);
      this.fires.push({ light, t: 0, dur: 0, peak: 0 });
    }
  }
  /** a blast lighting up the snow: full for a moment, then a flickering decay */
  private flare(x: number, y: number, z: number, peak: number, dur: number, range: number) {
    const f = [...this.fires].sort((a, b) => a.light.intensity - b.light.intensity)[0];
    if (!f) return;
    f.light.position.set(x, y, z);
    f.light.distance = range;
    Object.assign(f, { t: 0, dur, peak });
  }

  /** tread mark under a moving tank */
  track(x: number, z: number, yaw: number) {
    this.tracks.add(x, z, yaw, 7, 5);
  }

  muzzle(x: number, y: number, z: number, dx: number, dz: number, sound: Sfx = "cannon", team: "ally" | "enemy" = "ally", big = 1) {
    this.sfx(sound, x, z);
    const tc = TEAM_FX[team];
    // muzzle jet: a bright tongue of fire along the barrel plus two side flares
    const L = 16 * big, px = -dz, pz = dx;
    this.streaks.thick(x, y, z, x + dx * L, y, z + dz * L, tc.core, tc.tail, 0.07);
    for (const sd of [-1, 1])
      this.streaks.add(x + dx * 2, y, z + dz * 2, x + dx * 6 + px * sd * 7 * big, y, z + dz * 6 + pz * sd * 7 * big, tc.core, tc.tail, 0.05);
    this.fx.emit(GLINT, x + dx * 3, y, z + dz * 3, 0, 0, 0, 0.06, big);
    this.fx.emit(FLASH, x + dx * 4, y, z + dz * 4, 0, 0, 0, 0.04, 0.32 * big);
    for (let i = 0; i < 5; i++)
      this.fx.emit(MUZZLE, x, y, z, dx * (40 + Math.random() * 60), Math.random() * 10, dz * (40 + Math.random() * 60), 0.08 + Math.random() * 0.06);
    for (let i = 0; i < 4; i++)
      this.fx.emit(SMOKE, x, y, z, dx * 20 + (Math.random() - 0.5) * 10, 6, dz * 20 + (Math.random() - 0.5) * 10, 0.6 + Math.random() * 0.4, 0.5);
    this.glow(x, y + 4, z, 1.1 * Math.PI * 0.6, 0.09, 70, 0xffd070);
  }

  /** Readable hit: a flat ring of team-coloured sparks, a radial burst of short
   *  rays and a white glint, on top of the explosion. */
  hit(x: number, y: number, z: number, team: "ally" | "enemy", size = 1) {
    const tc = TEAM_FX[team], k = team === "ally" ? HIT_RING_ALLY : HIT_RING_ENEMY;
    const n = Math.round(14 * size);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = 120 * Math.sqrt(size);
      this.fx.emit(k, x, y, z, Math.cos(a) * s, 0, Math.sin(a) * s * 0.8, 0.22);
    }
    const r = 5 + Math.random() * 3;
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2, l = (10 + Math.random() * 10) * size;
      this.streaks.add(x + Math.cos(a) * r * 0.4, y + 2, z + Math.sin(a) * r * 0.4, x + Math.cos(a) * l, y + 2 + Math.random() * 8 * size, z + Math.sin(a) * l * 0.8, tc.core, tc.tail, 0.09);
    }
    this.fx.emit(GLINT, x, y + 3, z, 0, 0, 0, 0.08, 1.4 * size);
  }

  /** Small hit: sparks only (shell glancing off a target). */
  spark(x: number, y: number, z: number, sound = false) {
    if (sound) this.sfx("clank", x, z);
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 90;
      this.fx.emit(SPARK, x, y, z, Math.cos(a) * s, 30 + Math.random() * 60, Math.sin(a) * s, 0.2 + Math.random() * 0.25);
    }
    this.fx.emit(MUZZLE, x, y, z, 0, 0, 0, 0.08, 1.2);
  }

  /** Explosion: flash, fireball, debris, smoke column, optional scorch. size ~1 for a shell, 2-3 for a kill. */
  explode(x: number, y: number, z: number, size: number, ground = y < 8) {
    this.sfx(size >= 2 ? "bigboom" : "boom", x, z, size);
    // shake by distance from the camera centre (far fights barely move the view)
    const l = this.audio?.listener, d = l ? Math.hypot(x - l.x, z - l.z) : 0;
    this.shake = Math.max(this.shake, 0.7 * size * Math.max(0, 1 - d / 700));
    if (size >= 2) this.dustRing(x, z, size * 0.5);
    // smoke first in buffer order so the fireball and flash draw over it
    for (let i = 0; i < 10 * size; i++)
      this.fx.emit(SMOKE, x + (Math.random() - 0.5) * 10 * size, y + 6 + Math.random() * 8, z - 2 + (Math.random() - 0.5) * 8 * size,
        (Math.random() - 0.5) * 14, 10 + Math.random() * 20, (Math.random() - 0.5) * 10, 1.6 + Math.random() * 1.6 * size, 0.8 + 0.4 * size);
    for (let i = 0; i < 10 * size; i++) {
      const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 90;
      this.fx.emit(DEBRIS, x, y + 4, z, Math.cos(a) * s, 60 + Math.random() * 110, Math.sin(a) * s, 0.6 + Math.random() * 0.6);
    }
    const n = Math.round(8 * size * size + 8);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (20 + Math.random() * 55) * Math.sqrt(size);
      this.fx.emit(FIREBALL, x + Math.cos(a) * 3 * size, y + 2 + Math.random() * 4 * size, z + Math.sin(a) * 3 * size,
        Math.cos(a) * s, 10 + Math.random() * 40 * size, Math.sin(a) * s, 0.35 + Math.random() * 0.35 * size, 0.6 + 0.4 * size);
    }
    for (let i = 0; i < 6 * size; i++) this.spark(x, y + 3, z);
    this.fx.emit(FLASH, x, y + 2, z, 0, 0, 0, 0.05 + 0.02 * size, 0.45 + 0.35 * size);
    this.glow(x, y + 12, z, (1 + size * 0.55) * Math.PI * 0.6, 0.25 + 0.2 * size, 90 + 45 * size);
    if (ground) {
      this.scorch.add(x, z, 14 + 12 * size + Math.random() * 8);
      // snow thrown up in a ring around a ground hit
      for (let i = 0; i < 26 * size; i++) {
        const a = Math.random() * Math.PI * 2, s = (50 + Math.random() * 80) * Math.sqrt(size);
        this.fx.emit(SNOWBURST, x + Math.cos(a) * 4, 2, z + Math.sin(a) * 4, Math.cos(a) * s, 40 + Math.random() * 90, Math.sin(a) * s * 0.9, 0.5 + Math.random() * 0.6);
      }
    }
    if (this.rich && size >= 1.8) this.bloom(x, y, z, size);
  }

  /** engine wash for this step: everything light nearby is pushed away */
  wash(x: number, z: number, r: number, s: number) {
    this.washes.push({ x, z, r, s, ttl: 0 });
  }
  /** a short shove of air (blasts) */
  gust(x: number, z: number, r: number, s: number, ttl: number) {
    if (this.rich) this.washes.push({ x, z, r, s, ttl });
  }
  /** start of a step: drop finished washes */
  tickWash(dt: number) {
    this.washes = this.washes.filter((w) => (w.ttl -= dt) > 0);
  }

  /** the rich part of a kill: fire rolling upwards, embers, a dark stalk of smoke, a ring over the snow */
  private bloom(x: number, y: number, z: number, size: number) {
    const r = this.r2;
    for (let i = 0; i < 7 * size; i++)
      this.fx.emit(SMOKE, x + (r() - 0.5) * 9 * size, y + 10 + r() * 14, z - 3 + (r() - 0.5) * 6 * size, (r() - 0.5) * 16, 34 + r() * 46, (r() - 0.5) * 10, 1.8 + r() * 1.7, 0.8 + 0.35 * size);
    for (let i = 0; i < 12 * size; i++) {
      const a = r() * Math.PI * 2, s = r() * 26 * Math.sqrt(size);
      this.fx.emit(FIREBALL, x + Math.cos(a) * 4 * size, y + 4 + r() * 8 * size, z + Math.sin(a) * 3 * size,
        Math.cos(a) * s, 50 + r() * 62 * Math.sqrt(size), Math.sin(a) * s, 0.45 + r() * 0.5, 0.65 + 0.38 * size);
    }
    for (let i = 0; i < 15 * size; i++) {
      const a = r() * Math.PI * 2, s = 20 + r() * 70;
      this.fx.emit(EMBER, x, y + 8, z, Math.cos(a) * s, 50 + r() * 90, Math.sin(a) * s, 1 + r() * 1.4);
    }
    this.rings?.add(x, z, 1.7, 150 + 26 * size, 0.8 + 0.14 * size, 9);
    this.flare(x, 58, z, 0.42 * size, 0.7 + 0.35 * size, 190 + 60 * size);
    this.gust(x, z, 70 + 28 * size, 1.1, 0.12);
  }

  /** expanding ring of snow along the ground (kills, landings) */
  dustRing(x: number, z: number, size = 1) {
    const n = Math.round(36 * size + 10);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.1, s = (120 + Math.random() * 60) * Math.sqrt(size);
      this.fx.emit(SHOCK, x + Math.cos(a) * 6, 1.5, z + Math.sin(a) * 5, Math.cos(a) * s, 6 + Math.random() * 10, Math.sin(a) * s * 0.85, 0.45 + Math.random() * 0.25);
    }
  }

  /** muzzle blast pressing snow off the ground in front of the barrel */
  blastDust(x: number, z: number, dx: number, dz: number) {
    for (let i = 0; i < 10; i++) {
      const a = Math.atan2(dz, dx) + (Math.random() - 0.5) * 1.6, s = 50 + Math.random() * 70;
      this.fx.emit(SHOCK, x + dx * 6, 1.5, z + dz * 6, Math.cos(a) * s, 4 + Math.random() * 12, Math.sin(a) * s, 0.3 + Math.random() * 0.2);
    }
  }

  /** dark diesel puff */
  exhaust(x: number, y: number, z: number) {
    this.fx.emit(SMOKE, x, y, z, (Math.random() - 0.5) * 6, 14, (Math.random() - 0.5) * 6, 0.9 + Math.random() * 0.5, 0.45);
  }

  /** snow kicked up by treads */
  puff(x: number, z: number) {
    this.fx.emit(PUFF, x, 2, z, (Math.random() - 0.5) * 20, 8 + Math.random() * 10, (Math.random() - 0.5) * 20, 0.4 + Math.random() * 0.4);
  }

  /** thin smoke from a damaged unit */
  smokeWisp(x: number, y: number, z: number, size = 0.85) {
    this.fx.emit(SMOKE, x + (Math.random() - 0.5) * 8, y, z + (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, 10 + Math.random() * 8, (Math.random() - 0.5) * 4, 1.2 + Math.random(), size);
  }

  /** Keep a spot burning (wreck fire + smoke column). */
  burn(x: number, y: number, z: number, seconds: number, size = 1) {
    const b = { x, y, z, until: seconds, size, acc: 0, acc2: 0, light: null as Glow | null };
    // long fires borrow a light from the pool if one is free (keep 2 for blasts)
    const free = this.glows.filter((g) => !g.owner && g.light.intensity < 0.01);
    if (free.length > 2) {
      b.light = free[0];
      b.light.owner = b;
      b.light.light.position.set(x, y + 10, z);
      b.light.light.distance = 85 * Math.sqrt(size);
      b.light.light.color.setHex(0xff8a30);
    }
    this.burners.push(b);
  }

  /** put out everything that is still burning (a new scene starts) */
  clearFires() {
    for (const b of this.burners) b.until = 0;
    for (const b of this.burners) if (b.light) { b.light.owner = null; b.light.light.intensity = 0; }
    this.burners = [];
  }

  /** fresh snow, clear air: nothing of the last scene is left */
  sweep() {
    this.clearFires();
    for (const p of [this.fx, this.flames, this.volume, this.scorch, this.tracks]) p.clear();
    for (const g of this.glows) g.t = g.dur;
    this.shake = 0;
  }

  update(dt: number) {
    if (this.frozen) return;
    const r = this.r2;
    if (this.rich) {
      for (const b of this.burners) {
        // taller flames, a steady dark column and embers drifting off
        const hot = Math.min(1, b.until / 6);
        b.acc2 += dt * 38 * b.size;
        while (b.acc2 > 1) {
          b.acc2 -= 1;
          const jx = (r() - 0.5) * 8 * b.size, jz = (r() - 0.5) * 6 * b.size;
          if (r() < 0.7 * hot) this.fx.emit(FIRE, b.x + jx, b.y + r() * 5, b.z + jz, (r() - 0.5) * 7, 24 + r() * 26, (r() - 0.5) * 5, 0.5 + r() * 0.45, 0.85 + 0.35 * b.size);
          if (r() < 0.3) this.fx.emit(SMOKE, b.x + jx * 0.6, b.y + 20 + r() * 8, b.z - 3 + jz * 0.5, (r() - 0.5) * 6, 26 + r() * 16, (r() - 0.5) * 4, 2.4 + r() * 1.8, 0.9 + 0.35 * b.size);
          if (r() < 0.14 * hot) this.fx.emit(EMBER, b.x + jx, b.y + 10, b.z + jz, (r() - 0.5) * 26, 30 + r() * 40, (r() - 0.5) * 18, 0.9 + r() * 1.3);
        }
      }
      const l = this.audio?.listener;
      this.rings?.update(dt, l?.x ?? 0, l?.z ?? 0);
      this.mist?.update(dt);
      for (const f of this.fires) {
        f.t += dt;
        const u = f.dur > 0 ? f.t / f.dur : 1;
        if (u < 1) this.rings?.mirror(f.light.position.x, 20, f.light.position.z, (1 - u) * 1.2, true);
        f.light.intensity = u < 1 ? f.peak * (1 - u) ** 1.6 * (u < 0.12 ? 1 : 0.86 + 0.14 * Math.sin(f.t * 47)) : 0;
      }
    }
    for (const b of this.burners) {
      b.until -= dt;
      const hot = Math.min(1, b.until / 6); // fire dies down, smoke lingers
      b.acc += dt * 40 * b.size;
      while (b.acc > 1) {
        b.acc -= 1;
        const jx = (Math.random() - 0.5) * 10 * b.size, jz = (Math.random() - 0.5) * 8 * b.size;
        if (Math.random() < 0.55 * hot + 0.1)
          this.fx.emit(FIRE, b.x + jx, b.y + Math.random() * 3, b.z + jz, (Math.random() - 0.5) * 8, 8 + Math.random() * 14, (Math.random() - 0.5) * 6, 0.35 + Math.random() * 0.4, 0.7 + 0.3 * b.size);
        if (Math.random() < 0.35)
          this.fx.emit(SMOKE, b.x + jx * 0.5, b.y + 8 + Math.random() * 6, b.z + jz * 0.5, (Math.random() - 0.5) * 6, 12 + Math.random() * 10, (Math.random() - 0.5) * 4, 2.2 + Math.random() * 2, 0.8 + 0.3 * b.size);
      }
    }
    for (const b of this.burners) {
      if (!b.light) continue;
      const hot = Math.min(1, b.until / 6);
      b.light.light.intensity = hot * (0.55 + Math.sin(this.clock * 23 + b.x) * 0.12 + Math.random() * 0.12) * Math.sqrt(b.size);
      if (this.rich) {
        // higher and wider than in the game: the snow and the hulls around a fire glow and flicker
        b.light.light.intensity *= 1.7;
        b.light.light.position.y = b.y + 30;
        b.light.light.distance = 150 * Math.sqrt(b.size);
      }
      if (b.until <= 0) {
        b.light.owner = null;
        b.light.light.intensity = 0;
      }
    }
    this.burners = this.burners.filter((b) => b.until > 0);
    this.clock += dt;
    for (const g of this.glows) {
      if (g.owner) continue;
      g.t += dt;
      g.light.intensity = g.dur > 0 && g.t < g.dur ? g.peak * (1 - g.t / g.dur) ** 2 : 0;
    }
    this.shake = Math.max(0, this.shake - dt * 3);
    this.fx.update(dt);
    this.flames.update(dt);
    this.streaks.update(dt);
    this.volume.update(dt);
  }
}
