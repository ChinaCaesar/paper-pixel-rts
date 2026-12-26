// Moving details on the gunship (?fx=rich only): rudders, dorsal intake door, landing gear, twin nose guns, missiles on
// short racks, hot nozzle rims, position lights and a light sweep over the canopy glass. The hull stays the 41 slices it
// is; these parts are extra little stacks made of single-pixel plates in the hull's own grid (x right seen from above,
// y up, z to the nose; slice n lies at y = n + 0.5).
import * as THREE from "three";
import { clamp } from "./util";

const CAP = 2400, SHIPS = 4, HALO = 16;
const C = (h: number) => new THREE.Color(h);
const STEEL = [C(0x8d959d), C(0x5d6269), C(0x33363d)], ORANGE = [C(0xff8a1e), C(0xf56a05), C(0xa8430a)], INK = C(0x14151a);
const SHELL = [C(0xf4f6f8), C(0xc3cbd4), C(0x7f8894)], TIP = [C(0xff5a3c), C(0xc5301e), C(0x7c1c14)], BRASS = C(0xd9a24a);
const HOT = [C(0x2a2530), C(0x6d2a1c), C(0xe8641c), C(0xffd27a), C(0xc8fbff)];
const GLINT = [C(0xffffff), C(0xc4fbff)];
/** glass cells of the hull seen from above: x, y, z */
const GLASS = [-15,22,8,-14,23,8,-13,23,8,-5,29,8,5,29,8,6,29,8,13,24,8,14,23,8,15,22,8,-15,22,9,-14,23,9,-13,23,9,-7,28,9,-6,28,9,-5,28,9,-4,28,9,4,28,9,5,28,9,6,28,9,7,28,9,13,24,9,14,23,9,15,22,9,-15,22,10,-14,23,10,-13,23,10,-12,28,10,-11,28,10,-7,28,10,-6,28,10,-5,28,10,-4,28,10,4,28,10,5,28,10,6,28,10,7,28,10,8,28,10,11,28,10,12,28,10,13,24,10,14,23,10,15,22,10,-15,22,11,-14,23,11,-13,23,11,-8,28,11,-7,28,11,-6,28,11,-5,28,11,-4,28,11,-3,28,11,-2,28,11,-1,28,11,0,28,11,1,28,11,2,28,11,3,28,11,4,28,11,5,28,11,6,28,11,7,28,11,8,28,11,13,24,11,14,23,11,15,22,11,-14,23,12,-13,23,12,-8,28,12,-7,28,12,-6,28,12,-5,28,12,-4,28,12,-3,28,12,-2,28,12,-1,28,12,0,28,12,1,28,12,2,28,12,3,28,12,4,28,12,5,28,12,6,28,12,7,28,12,8,28,12,13,24,12,14,23,12,15,22,12,-14,23,13,-13,23,13,-8,28,13,-7,28,13,-6,28,13,-5,28,13,-4,28,13,-3,28,13,-2,28,13,-1,28,13,0,28,13,1,28,13,2,28,13,3,28,13,4,28,13,5,28,13,6,28,13,7,28,13,8,28,13,9,28,13,13,24,13,14,23,13,-14,23,14,-13,23,14,-12,27,14,-11,27,14,-8,27,14,-7,27,14,-6,27,14,-5,27,14,-4,27,14,-3,27,14,-2,27,14,-1,27,14,0,27,14,1,27,14,2,27,14,3,27,14,4,27,14,5,27,14,6,27,14,7,27,14,8,27,14,11,27,14,12,27,14,13,24,14,14,23,14,-14,23,15,-13,23,15,-12,27,15,-11,27,15,11,27,15,12,27,15,13,24,15,14,23,15,-13,23,16,-8,27,16,-7,27,16,-6,27,16,-5,27,16,-4,27,16,-3,27,16,-2,27,16,-1,27,16,0,27,16,1,27,16,2,27,16,3,27,16,4,27,16,5,27,16,6,27,16,7,27,16,8,27,16,13,24,16,-12,26,17,-11,26,17,11,26,17,12,26,17,-11,26,18,11,26,18,-10,25,19,-9,25,19,9,25,19,10,25,19,-10,25,20,10,25,20,-9,24,21,-3,24,21,-2,24,21,-1,24,21,0,24,21,1,24,21,2,24,21,3,24,21,4,24,21,10,24,21,-9,23,22,-5,23,22,-4,23,22,-3,23,22,-2,23,22,-1,23,22,0,23,22,1,23,22,2,23,22,3,23,22,4,23,22,5,23,22,9,23,22,-8,22,23,-7,22,23,-6,22,23,-5,22,23,-4,22,23,-3,22,23,-2,22,23,-1,22,23,0,22,23,1,22,23,2,22,23,3,22,23,4,22,23,5,22,23,6,22,23,7,22,23,9,22,23,-8,21,24,-7,21,24,-6,21,24,-5,21,24,-4,21,24,-3,21,24,-2,21,24,-1,21,24,0,21,24,1,21,24,2,21,24,3,21,24,4,21,24,5,21,24,6,21,24,7,21,24,9,21,24,-8,20,25,-7,20,25,-6,20,25,-5,20,25,-4,20,25,-3,20,25,-2,20,25,-1,20,25,0,20,25,1,20,25,2,20,25,3,20,25,4,20,25,5,20,25,6,20,25,7,20,25,8,20,25,-7,18,26,-6,18,26,-5,18,26,-4,18,26,-3,18,26,-2,18,26,-1,18,26,0,18,26,1,18,26,2,18,26,3,18,26,4,18,26,5,18,26,6,18,26,7,18,26,8,18,26,-7,16,27,-6,16,27,-5,16,27,-4,16,27,-3,16,27,-2,16,27,-1,16,27,0,16,27,1,16,27,2,16,27,3,16,27,4,16,27,5,16,27,6,16,27,7,16,27,-5,13,28,-4,13,28,-3,13,28,-2,13,28,-1,13,28,0,13,28,1,13,28,2,13,28,3,13,28,4,13,28,5,13,28];

