// The gunship as a stage actor: hull, ducts, fans and moving details, driven by plain numbers.
import * as THREE from "three";
import { FLAME, JET, MISSILE_HEAD, MUZZLE, TRAIL } from "../fx";
import { ROTOR_MAX } from "../rotor";
import { flying, type KitState } from "../shipkit";
import type { StackInstance } from "../stack";
import type { World } from "./actors";

const MOUNT = { x: 30, y: 8, z: -3.5 };
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _one = new THREE.Vector3(1, 1, 1), _l = new THREE.Matrix4();
const HOT_A = new THREE.Color(1, 0.62, 0.2), HOT_B = new THREE.Color(1, 1, 0.8);
interface Missile { p: THREE.Vector3; v: THREE.Vector3; to: () => THREE.Vector3; t: number; hit: (p: THREE.Vector3) => void }

export class GunshipActor {
  x = 0; y = 46; z = 0;
  yaw = 0; pitch = 0; roll = 0;
  /** engines leaning into forward flight, rad */
  tilt = 0;
  visible = false;
  /** 0 = whole, 1 = pulled up into single sheets (a few px thick, `gap` px of air between them), the top ones first */
  open = 0; gap = 21;
  /** seconds of gunfire left, and what it is aimed at (null = straight ahead) */
  gun = 0;
  aim: (() => THREE.Vector3) | null = null;
  readonly kit: KitState = flying();
  private readonly body: StackInstance;
  private readonly ducts: StackInstance[];
  private readonly discs: (number | null)[];
  private readonly slot: number | null;
  private readonly world = new THREE.Matrix4();
  private turn = 0;
  private shot = 0;
  private missiles: Missile[] = [];

  constructor(private readonly w: World) {
    this.body = w.lib.get("gunship-body").alloc();
    this.ducts = [0, 1].map(() => w.lib.get("gunship-duct").alloc());
    this.discs = this.ducts.map(() => w.fx.rotors?.alloc() ?? null);
    this.slot = w.fx.kit?.alloc() ?? null;
    this.reset();
  }
  reset() {
    Object.assign(this, { visible: false, open: 0, pitch: 0, roll: 0, tilt: 0, gun: 0, aim: null, gap: 21 });
    this.missiles = [];
    this.kit.missiles = [true, true, true, true];
    this.pose(0);
  }
  at(x: number, y: number, z: number) {
    return new THREE.Vector3(x, y, z).applyMatrix4(this.world);
  }
  /** fires the missile on rack n (0..3 from the left) */
  launch(n: number, to: () => THREE.Vector3, hit: (p: THREE.Vector3) => void) {
    if (!this.visible || !this.kit.missiles[n]) return;
    this.kit.missiles[n] = false;
    const p = this.at([-23.5, -18.5, 18.5, 23.5][n], 12, 22);
    const v = this.at([-60, -40, 40, 60][n], 26, 190).sub(this.at(0, 0, 0)); // out to its side first, then homing
    this.missiles.push({ p, v, to, t: 0, hit });
    this.w.fx.sfx("missile", this.x, this.z);
  }

