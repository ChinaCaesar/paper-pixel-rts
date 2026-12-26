// Air pushed around by engines and blasts (?fx=rich only). One list of "washes" drives everything that
// reacts to it: rings pressed into the snow, ripples on the open water, trees and windsocks (scenery.ts),
// ice floes (river.ts) and smoke (volume.ts).
import * as THREE from "three";
import { RIVER } from "./ground";
import { clamp } from "./util";

export interface Wash {
  x: number;
  z: number;
  /** reach in world px */
  r: number;
  /** 0..1 for engines, up to ~2 for blasts */
  s: number;
  /** seconds left; engine washes are re-added every step and live for that step only */
  ttl: number;
}

const N = 36; // ring packets
const W = 26; // wake samples
const D = 20; // droplet ripples
const H = 6; // mirrored lights

const VERT = /* glsl */ `
varying vec2 vW;
varying vec2 vU;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xz;
  vU = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;
// Everything is evaluated per world pixel (floor) and ends in a few flat tones with an ordered 4x4 dither, so it
// stays pixel art. Rings are small waves in a height field: a crest, then two or three weaker ones behind it. The
// slope towards or away from the low sun decides light or shade, so they read as relief instead of drawn circles.
const FRAG = /* glsl */ `
varying vec2 vW;
varying vec2 vU;
uniform vec4 src[${N}];   // x, z, age, strength
uniform vec4 par[${N}];   // speed, life, wavelength, 1 = echo off a river bank (water only)
uniform vec4 press;       // engine wash: x, z, reach, strength
uniform vec2 sun2;        // towards the sun, on the ground
uniform float time;
#ifdef WATER
uniform vec4 trail[${W}]; // wake: x, z, age, strength (newest first)
uniform vec4 drop[${D}];  // x, z, age, strength
uniform vec4 hot[${H}];   // lights mirrored in the water: x, z of the mirror image, strength, 0 = jet .. 1 = fire
#endif
const float TAU = 6.2831853;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float bayer(vec2 p) {
  vec2 a = mod(p, 2.0), b = mod(floor(p * 0.5), 2.0);
  float lo = a.x * 2.0 + a.y * 3.0 - 4.0 * a.x * a.y, hi = b.x * 2.0 + b.y * 3.0 - 4.0 * b.x * b.y;
  return (lo * 4.0 + hi + 0.5) / 16.0;
}
void main() {
#ifdef WATER
  if (vU.x < 0.075 || vU.x > 0.925) discard; // keep off the ice rims
#endif
  vec2 w = floor(vW) + 0.5;
  float by = bayer(floor(vW));
  vec2 G = vec2(0.0);
  float C = 0.0;
  for (int i = 0; i < ${N}; i++) {
    vec4 s = src[i], p = par[i];
    if (s.w <= 0.0) continue;
#ifndef WATER
    if (p.w > 0.5) continue;
#endif
    float t = s.z / p.y;
    if (t >= 1.0) continue;
    vec2 q = w - s.xy;
    float d = length(q);
    float R = 8.0 + p.x * s.z * (1.0 - 0.35 * t);
    float ph = (d - R) / (p.z * (1.0 + 0.45 * t));
    if (ph > 0.5 || ph < -3.6) continue;
    float amp = s.w * pow(1.0 - t, 1.25) * exp(ph * 0.5) * smoothstep(0.5, 0.15, ph);
    amp *= 0.78 + 0.22 * sin(atan(q.y, q.x) * 3.0 + float(i) * 2.3); // air never presses evenly
    G += q / max(d, 1.0) * sin(ph * TAU) * amp;
    C += cos(ph * TAU) * amp;
  }
  vec2 pq = w - press.xy;
  float pd = length(pq);
  float lit = dot(G, sun2) * 0.95 + C * 0.42;
#ifdef WATER
  // the hollow under the jets is choppy: short crossing waves
  if (press.w > 0.0 && pd < press.z * 0.6) {
    float k = press.w * (1.0 - pd / (press.z * 0.6));
    lit += k * 0.75 * sin(pd * 0.9 - time * 26.0) * sin(atan(pq.y, pq.x) * 9.0 + pd * 0.12 + time * 3.0);
  }
  // V wake: two foam arms opening behind the ship, a second weaker pair inside, churned water between
  float foam = 0.0;
  for (int j = 0; j < ${W - 1}; j++) {
    vec4 A = trail[j], B = trail[j + 1];
    if (A.w <= 0.0 || B.w <= 0.0) continue;
    vec2 ab = B.xy - A.xy, aw = w - A.xy;
    float L2 = dot(ab, ab);
    if (L2 < 1.0) continue;
    float u = dot(aw, ab) / L2;
    if (u < -0.02 || u > 1.02) continue;
    float v = abs(ab.x * aw.y - ab.y * aw.x) / sqrt(L2);
    float age = mix(A.z, B.z, u), k = mix(A.w, B.w, u) * clamp(1.0 - age / 1.5, 0.0, 1.0);
    float along = mix(A.y + 0.3 * A.x, B.y + 0.3 * B.x, u);
    float arm = 6.0 + 25.0 * age + sin(along * 0.31) * 1.4 * min(age * 4.0, 1.0) + sin(along * 0.13) * 1.6 * age, e = v - arm;
    float n = hash(floor(w * 0.5) + floor(age * 9.0));
    if (abs(e) < 1.1) foam = max(foam, k * 1.35);
    else if (e > -2.6 && e < 0.0) foam = max(foam, k * (0.45 + 0.5 * n));
    else if (abs(e + 6.5) < 0.8) foam = max(foam, k * 0.62);
    else if (v < 5.0 + 5.0 * age) foam = max(foam, k * 0.95 * n);
    if (e > 1.1 && e < 3.6) lit -= k * 0.7;
  }
  for (int j = 0; j < ${D}; j++) {
    vec4 s = drop[j];
    if (s.w <= 0.0) continue;
    float e = length(w - s.xy) - (1.0 + 15.0 * s.z);
    if (abs(e) < 0.7) lit += s.w * (1.0 - s.z / 0.55) * 0.9;
    else if (e > 0.7 && e < 1.7) lit -= s.w * (1.0 - s.z / 0.55) * 0.5;
  }
  // engine flames and fires mirrored in the water: a column under each light, broken up by the waves
  float mj = 0.0, mf = 0.0;
  for (int j = 0; j < ${H}; j++) {
    vec4 s = hot[j];
    if (s.z <= 0.0) continue;
    float dx = (w.x - s.x + sin(w.y * 0.45 + time * 8.0) * 2.4) / (6.0 + 5.0 * s.w), dy = (w.y - s.y) / (24.0 + 26.0 * s.w);
    float k = s.z * exp(-dx * dx - dy * dy) * (0.55 + 0.45 * sin(w.y * 1.25 - time * 11.0 + sin(w.x * 0.35 + time * 5.0) * 1.6)) + lit * 0.18 * step(0.05, s.z) * exp(-dx * dx - dy * dy);
    if (s.w > 0.5) mf = max(mf, k); else mj = max(mj, k);
  }
  if (foam > 0.72 + 0.28 * by) gl_FragColor = vec4(0.97, 0.99, 1.0, 1.0);
  else if (foam > 0.34 + 0.4 * by) gl_FragColor = vec4(0.66, 0.86, 0.92, 0.9);
  else if (mf > 0.62 + 0.2 * by) gl_FragColor = vec4(1.0, 0.86, 0.45, 1.0);
  else if (mf > 0.24 + 0.2 * by) gl_FragColor = vec4(0.95, 0.47, 0.14, 0.92);
  else if (mj > 0.62 + 0.2 * by) gl_FragColor = vec4(0.80, 1.0, 1.0, 1.0);
  else if (mj > 0.26 + 0.2 * by) gl_FragColor = vec4(0.22, 0.78, 0.96, 0.9);
  else if (lit > 0.72 + 0.3 * by) gl_FragColor = vec4(1.0, 0.95, 0.84, 0.96);   // the sun on a crest
  else if (lit > 0.42 + 0.28 * by) gl_FragColor = vec4(0.62, 0.84, 0.90, 0.9);
  else if (lit > 0.16 + 0.26 * by) gl_FragColor = vec4(0.30, 0.62, 0.74, 0.75);
  else if (lit < -0.42 - 0.3 * by) gl_FragColor = vec4(0.03, 0.15, 0.25, 0.85);
  else if (lit < -0.14 - 0.26 * by) gl_FragColor = vec4(0.05, 0.22, 0.33, 0.6);
  else discard;
#else
  // factor on what is already there (see the blending below), so shadows and tracks stay visible under the rings
  vec3 f = vec3(1.0);
  if (press.w > 0.0) {
    // snow pressed down under the ship: a shallow dish with a raised rim
    float e = (pd - press.z * 0.3) / 7.0;
    lit += dot(pq / max(pd, 1.0), -sun2) * press.w * 0.85 * exp(-e * e);
  }
  if (lit > 0.5 + 0.3 * by) f = vec3(1.36, 1.30, 1.22);
  else if (lit > 0.2 + 0.26 * by) f = vec3(1.16, 1.13, 1.09);
  else if (lit < -0.5 - 0.3 * by) f = vec3(0.60, 0.69, 0.90);
  else if (lit < -0.17 - 0.26 * by) f = vec3(0.79, 0.86, 0.98);
  // loose snow racing outwards along the ground in thin broken lines
  if (press.w > 0.0 && pd > 15.0 && pd < press.z) {
    float an = atan(pq.y, pq.x) + sin(pd * 0.06 + time * 2.0) * 0.07, nb = 84.0;
    float b = floor(an / TAU * nb), h = hash(vec2(b, 3.0));
    float off = abs(fract(an / TAU * nb) - 0.5) * TAU / nb * pd;
    float run = fract(pd * 0.017 - time * (1.5 + 0.9 * h) + h * 7.0);
    float k = press.w * (1.0 - pd / press.z) * smoothstep(15.0, 30.0, pd);
    if (off < 0.5 + 0.25 * h && run < 0.26 && hash(vec2(b, 9.0)) < 0.1 + k * 0.95) f = run > 0.17 ? vec3(1.42, 1.38, 1.34) : vec3(1.2, 1.18, 1.16);
  }
  if (f == vec3(1.0)) discard;
  gl_FragColor = vec4(f - 0.5, 0.5);
#endif
}
`;

/** Waves on the snow and on the river's open channel: rings, bank echoes, wake, droplets. */
export class WashRings {
  readonly group = new THREE.Group();
  private readonly src = Array.from({ length: N }, () => new THREE.Vector4(0, 0, 0, 0));
  private readonly par = Array.from({ length: N }, () => new THREE.Vector4(1, 1, 7, 0));
  private readonly trail = Array.from({ length: W }, () => new THREE.Vector4(0, 0, 0, 0));
  private readonly drops = Array.from({ length: D }, () => new THREE.Vector4(0, 0, 0, 0));
  private readonly hot = Array.from({ length: H }, () => new THREE.Vector4(0, 0, 0, 0));
  readonly press = new THREE.Vector4(0, 0, 1, 0);
  private wakeOf: object | null = null;
  private nextHot = 0;
  private readonly clock = { value: 0 };
  private readonly snow: THREE.Mesh;
  private readonly soon: { t: number; x: number; z: number; s: number }[] = [];
  private next = 0;
  private nextDrop = 0;
  private trailT = 0;

  /** channel: the river's water ribbon geometry (its uv.x runs across the channel); sun: direction to the sun */
  constructor(channel: THREE.BufferGeometry, sun: THREE.Vector3) {
    const sun2 = new THREE.Vector2(sun.x, sun.z).normalize();
    const uniforms = {
      src: { value: this.src }, par: { value: this.par }, press: { value: this.press }, sun2: { value: sun2 },
      time: this.clock, trail: { value: this.trail }, drop: { value: this.drops }, hot: { value: this.hot },
    };
    const plane = new THREE.PlaneGeometry(1500, 1500);
    plane.rotateX(-Math.PI / 2);
    // result = ground x (rgb + alpha): lightens and darkens the lit ground. y is below the water ribbon (0.2), so
    // the depth test keeps the snow rings off the open channel
    this.snow = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.SrcAlphaFactor,
    }));
    this.snow.position.y = 0.12;
    const rip = new THREE.Mesh(channel, new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms, defines: { WATER: "" }, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    }));
    for (const m of [this.snow, rip]) {
      m.frustumCulled = false;
      m.renderOrder = 1;
      this.group.add(m);
    }
  }

  add(x: number, z: number, strength: number, speed = 105, life = 0.95, wave = 7) {
    this.push(x, z, strength, speed, life, wave, 0);
    // on the river the ring comes back from both banks: the same wave from a point mirrored behind the bank
    const n = nearest(x, z);
    if (Math.abs(n.side) < CHANNEL)
      for (const b of [-1, 1]) {
        const off = 2 * CHANNEL * b - 2 * n.side;
        this.push(x + n.nx * off, z + n.nz * off, strength * 0.6, speed, life, wave, 1);
      }
  }
  private push(x: number, z: number, strength: number, speed: number, life: number, wave: number, echo: number) {
    this.src[this.next].set(x, z, 0, strength);
    this.par[this.next].set(speed, life, wave, echo);
    this.next = (this.next + 1) % N;
  }

  /** engine wash of this step; the strongest one is drawn */
  pressAt(x: number, z: number, r: number, s: number) {
    if (s >= this.press.w) this.press.set(x, z, r, s);
  }
  /** the ship's track over water (s 0 = over snow: the wake breaks off and fades) */
  wake(ship: object, x: number, z: number, s: number, dt: number) {
    // one ship at a time: the first one over the water keeps the wake until it has faded
    if (s > 0 && (this.wakeOf === null || this.trail.every((t) => t.w <= 0))) this.wakeOf = ship;
    if (this.wakeOf !== ship) return;
    this.trail[0].set(x, z, 0, s);
    if ((this.trailT -= dt) > 0) return;
    this.trailT = 0.055;
    for (let i = W - 1; i > 0; i--) this.trail[i].copy(this.trail[i - 1]);
  }
  /** a light above the water, for this step: height y, fire or engine jet */
  mirror(x: number, y: number, z: number, s: number, fire: boolean) {
    const h = this.hot[this.nextHot];
    this.nextHot = (this.nextHot + 1) % H;
    h.set(x, z + y, s, fire ? 1 : 0); // (seen from 45 degrees the image lies y further down the screen)
  }
  /** a droplet that will hit the water in t seconds */
  drip(t: number, x: number, z: number, s: number) {
    this.soon.push({ t, x, z, s });
  }

  update(dt: number, cx: number, cz: number) {
    this.clock.value += dt;
    this.snow.position.x = Math.round(cx);
    this.snow.position.z = Math.round(cz);
    for (const h of this.hot) h.z *= Math.exp(-dt * 14);
    this.press.w *= Math.exp(-dt * 9); // renewed every step while an engine is near the ground
    this.src.forEach((s, i) => {
      if (s.w <= 0) return;
      s.z += dt;
      if (s.z >= this.par[i].y) s.w = 0;
    });
    for (const s of this.trail) if (s.w > 0 && (s.z += dt) > 1.5) s.w = 0;
    for (const s of this.drops) if (s.w > 0 && (s.z += dt) > 0.55) s.w = 0;
    for (let i = this.soon.length - 1; i >= 0; i--) {
      const d = this.soon[i];
      if ((d.t -= dt) > 0) continue;
      this.soon.splice(i, 1);
      this.drops[this.nextDrop].set(d.x, d.z, 0, d.s);
      this.nextDrop = (this.nextDrop + 1) % D;
    }
  }
}

const CHANNEL = 33; // half-width of the open water (river.ts)
/** nearest point of the river line: signed distance from it and the direction across the river */
function nearest(x: number, z: number) {
  let best = Infinity, side = 0, nx = 1, nz = 0;
  for (let i = 0; i < RIVER.length - 1; i++) {
    const a = RIVER[i], b = RIVER[i + 1], d = Math.hypot(x - a.x, z - a.z);
    if (d >= best) continue;
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    best = d;
    nx = -(b.z - a.z) / l;
    nz = (b.x - a.x) / l;
    side = (x - a.x) * nx + (z - a.z) * nz;
  }
  if (best > 60) side = Infinity;
  return { side, nx, nz };
}

/** summed push at a point: direction x strength, fading to 0 at each wash's reach */
export function washAt(washes: Wash[], x: number, z: number, reach = 1) {
  let px = 0, pz = 0, k = 0;
  for (const w of washes) {
    const dx = x - w.x, dz = z - w.z, d = Math.hypot(dx, dz) || 1, R = w.r * reach;
    if (d >= R) continue;
    const f = w.s * clamp((1 - d / R) * 1.6, 0, 1);
    px += (dx / d) * f;
    pz += (dz / d) * f;
    k = Math.max(k, f);
  }
  return { x: px, z: pz, k };
}
