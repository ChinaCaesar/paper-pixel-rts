// Lightning, the glowing core and the turning fans of the classic elements: all drawn in code, one art pixel at a time.
import * as THREE from "three";
import { type Effects, type Kind, Streaks } from "../fx";
import { rng, PX } from "../util";

const C = (h: string) => new THREE.Color(h);
const CORE = C("#ffffff"), INNER = C("#a8f6ff"), OUTER = C("#1fa2f5"), RIM = C("#5a2ce0"), HOT = C("#ff9a2a");
export const ARC_SPARK: Kind = { ramp: [C("#ffffff"), C("#a8f6ff"), C("#2fc4f4"), C("#1c6fcc")], size: [3, 1], alpha: 1, drag: 1.6, gravity: -90, fade: 0.25 };
/** motes drawn into the core: they fly straight and vanish on arrival */
export const MOTE: Kind = { ramp: [C("#5a2ce0"), C("#2a9cf5"), C("#a8f6ff"), C("#ffffff")], size: [2, 2], alpha: 1, drag: 0, gravity: 0, fade: 0 };
export const AMBER_SPARK: Kind = { ramp: [C("#ffffff"), C("#ffe27a"), C("#ff9a2a")], size: [2, 1], alpha: 1, drag: 1.2, gravity: -120, fade: 0.2 };

interface Bolt { from: () => THREE.Vector3; to: () => THREE.Vector3; life: number; age: number; width: number; jag: number; seed: number }

export class Arcs {
  private bolts: Bolt[] = [];
  private readonly r = rng(4242);

  /** own line buffer, drawn over everything: lightning must never vanish behind a hull */
  private readonly lines = new Streaks(16000);

  constructor(private readonly fx: Effects, scene: THREE.Scene) {
    (this.lines.lines.material as THREE.ShaderMaterial).depthTest = false;
    this.lines.lines.renderOrder = 6;
    scene.add(this.lines.lines);
  }

  strike(from: () => THREE.Vector3, to: () => THREE.Vector3, life: number, width = 2, jag = 1) {
    this.bolts.push({ from, to, life, age: 0, width, jag, seed: Math.floor(this.r() * 1e6) });
  }
  clear() {
    this.bolts = [];
  }

  update(dt: number) {
    for (const b of this.bolts) {
      b.age += dt;
      const k = 1 - b.age / b.life;
      if (k <= 0) continue;
      // a new shape 20 times a second; a short dark blink makes it stutter like a real discharge
      const step = Math.floor(b.age * 20), r = rng(b.seed + step * 977);
      if (step > 1 && step % 4 === 3) continue;
      const a = b.from(), z = b.to(), len = a.distanceTo(z);
      const n = Math.max(4, Math.round(len / 13)), amp = Math.min(17, len * 0.09) * b.jag;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) {
        const u = i / n, env = Math.min(1, Math.min(u, 1 - u) * 5), p = a.clone().lerp(z, u);
        if (i && i < n) p.add(new THREE.Vector3((r() - 0.5) * 2 * amp * env, (r() - 0.5) * 2 * amp * env + Math.sin(u * Math.PI) * len * 0.05, (r() - 0.5) * amp * env));
        pts.push(p);
      }
      const w = b.width * (0.55 + 0.45 * k);
      if (b.width >= 2) {
        // a second strand winds around the trunk
        const twin = pts.map((p, i) => (i && i < n ? p.clone().add(new THREE.Vector3((r() - 0.5) * 26, (r() - 0.5) * 26, 0)) : p));
        this.path(twin, RIM, 1);
        this.path(twin, INNER, 0);
        this.path(pts, RIM, w + 4);
      }
      this.path(pts, OUTER, w + 2);
      this.path(pts, INNER, w * 0.6 + 0.6);
      this.path(pts, CORE, w * 0.42);
      for (let f = 0; f < b.width * 1.6; f++) { // forks, some reaching down to the snow
        const p = pts[1 + Math.floor(r() * (n - 1))], q = p.clone().add(new THREE.Vector3((r() - 0.5) * 80, (r() - 0.6) * 60, (r() - 0.5) * 50));
        q.y = Math.max(1, q.y);
        const mid = p.clone().lerp(q, 0.5).add(new THREE.Vector3((r() - 0.5) * 12, (r() - 0.5) * 12, 0));
        this.path([p, mid, q], OUTER, 0.6);
        this.path([p, mid], INNER, 0);
      }
    }
    this.bolts = this.bolts.filter((b) => b.age < b.life);
    this.lines.update(dt);
  }

  /** a polyline, thickened by copies one art pixel apart */
  private path(p: THREE.Vector3[], c: THREE.Color, half: number) {
    for (let o = -Math.floor(half); o <= half; o++)
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], flat = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
        const ox = flat ? 0 : o, oy = flat ? o * 1.41 : 0;
        this.lines.add(a.x + ox, a.y + oy, a.z, b.x + ox, b.y + oy, b.z, c);
      }
  }

  /** a level ring of light; k = 1 bright, 0 thin */
  hoop(x: number, y: number, z: number, r: number, k: number) {
    const p = Array.from({ length: 25 }, (_, i) => new THREE.Vector3(x + Math.sin(i * 0.2618) * r, y, z + Math.cos(i * 0.2618) * r));
    if (k > 0) { this.path(p, OUTER, 2); this.path(p, CORE, 0.5); } else this.path(p, OUTER, 0);
  }
  /** a thin projector ray */
  beam(ax: number, ay: number, az: number, bx: number, by: number, bz: number) {
    this.lines.add(ax, ay, az, bx, by, bz, OUTER);
  }
  /** an amber rectangle of light around a building */
  frame(x: number, y: number, z: number, yaw: number, hw: number, hl: number) {
    const s = Math.sin(yaw), c = Math.cos(yaw);
    const p = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => new THREE.Vector3(x + a * hw * c + b * hl * s, y, z - a * hw * s + b * hl * c));
    this.path(p, HOT, 2);
    this.path(p, CORE, 0);
  }

  sparks(x: number, y: number, z: number, n: number, speed = 90) {
    const r = this.r;
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, s = speed * (0.4 + r() * 0.8);
      this.fx.fx.emit(ARC_SPARK, x, y, z, Math.cos(a) * s, 20 + r() * speed, Math.sin(a) * s, 0.25 + r() * 0.35);
    }
  }
}

