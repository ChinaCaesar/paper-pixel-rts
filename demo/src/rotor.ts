// Spinning fans in the gunship's engine ducts (?fx=rich only). The duct stack paints one still fan on every upper
// slice; this disc lies just above the top slice and repaints the same pixels, evaluated per art pixel in the
// slice's own grid, so it stays pixel art at any heading. Five blades, each followed by a stepped smear; blade 0 is
// brighter with an orange tip and blade 2 half bright, so the turn reads even at speed.
// Five blades repeat every 72 degrees and the fan never turns more than ~13 degrees per frame at 60 fps: it cannot
// appear to stand still or run backwards.
import * as THREE from "three";

export const ROTOR_MAX = 13.4; // rad/s = 12.8 degrees per 60 fps frame
const CAP = 28, PX = 27;

const VERT = /* glsl */ `
attribute vec4 aSpin; // angle, speed 0..1, direction, heading
varying vec2 vUv;
varying vec4 vS;
void main() {
  vUv = uv;
  vS = aSpin;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`;
const FRAG = /* glsl */ `
varying vec2 vUv;
varying vec4 vS;
uniform vec3 light;
uniform float sunYaw;
const float TAU = 6.2831853;
void main() {
  // art pixel of the duct slice, seen from above: x right, y to the front
  vec2 q = floor(vec2(vUv.x, 1.0 - vUv.y) * ${PX}.0) + 0.5 - ${PX}.0 * 0.5;
  float r = length(q);
  if (r > 10.6 || (abs(q.x) < 3.1 && abs(q.y) < 2.6)) discard; // the ring and the hub stay as painted
  float a = atan(q.y, q.x) * vS.z;
  float turn = (a - vS.x) / TAU * 5.0 + r * 0.018;
  float behind = 1.0 - fract(turn);              // 0 at a blade's leading edge, 1 at the next blade
  float id = mod(floor(turn) + 1.0, 5.0);
  float len = mix(0.46, 1.02, smoothstep(0.1, 0.9, vS.y)); // the smear grows with the speed
  float v = clamp(1.0 - behind / len, 0.0, 1.0);
  if (id < 0.5) v *= 1.25; else if (id > 1.5 && id < 2.5) v *= 1.08; else v *= 0.84;
  // a glint where the blades face the sun; it stays put while the fan turns under it
  float g = abs(mod(atan(q.x, q.y) + vS.w - sunYaw + TAU * 1.5, TAU) - TAU * 0.5);
  if (g < 0.42 && r > 4.5) v += 0.2 * step(0.25, v);
  vec3 c = v > 0.96 ? vec3(0.84, 0.87, 0.91) : v > 0.74 ? vec3(0.62, 0.65, 0.71) : v > 0.52 ? vec3(0.435, 0.447, 0.482)
         : v > 0.32 ? vec3(0.29, 0.30, 0.335) : v > 0.14 ? vec3(0.16, 0.165, 0.20) : vec3(0.05, 0.04, 0.07);
  if (id < 0.5 && r > 8.0 && v > 0.3) c = v > 0.8 ? vec3(1.0, 0.74, 0.30) : v > 0.52 ? vec3(0.95, 0.57, 0.13) : vec3(0.72, 0.30, 0.05);
  gl_FragColor = vec4(c * light, 1.0);
}
`;

export class Rotors {
  readonly mesh: THREE.InstancedMesh;
  readonly light = new THREE.Vector3(1, 1, 1);
  private readonly spin: THREE.InstancedBufferAttribute;
  private readonly mat: THREE.ShaderMaterial;
  private readonly m = new THREE.Matrix4();
  private readonly t = new THREE.Matrix4();
  private next = 0;

  constructor(private readonly slices: number) {
    const geo = new THREE.PlaneGeometry(PX, PX);
    geo.rotateX(-Math.PI / 2);
    this.spin = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4);
    geo.setAttribute("aSpin", this.spin);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
      uniforms: { light: { value: this.light }, sunYaw: { value: 0 } },
    });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, CAP);
    this.mesh.frustumCulled = false;
    this.m.makeScale(0, 0, 0);
    for (let i = 0; i < CAP; i++) this.mesh.setMatrixAt(i, this.m);
  }

  set sunYaw(v: number) {
    this.mat.uniforms.sunYaw.value = v;
  }

  /** one disc; null when the pool is used up (that ship keeps the painted fan) */
  alloc() {
    return this.next < CAP ? this.next++ : null;
  }
  /** duct: the pose of the engine stack (may be stretched for the paper fan-out) */
  put(i: number, duct: THREE.Matrix4, angle: number, speed: number, dir: number, yaw: number) {
    this.m.multiplyMatrices(duct, this.t.makeTranslation(0, this.slices - 0.5 + 0.3, 0));
    this.mesh.setMatrixAt(i, this.m);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.spin.setXYZW(i, angle, speed, dir, yaw);
    this.spin.needsUpdate = true;
  }
  hide(i: number) {
    this.mesh.setMatrixAt(i, this.m.makeScale(0, 0, 0));
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
