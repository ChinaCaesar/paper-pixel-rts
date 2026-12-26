// Morning mist lying over the river (?fx=rich): a ribbon a few pixels above the ice, flat dithered tones from two
// layers of drifting noise. The gunship's wash opens it: the way it came stays clear for a moment, with the mist
// piled up along the edges, then it flows back.
import * as THREE from "three";
import { RIVER } from "./ground";

const HALF = 165;
export const CUTS = 22;

const VERT = /* glsl */ `
varying vec2 vW;
varying float vSide;
void main() {
  vW = position.xz;
  vSide = uv.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`;
const FRAG = /* glsl */ `
varying vec2 vW;
varying float vSide;
uniform float time;
uniform float amount;
uniform vec4 press;
uniform vec4 cut[${CUTS}]; // where the ship has been: x, z, age, strength
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 w = floor(vW) + 0.5;
  float n = 0.62 * vnoise(vec2(w.x / 58.0 - time * 0.10, w.y / 30.0 - time * 0.05)) + 0.38 * vnoise(vec2(w.x / 21.0 + time * 0.16, w.y / 12.0));
  float edge = 1.0 - vSide * vSide;
  float d = smoothstep(0.34, 0.86, n) * edge;
  float open = 0.0, bank = 0.0;
  if (press.w > 0.0) {
    float q = length(w - press.xy) / (press.z * 0.8);
    open = press.w * (1.0 - smoothstep(0.55, 1.0, q));
    bank = press.w * (1.0 - smoothstep(0.0, 0.28, abs(q - 1.05)));
  }
  for (int i = 0; i < ${CUTS}; i++) {
    vec4 c = cut[i];
    if (c.w <= 0.0) continue;
    float r = 24.0 + 26.0 * c.z, q = length(w - c.xy) / r, k = c.w * clamp((2.2 - c.z) / 0.8, 0.0, 1.0);
    open = max(open, k * (1.0 - smoothstep(0.62, 1.0, q)));
    bank = max(bank, k * (1.0 - smoothstep(0.0, 0.25, abs(q - 1.08))));
  }
  d = d * (1.0 - open) + bank * (1.0 - open) * edge * 0.30 * step(0.3, n);
  vec2 b = mod(floor(vW), 2.0);
  d = d * amount + (b.x * 2.0 + b.y * 3.0 - 4.0 * b.x * b.y - 1.5) * 0.022;
  if (d < 0.14) discard;
  float a = d > 0.62 ? 0.58 : d > 0.42 ? 0.44 : d > 0.27 ? 0.29 : 0.15;
  gl_FragColor = vec4(d > 0.42 ? vec3(0.90, 0.82, 0.78) : vec3(0.74, 0.74, 0.82), a);
}
`;

export class Mist {
  readonly mesh: THREE.Mesh;
  private readonly cuts = Array.from({ length: CUTS }, () => new THREE.Vector4());
  private readonly u: Record<string, THREE.IUniform>;
  private next = 0;
  private acc = 0;

  constructor(press: THREE.Vector4) {
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    const P = RIVER.filter((_, i) => i % 4 === 0);
    P.forEach((p, i) => {
      const a = P[Math.max(0, i - 2)], b = P[Math.min(P.length - 1, i + 2)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l;
      [-1, 0, 1].forEach((s) => { pos.push(p.x + nx * HALF * s, 7, p.z + nz * HALF * s); uv.push(s, 0); });
      if (i) for (const c of [0, 1]) { const o = (i - 1) * 3 + c; idx.push(o, o + 1, o + 3, o + 1, o + 4, o + 3); }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    this.u = { time: { value: 0 }, amount: { value: 1 }, press: { value: press }, cut: { value: this.cuts } };
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1.5;
  }

  /** the ship's track through the mist */
  open(x: number, z: number, s: number, dt: number) {
    if ((this.acc -= dt) > 0) return;
    this.acc = 0.09;
    this.cuts[this.next].set(x, z, 0, s);
    this.next = (this.next + 1) % CUTS;
  }
  update(dt: number) {
    this.u.time.value += dt;
    for (const c of this.cuts) if (c.w > 0 && (c.z += dt) > 2.2) c.w = 0;
  }
}