/** The ball of energy over the tower: three flat discs, always facing the camera. */
export class Core {
  readonly points: THREE.Points;
  private readonly size = new Float32Array(3);
  private readonly pos = new Float32Array(9);
  constructor() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1));
    g.setAttribute("aCol", new THREE.BufferAttribute(new Float32Array([0.12, 0.62, 0.92, 0.55, 0.94, 1, 1, 1, 1]), 3));
    const mat = new THREE.ShaderMaterial({
      uniforms: { px: PX },
      vertexShader: `uniform float px; attribute float aSize; attribute vec3 aCol; varying vec3 c; void main(){ c = aCol; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, floor(aSize * px + 0.5)); }`,
      fragmentShader: `varying vec3 c; void main(){ if (length(gl_PointCoord - 0.5) > 0.5) discard; gl_FragColor = vec4(c, 1.0); }`,
      depthWrite: false, transparent: true,
    });
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    this.points.visible = false;
  }
  set(x: number, y: number, z: number, r: number, t: number) {
    this.points.visible = r > 0.8;
    const f = 1 + 0.09 * Math.sin(t * 31) + 0.05 * Math.sin(t * 53);
    [r * 2 * f, r * 1.35 * f, r * 0.75].forEach((s, i) => {
      this.size[i] = Math.max(1, Math.round(s));
      this.pos.set([x, y, z], i * 3);
    });
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;
  }
}

/** Turning blades just above the still ones painted on the airship's ducts (49 px across). */
export class Fan {
  readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;
  constructor() {
    const geo = new THREE.PlaneGeometry(49, 49);
    geo.rotateX(-Math.PI / 2);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { spin: { value: 0 }, speed: { value: 1 }, dim: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform float spin, speed, dim;
        void main(){
          vec2 q = floor(vUv * 49.0) - 24.0; float r = length(q);
          if (r > 17.5 || r < 5.5) discard;
          float turn = (atan(q.y, q.x) - spin) / 6.2831853 * 5.0 + r * 0.02;
          float behind = 1.0 - fract(turn), id = mod(floor(turn), 5.0);
          float v = clamp(1.0 - behind / mix(0.45, 1.0, speed), 0.0, 1.0);
          v = floor(v * 4.0 + 0.5) / 4.0 * (id < 0.5 ? 1.2 : 0.9);
          vec3 c = mix(vec3(0.10, 0.11, 0.15), vec3(0.56, 0.58, 0.66), v);
          if (id < 0.5 && r > 14.0 && v > 0.5) c = vec3(1.0, 0.66, 0.2);
          gl_FragColor = vec4(c * dim, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.matrixAutoUpdate = false;
    this.mesh.frustumCulled = false;
  }
  set(world: THREE.Matrix4, spin: number, speed: number, dim = 1) {
    this.mesh.matrix.copy(world);
    this.mat.uniforms.spin.value = spin % (Math.PI * 2);
    this.mat.uniforms.speed.value = Math.min(1, speed);
    this.mat.uniforms.dim.value = dim;
  }
}