/** the same cells with the steep front closed: where the glass drops more than a pixel towards the nose, plates fill the step */
const SWEEP = (() => {
  const top = new Map<string, number>(), out: number[] = [];
  for (let i = 0; i < GLASS.length; i += 3) top.set(GLASS[i] + "," + GLASS[i + 2], GLASS[i + 1]);
  for (let i = 0; i < GLASS.length; i += 3) {
    const [x, y, z] = GLASS.slice(i, i + 3), n = top.get(x + "," + (z + 1)) ?? y;
    for (let q = y; q > Math.min(n, y - 1); q--) out.push(x, q, z + (q < y ? 0.5 : 0));
  }
  return out;
})();

/** what the parts are doing; the defaults are normal flight */
export interface KitState {
  /** 0 = gear out, 1 = folded away */ gear: number;
  /** leg compression in px */ squat: number;
  /** rudder angle, rad */ rudder: number;
  /** dorsal intake door 0..1 */ door: number;
  /** position of the light sweep along the glass, 0..1; outside = off */ glint: number;
  /** nozzle rims 0..1, left and right */ heat: [number, number];
  /** guns: spin angle, recoil px */ spin: number; recoil: number;
  /** missiles still on the racks: left outer, left inner, right inner, right outer */ missiles: boolean[];
  /** position lights 0..1 and the white strobe 0..1 */ lights: number; strobe: number;
}
export const flying = (): KitState => ({ gear: 1, squat: 0, rudder: 0, door: 0, glint: -1, heat: [1, 1], spin: 0, recoil: 0, missiles: [true, true, true, true], lights: 1, strobe: 0 });

const _w = new THREE.Matrix4(), _p = new THREE.Matrix4(), _m = new THREE.Matrix4(), _c = new THREE.Color();

export class ShipKit {
  readonly group = new THREE.Group();
  /** blue light the jets throw on the snow (the film's own ship only) */
  readonly glow: THREE.PointLight[];
  private readonly mesh: THREE.InstancedMesh;
  private readonly halo: THREE.InstancedMesh;
  private next = 0;
  private readonly free: number[] = [];
  private at = 0;
  private end = 0;
  private hat = 0;