  update(dt: number) {
    const fx = this.w.fx;
    for (const m of this.missiles) {
      m.t += dt;
      const d = m.to().sub(m.p), L = d.length(), sp = 260 + 420 * m.t;
      m.v.lerp(d.multiplyScalar(sp / (L || 1)), 1 - Math.exp(-dt * (3 + 14 * m.t)));
      const step = m.v.clone().multiplyScalar(dt);
      for (let i = 0; i < 4; i++) {
        const q = m.p.clone().addScaledVector(step, i / 4);
        fx.fx.emit(TRAIL, q.x, q.y, q.z, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, 0.35 + Math.random() * 0.3, 0.8);
      }
      m.p.add(step);
      fx.fx.emit(MISSILE_HEAD, m.p.x, m.p.y, m.p.z, 0, 0, 0, 0.03);
      const tail = m.p.clone().addScaledVector(m.v, -0.03);
      fx.streaks.thick(tail.x, tail.y, tail.z, m.p.x, m.p.y, m.p.z, HOT_A, HOT_B);
      if (L < step.length() + 10 || m.t > 2) { m.t = 99; m.hit(m.p); }
    }
    this.missiles = this.missiles.filter((m) => m.t < 50);
    this.pose(dt);
    if (!this.visible) return;
    // guns: turning barrels, tracers, flashes
    this.kit.recoil = Math.max(0, this.kit.recoil - dt * 20);
    if (this.gun > 0) {
      this.gun -= dt;
      this.kit.spin += dt * 34;
      this.shot += dt * 26;
      while (this.shot > 1) {
        this.shot--;
        this.kit.recoil = 1;
        const sd = Math.random() < 0.5 ? -8 : 8, a = this.at(sd, 9, 43), far = this.aim ? this.aim() : this.at(sd, 9, 420);
        far.add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(26));
        const dir = far.clone().sub(a), k = Math.random() * 0.45, b = a.clone().addScaledVector(dir, k), c = a.clone().addScaledVector(dir, Math.min(1, k + 0.4));
        fx.streaks.thick(b.x, b.y, b.z, c.x, c.y, c.z, HOT_A, HOT_B, 0.04);
        dir.normalize();
        for (let i = 0; i < 4; i++) fx.fx.emit(MUZZLE, a.x, a.y, a.z, dir.x * 70, dir.y * 70 + Math.random() * 16, dir.z * 70, 0.05 + Math.random() * 0.05, 0.9);
        if (this.aim) this.w.arcs.sparks(far.x, far.y, far.z, 3, 70);
      }
    }
    if (this.open > 0) return;
    // jets, straight down in a hover, swept back in flight
    const down = new THREE.Vector3(0, -1, -0.1 - this.tilt * 3).normalize().applyQuaternion(_q.setFromEuler(_e.set(this.pitch, this.yaw, this.roll, "YXZ")));
    for (const d of this.ducts) {
      const p = new THREE.Vector3(0, 1, 0).applyMatrix4(d.pose);
      for (let i = 0, n = Math.floor(390 * dt + Math.random()); i < n; i++) {
        const a = Math.random() * 6.283, r = Math.random() * 4.4, sp = 90 + Math.random() * 60, wide = i % 5 > 1;
        fx.flames.emit(wide ? JET : FLAME, p.x + Math.cos(a) * r, p.y, p.z + Math.sin(a) * r, down.x * sp + (Math.random() - 0.5) * 11, down.y * sp, down.z * sp + (Math.random() - 0.5) * 11, 0.17 + Math.random() * 0.17, wide ? 1.15 : 1.25);
      }
    }
  }

  private pose(dt: number) {
    const v = this.visible, { rotors, kit } = this.w.fx;
    for (const s of [this.body, ...this.ducts]) s.setHidden(!v);
    if (!v) {
      for (const d of this.discs) if (d !== null) rotors?.hide(d);
      if (this.slot !== null) kit?.hide(this.slot);
      return;
    }
    this.world.compose(new THREE.Vector3(this.x, this.y + Math.sin(this.w.time * 2.1) * 1.5, this.z), _q.setFromEuler(_e.set(this.pitch, this.yaw, this.roll, "YXZ")), _one);
    const o = this.open;
    // a sheet moves as one piece
    const lift = (y: number) => { const n = Math.min(7, Math.floor(y / 5)), u = Math.min(1, Math.max(0, o * 1.7 - (1 - n / 7) * 0.7)); return n * this.gap * u * u * (3 - 2 * u); };
    if (o <= 0) this.body.setMatrix(this.world);
    else this.body.setShaped(this.world, (i, p) => { p.y += lift(i); });
    this.turn = (this.turn + ROTOR_MAX * dt) % (Math.PI * 2);
    this.ducts.forEach((d, i) => {
      const sd = i ? 1 : -1, h = d.height / 2;
      const m = this.world.clone().multiply(new THREE.Matrix4().makeTranslation(MOUNT.x * sd, MOUNT.y + h, MOUNT.z)).multiply(_l.makeRotationX(this.tilt)).multiply(new THREE.Matrix4().makeTranslation(0, -h, 0));
      if (o <= 0) d.setMatrix(m); else d.setShaped(m, (k, p) => { p.y += lift(MOUNT.y + k); });
      const disc = this.discs[i];
      if (disc !== null) rotors?.put(disc, m.clone().multiply(_l.makeTranslation(0, lift(MOUNT.y + d.height - 1), 0)), this.turn, 1, i ? -1 : 1, this.yaw);
    });
    this.kit.strobe = this.w.time % 1.1 < 0.07 ? 1 : 0;
    this.kit.glint = (this.w.time * 0.7) % 1.6;
    this.kit.rudder = Math.sin(this.w.time * 1.9) * 0.3;
    if (this.slot !== null) {
      if (o > 0.02) kit?.hide(this.slot);
      else kit?.place(this.slot, this.world, this.ducts.map((d) => d.pose), this.kit);
    }
  }
}
