// Light for the arc tower: stepped halos, a pillar of light, and an energy grid that runs over the snow in rings.
// Everything is quantised to art pixels and a few brightness steps, so it stays pixel art while it glows.
import * as THREE from "three";
import { PX } from "../util";

/** round glows, added on top of the picture */
export class Halos {
  readonly points: THREE.Points;
  private readonly cap = 96;
  private readonly pos = new Float32Array(this.cap * 3);
  private readonly col = new Float32Array(this.cap * 3);
  private readonly size = new Float32Array(this.cap);
  private n = 0;
  private fading: { x: number; y: number; z: number; r: number; c: THREE.Color; k: number; t: number; dur: number }[] = [];
  constructor() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute("aCol", new THREE.BufferAttribute(this.col, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { px: PX },
      vertexShader: `uniform float px; attribute vec3 aCol; attribute float aSize; varying vec3 c; varying float s; void main(){ c = aCol; s = max(1.0, floor(aSize * px + 0.5)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, floor(aSize * px + 0.5)); }`,
      fragmentShader: `varying vec3 c; varying float s; void main(){
        vec2 q = (floor(gl_PointCoord * s) + 0.5) / s - 0.5;
        float v = max(0.0, 1.0 - length(q) * 2.0); v *= v;
        float d = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
        v = floor(v * 7.0 + d * 0.8) / 7.0;
        if (v <= 0.0) discard;
        gl_FragColor = vec4(c * v, 1.0); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }
  /** this frame only */
  add(x: number, y: number, z: number, r: number, c: THREE.Color, k = 1) {
    if (this.n >= this.cap || r < 1 || k <= 0.01) return;
    const i = this.n++;
    this.pos.set([x, y, z], i * 3);
    this.col.set([c.r * k, c.g * k, c.b * k], i * 3);
    this.size[i] = Math.round(r) * 2;
  }
  /** a glow that dies away */
  burst(x: number, y: number, z: number, r: number, c: THREE.Color, k: number, dur: number) {
    this.fading.push({ x, y, z, r, c, k, t: 0, dur });
  }
  clear() {
    this.fading = [];
    this.n = 0;
  }
  /** after everything has been added */
  flush(dt: number) {
    for (const f of this.fading) {
      f.t += dt;
      const u = 1 - f.t / f.dur;
      if (u > 0) this.add(f.x, f.y, f.z, f.r * (0.7 + 0.3 * u), f.c, f.k * u * u);
    }
    this.fading = this.fading.filter((f) => f.t < f.dur);
    const g = this.points.geometry;
    for (const a of ["position", "aCol", "aSize"]) g.attributes[a].needsUpdate = true;
    g.setDrawRange(0, this.n);
    this.n = 0;
  }
}

const PULSES = 6;
/** hexagon grid lit by rings that run outwards, plus a crackling patch around a charging tower */
export class EnergyGround {
  readonly mesh: THREE.Mesh;
  private readonly u: Record<string, THREE.IUniform>;
  private readonly list: { x: number; z: number; t: number; dur: number; r: number; k: number; warm: number }[] = [];
  constructor(cx: number, cz: number) {
    const W = 1100, H = 900;
    this.u = {
      pulse: { value: Array.from({ length: PULSES }, () => new THREE.Vector4()) },
      tone: { value: new Float32Array(PULSES) },
      patch_: { value: new THREE.Vector4() },
      time: { value: 0 },
    };
    const geo = new THREE.PlaneGeometry(W, H);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `varying vec2 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }`,
      fragmentShader: `varying vec2 w; uniform vec4 pulse[${PULSES}]; uniform float tone[${PULSES}]; uniform vec4 patch_; uniform float time;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        // distance to the nearest edge of a hexagon grid (x) and the cell id (yz)
        vec3 hex(vec2 p){
          const vec2 s = vec2(1.0, 1.7320508);
          vec4 c = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
          vec4 h = vec4(p - c.xy * s, p - (c.zw + 0.5) * s);
          vec3 r = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec3(h.xy, 0.0) : vec3(h.zw, 1.0);
          vec2 id = r.z < 0.5 ? c.xy : c.zw + 0.5;
          vec2 a = abs(r.xy);
          return vec3(0.5 - max(dot(a, s * 0.5), a.x), id);
        }
        void main(){
          vec2 p = floor(w) + 0.5;
          vec3 h = hex(p / 24.0);
          float line = step(h.x, 0.045);
          vec3 c = vec3(0.0);
          for (int i = 0; i < ${PULSES}; i++) {
            if (pulse[i].w <= 0.0) continue;
            float d = length(p - pulse[i].xy) - pulse[i].z;
            float edge = step(abs(d), 1.6), trail = d < 0.0 ? max(0.0, 1.0 + d / 80.0) : 0.0;
            float v = edge + trail * (line * 0.4);
            c += mix(vec3(0.16, 0.72, 1.0), vec3(1.0, 0.55, 0.16), tone[i]) * v * pulse[i].w;
          }
          float r = length(p - patch_.xy);
          if (patch_.w > 0.0 && r < patch_.z) {
            float f = 1.0 - r / patch_.z;
            float on = step(0.45, hash(h.yz + floor(time * 14.0)) * (0.5 + f)); // cells flicker, busier near the tower
            c += vec3(0.15, 0.62, 1.0) * line * on * f * patch_.w * 0.8;
          }
          c = floor(c * 6.0 + 0.5) / 6.0;
          if (max(c.r, max(c.g, c.b)) < 0.05) discard;
          gl_FragColor = vec4(c, 1.0);
        }`,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    }));
    this.mesh.position.set(cx, 0.9, cz);
    this.mesh.renderOrder = 1;
  }
  /** a ring running out over the snow; warm = 1 is amber, 0 blue */
  ring(x: number, z: number, r: number, dur: number, k = 1, warm = 0) {
    if (this.list.length >= PULSES) this.list.shift();
    this.list.push({ x, z, t: 0, dur, r, k, warm });
  }
  patch(x: number, z: number, r: number, k: number) {
    (this.u.patch_.value as THREE.Vector4).set(x, z, r, k);
  }
  clear() {
    this.list.length = 0;
    this.patch(0, 0, 0, 0);
  }
  update(dt: number) {
    this.u.time.value += dt;
    for (const p of this.list) p.t += dt;
    for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i].t >= this.list[i].dur) this.list.splice(i, 1);
    for (let i = 0; i < PULSES; i++) {
      const p = this.list[i], v = (this.u.pulse.value as THREE.Vector4[])[i];
      if (!p) { v.set(0, 0, 0, 0); continue; }
      const u = p.t / p.dur;
      v.set(p.x, p.z, p.r * (1 - (1 - u) ** 2.4), p.k * (1 - u) ** 1.2);
      (this.u.tone.value as Float32Array)[i] = p.warm;
    }
  }
}

/** a pillar of light standing on a point */
export class Beam {
  readonly mesh: THREE.Mesh;
  private readonly u = { k: { value: 0 }, time: { value: 0 } };
  constructor() {
    const geo = new THREE.PlaneGeometry(64, 720);
    geo.translate(0, 360, 0);
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec2 q; uniform float k, time; void main(){
        float x = abs(floor(q.x) + 0.5), w = 3.0 + 11.0 * k;
        float run = 0.8 + 0.2 * step(0.5, fract(q.y / 46.0 - time * 5.0));
        float v = x < w * 0.22 ? 1.0 : x < w * 0.5 ? 0.55 * run : x < w ? 0.24 * run : 0.0;
        v *= k * clamp(1.15 - q.y / 720.0, 0.0, 1.0);
        if (v < 0.03) discard;
        gl_FragColor = vec4(mix(vec3(0.12, 0.5, 1.0), vec3(0.75, 0.97, 1.0), step(x, w * 0.22)) * v, 1.0); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.mesh.visible = false;
  }
  set(x: number, y: number, z: number, k: number, time: number) {
    this.mesh.visible = k > 0.02;
    this.mesh.position.set(x, y, z);
    this.u.k.value = k;
    this.u.time.value = time;
  }
}