  constructor() {
    const geo = new THREE.PlaneGeometry(1.02, 1.02);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), CAP * SHIPS);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.halo = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), HALO * SHIPS);
    this.halo.renderOrder = 4;
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const [mesh, n] of [[this.mesh, CAP * SHIPS], [this.halo, HALO * SHIPS]] as const) {
      mesh.frustumCulled = false;
      for (let i = 0; i < n; i++) { mesh.setMatrixAt(i, zero); mesh.setColorAt(i, INK); }
      this.group.add(mesh);
    }
    this.glow = [0, 1].map(() => {
      const l = new THREE.PointLight(0x35c4ff, 0, 74, 0);
      this.group.add(l);
      return l;
    });
  }

  /** a set of parts for one ship; null when all are taken */
  alloc(): number | null {
    return this.free.pop() ?? (this.next < SHIPS ? this.next++ : null);
  }
  hide(slot: number) {
    this.begin(slot);
    this.finish();
  }
  release(slot: number) {
    this.hide(slot);
    this.free.push(slot);
  }

  private begin(slot: number) {
    this.at = slot * CAP;
    this.end = this.at + CAP;
    this.hat = slot * HALO;
  }
  /** one plate at x, y, z in the current part's frame */
  private put(x: number, y: number, z: number, c: THREE.Color) {
    if (this.at >= this.end) return;
    _m.makeTranslation(x, y, z);
    this.mesh.setMatrixAt(this.at, _m.premultiply(_p));
    this.mesh.setColorAt(this.at++, c);
  }
  private light(x: number, y: number, z: number, c: number, k: number) {
    // a bright pixel and a stepped halo round it
    _c.setHex(c);
    for (const [s, a] of [[2, 1], [5, 0.34], [9, 0.15]]) {
      _m.makeScale(s, 1, s).setPosition(x, y + 0.2, z);
      this.halo.setMatrixAt(this.hat, _m.premultiply(_w));
      this.halo.setColorAt(this.hat++, new THREE.Color(_c.r * a * k, _c.g * a * k, _c.b * a * k));
    }
  }
  /** following plates belong to a part standing at x, y, z, turned about x (pitch) and y (yaw) */
  private part(x = 0, y = 0, z = 0, pitch = 0, yaw = 0) {
    _p.makeRotationY(yaw).multiply(_m.makeRotationX(pitch)).setPosition(x, y, z).premultiply(_w);
  }
  private finish() {
    const zero = _m.makeScale(0, 0, 0);
    while (this.at < this.end) this.mesh.setMatrixAt(this.at++, zero);
    const h = Math.ceil(this.hat / HALO + 1e-6) * HALO;
    for (; this.hat < h; this.hat++) this.halo.setMatrixAt(this.hat, zero);
    for (const m of [this.mesh, this.halo]) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
    }
  }

  /** ducts: the poses of the two engine stacks (their nozzle rims ride along) */
  place(slot: number, world: THREE.Matrix4, ducts: THREE.Matrix4[], s: KitState) {
    this.begin(slot);
    _w.copy(world);

    // rudders: hinged behind the tail fins
    for (const sd of [-1, 1]) {
      this.part(sd * 8.5, 0, -39, 0, s.rudder);
      for (let y = 22; y < 38; y++) {
        const len = y < 25 ? 3 : y > 35 ? 4 : 6;
        for (let k = 0; k < len; k++) for (const dx of [-1, 0]) {
          const stripe = y > 28 && y < 33;
          this.put(dx + 0.5, y + 0.5, -k - 0.5, k === len - 1 ? INK : (stripe ? SHELL : ORANGE)[y >= 36 ? 0 : k < 2 ? 1 : 2]);
        }
      }
    }

    // dorsal intake door: the orange panel on the back swings up at its front edge, over a dark intake
    if (s.door > 0.01) {
      this.part();
      for (let x = -4; x <= 4; x++) for (let z = -16; z <= -9; z++) this.put(x, 30.9, z, (z + 40) % 2 ? INK : STEEL[2]);
      this.part(0, 31.2, -8, s.door * 0.85);
      for (let x = -5; x <= 5; x++) for (let z = 0; z < 9; z++) for (const y of [0, 1])
        this.put(x, y, -z - 0.5, y === 0 ? INK : Math.abs(x) === 5 || z === 8 ? ORANGE[2] : z < 2 ? STEEL[0] : ORANGE[0]);
    }

    // twin rotary guns beside the nose
    for (const sd of [-1, 1]) {
      this.part(sd * 8, 9, 23 - s.recoil);
      for (let z = 0; z < 8; z++) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++)
        if (Math.abs(x) + Math.abs(y) < 4 && (y === 2 || Math.abs(x) + Math.abs(y) === 3 || z === 7)) this.put(x, y, z, z === 3 ? BRASS : STEEL[y > 0 ? 0 : y === 0 ? 1 : 2]);
      for (let b = 0; b < 4; b++) {
        const a = s.spin + (b * Math.PI) / 2, x = Math.cos(a) * 1.3, y = Math.sin(a) * 1.3;
        for (let z = 8; z < 19; z++) this.put(x, y, z, z > 16 ? INK : STEEL[y > 0.6 ? 0 : y > -0.6 ? 1 : 2]);
      }
    }

    // missile racks: a short stub on each side of the canopy, two missiles each
    for (const sd of [-1, 1]) {
      this.part();
      for (let k = 14; k < 26; k++) for (let z = 13; z < 18; z++) this.put(sd * k, 15.5, z, z === 13 || z === 17 ? INK : STEEL[k % 6 === 0 ? 2 : 0]);
      for (const j of [0, 1]) {
        if (!s.missiles[sd < 0 ? 1 - j : 2 + j]) continue;
        this.part(sd * (18.5 + j * 5), 12.5, 6);
        for (let z = 0; z < 18; z++) {
          const col = z > 14 ? TIP : z === 11 || z === 12 ? ORANGE : SHELL, r = z === 17 ? 0 : 1;
          for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (Math.abs(x) <= r && Math.abs(y) <= r && (x || y || z === 17)) this.put(x, y, z, col[1 - y]);
          if (z < 4) for (const x of [-2, 2]) this.put(x, 0, z, STEEL[1]);
        }
      }
    }

    // landing gear: three legs with a sprung foot; they fold towards the tail
    if (s.gear < 0.98) {
      for (const [x, z] of [[0, 21], [-11, -13], [11, -13]]) {
        this.part(x, 4, z, s.gear * 1.5);
        const len = 11 - s.squat;
        for (let y = 0; y < len; y++) for (const dx of [-0.5, 0.5]) this.put(dx, -y, 0, y > len - 6 ? SHELL[1] : STEEL[1]);
        for (let y = 0; y < 5; y++) this.put(0, -y, -2 - (5 - y) * 0.6, INK);
        for (const y of [0, 1]) for (let dx = -2; dx <= 2; dx++) for (let dz = -3; dz <= 3; dz++)
          if (Math.abs(dx) + Math.abs(dz) < 5) this.put(dx, -len + y, dz, y ? STEEL[Math.abs(dz) === 3 ? 2 : 0] : INK);
      }
    }

    // light sweep over the glass
    if (s.glint > 0 && s.glint < 1) {
      this.part();
      const p = -16 + s.glint * 60;
      for (let i = 0; i < SWEEP.length; i += 3) {
        const d = Math.abs(SWEEP[i] * 0.7 + SWEEP[i + 2] - p), e = Math.abs(SWEEP[i] * 0.7 + SWEEP[i + 2] - p + 6);
        if (d < 2.4 || e < 0.8) this.put(SWEEP[i], SWEEP[i + 1] + 0.95, SWEEP[i + 2], GLINT[d < 1.5 ? 0 : 1]);
      }
    }

    // position lights on the fin tips, strobe on the back
    if (s.lights > 0) {
      this.light(-9.5, 40.6, -36, 0xff3020, s.lights);
      this.light(9.5, 40.6, -36, 0x30ff70, s.lights);
    }
    if (s.strobe > 0) this.light(0, 31.4, -27, 0xffffff, s.strobe);

    // nozzle rims: from cold metal over red to blue-white
    ducts.forEach((d, i) => {
      const h = clamp(s.heat[i], 0, 1) * (HOT.length - 1), k = Math.min(HOT.length - 2, Math.floor(h));
      _c.copy(HOT[k]).lerp(HOT[k + 1], h - k);
      const c = _c.clone();
      _p.copy(d);
      // the duct narrows to 7 px at the bottom: a small bell below it and a hot seam round the last wide slice
      for (let q = 0; q < 5; q++) {
        const seam = q === 4, n = seam ? 44 : 32, rr = seam ? 6.8 : 3.4 + q * 0.55, y = seam ? 4.1 : -0.1 - q * 0.8;
        for (let j = 0; j < n; j++) {
          const a = (j / n) * Math.PI * 2;
          this.put(Math.cos(a) * rr, y, Math.sin(a) * rr, q === 0 ? STEEL[2] : c);
        }
      }
    });
    this.finish();
  }
}
