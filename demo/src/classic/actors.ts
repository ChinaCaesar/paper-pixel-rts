// The classic elements and what each one can do. Every actor owns its stacks and is moved by plain numbers that the
// show script (show.ts) animates, so the same actions run live, on a key press, or frame by frame for a recording.
import * as THREE from "three";
import { FIRE, SMOKE, SNOWBURST, type Effects } from "../fx";
import type { SlicePose, StackInstance, StackLibrary } from "../stack";
import { clamp, rng } from "../util";
import { AMBER_SPARK, type Arcs, Core, Fan, MOTE } from "./arc";
import { Beam, type EnergyGround, type Halos } from "./energy";

export interface World {
  lib: StackLibrary;
  fx: Effects;
  arcs: Arcs;
  scene: THREE.Scene;
  halos: Halos;
  ground: EnergyGround;
  /** 0 = daylight, 1 = the sky gone dark (set every step by whoever drains the light) */
  dusk: number;
  time: number;
  later(s: number, f: () => void): void;
}

const _m = new THREE.Matrix4(), _l = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _v = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1);
const WHITE = new THREE.Color(1, 1, 1), HOT = new THREE.Color(1.8, 1.9, 2.1), WRECK = new THREE.Color(0.34, 0.31, 0.3);
const RUST = new THREE.Color(0.5, 0.44, 0.4);
export const ease = (t: number) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const easeOut = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 3;
/** lands with a small overshoot */
export const back = (t: number) => { t = clamp(t, 0, 1) - 1; return 1 + 2.6 * t ** 3 + 1.6 * t ** 2; };
const pose = (x: number, y: number, z: number, yaw = 0, pitch = 0, roll = 0) =>
  _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(pitch, yaw, roll, "YXZ")), _one);
const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------- airship
const DUCTS = [[-64, 75], [64, 75], [-64, -12], [64, -12]] as const;
const DUCT_Y = 42, FAN_Y = 22.8;

export class Airship {
  x = 0; y = 150; z = 0;
  yaw = 0; pitch = 0; roll = 0;
  visible = false;
  /** 0 = whole, 1 = every sheet of paper lifted apart */
  open = 0;
  /** while open: the sheets turn against each other like a fanned deck of cards */
  fan = 0;
  /** clear space between the fanned bundles, px */
  gap = 9;
  /** after the crash: sheets slid out of line */
  slump = 0;
  power = 1;
  state: "fly" | "falling" | "wreck" = "fly";
  private spin = 0;
  private flash = 0;
  private fires: THREE.Vector3[] = [];
  private acc = 0;
  private readonly hull: StackInstance;
  private readonly ducts: StackInstance[];
  private readonly fans: Fan[];
  private readonly bombs: { inst: StackInstance; on: boolean; x: number; y: number; z: number; vx: number; vz: number; vy: number; yaw: number; pitch: number }[] = [];
  onBomb: ((x: number, z: number) => void) | null = null;

  constructor(private readonly w: World) {
    this.hull = w.lib.get("airship-hull").alloc();
    this.ducts = DUCTS.map(() => w.lib.get("airship-duct").alloc());
    this.fans = DUCTS.map(() => new Fan());
    for (const f of this.fans) w.scene.add(f.mesh);
    for (let i = 0; i < 10; i++) {
      const inst = w.lib.get("airship-bomb").alloc();
      inst.setHidden(true);
      this.bombs.push({ inst, on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0 });
    }
    this.reset();
  }

  reset() {
    Object.assign(this, { visible: false, open: 0, fan: 0, gap: 9, slump: 0, power: 1, state: "fly", pitch: 0, roll: 0, y: 150 });
    this.fires = [];
    this.flash = 0;
    this.tint(WHITE);
    for (const b of this.bombs) { b.on = false; b.inst.setHidden(true); }
    this.write();
  }
  private tint(c: THREE.Color) {
    this.hull.tint(c);
    for (const d of this.ducts) d.tint(c);
  }

  /** a point of the ship in the world (x right, y up, z towards the nose) */
  at(x: number, y: number, z: number) {
    return new THREE.Vector3(x, y, z).applyMatrix4(pose(this.x, this.y, this.z, this.yaw, this.pitch, this.roll));
  }

  drop(vx: number, vz: number) {
    const b = this.bombs.find((b) => !b.on);
    if (!b) return;
    const p = this.at((this.spin * 7) % 2 > 1 ? 7 : -7, 2, 14);
    Object.assign(b, { on: true, x: p.x, y: p.y, z: p.z, vx: vx * 0.8, vy: -10, vz: vz * 0.8, yaw: this.yaw, pitch: 0 });
    b.inst.setHidden(false);
    this.w.fx.sfx("whistle", b.x, b.z);
  }

  /** lightning strike on the hull */
  hit(local: THREE.Vector3) {
    this.flash = 0.13;
    this.tint(HOT);
    const p = this.at(local.x, local.y, local.z);
    this.w.arcs.sparks(p.x, p.y, p.z, 60, 140);
    this.w.halos.burst(p.x, p.y, p.z, 40, BLUE, 0.5, 0.3);
    this.w.fx.explode(p.x, p.y, p.z, 1.7, false);
    this.fires.push(local.clone());
  }

  update(dt: number) {
    const fx = this.w.fx;
    for (const b of this.bombs) {
      if (!b.on) continue;
      b.vy -= 210 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
      b.pitch = Math.min(1.15, b.pitch + dt * 1.5); // nose tips down
      b.inst.setMatrix(pose(b.x, b.y, b.z, b.yaw, b.pitch));
      if (b.y <= 4) {
        b.on = false;
        b.inst.setHidden(true);
        fx.explode(b.x, 5, b.z, 2.5);
        fx.burn(b.x, 3, b.z, 5, 0.8);
        this.onBomb?.(b.x, b.z);
      }
    }
    if (!this.visible) return this.write();
    this.spin += dt * (2 + 11 * this.power);
    if (this.flash > 0 && (this.flash -= dt) <= 0) this.tint(this.state === "fly" ? WHITE : RUST);
    // fires carried by the hull
    this.acc += dt * 30;
    while (this.acc > 1) {
      this.acc--;
      for (const f of this.fires) {
        const p = this.at(f.x + (Math.random() - 0.5) * 12, f.y, f.z + (Math.random() - 0.5) * 16);
        if (Math.random() < 0.7) fx.fx.emit(FIRE, p.x, p.y, p.z, (Math.random() - 0.5) * 10, 16 + Math.random() * 22, 0, 0.4 + Math.random() * 0.4, 1.1);
        if (Math.random() < 0.55) fx.fx.emit(SMOKE, p.x, p.y + 6, p.z - 2, (Math.random() - 0.5) * 8, 18 + Math.random() * 14, 0, 1.6 + Math.random() * 1.4, 1.15);
      }
      // the fans blow loose snow about when the ship is low
      if (this.state !== "wreck" && this.y < 175) {
        const d = DUCTS[Math.floor(Math.random() * 4)], p = this.at(d[0], 0, d[1]), a = Math.random() * 6.283, s = 50 + Math.random() * 60;
        fx.fx.emit(SNOWBURST, p.x + Math.cos(a) * 14, 1.5, p.z + Math.sin(a) * 14, Math.cos(a) * s, 8 + Math.random() * 20, Math.sin(a) * s, 0.5 + Math.random() * 0.5, 0.7);
      }
    }
    this.write();
  }

  crash() {
    this.state = "wreck";
    this.power = 0;
    this.tint(WRECK);
    const fx = this.w.fx;
    for (let i = 0; i < 7; i++) {
      const p = this.at((hash(i + 3) - 0.5) * 60, 20 + hash(i) * 40, 120 - i * 40);
      this.w.later(i * 0.13, () => {
        fx.explode(p.x, Math.max(6, p.y), p.z, i === 2 ? 4.4 : 2.8, true);
        if (i % 2 === 0) fx.burn(p.x, 34, p.z, 40, 1.5);
      });
    }
    for (const r of [0.8, 1.3, 1.9]) this.w.later((r - 0.8) * 0.3, () => fx.dustRing(this.x, this.z, r * 1.6));
    fx.sfx("collapse", this.x, this.z);
    this.fires = [new THREE.Vector3(0, 90, 40), new THREE.Vector3(0, 80, -50)];
  }

  private write() {
    for (const p of [this.hull, ...this.ducts]) p.setHidden(!this.visible);
    for (const f of this.fans) f.mesh.visible = this.visible;
    if (!this.visible) return;
    const world = pose(this.x, this.y, this.z, this.yaw, this.pitch, this.roll).clone();
    const o = this.open, s = this.slump;
    // opening: sheets part from the middle, so the ship stays where it is on screen; a wave runs through them
    // (in bundles of sheets with clear gaps: evenly spread sheets only look like a stretched hull)
    const fan = this.fan, turn = (y: number) => (Math.floor(y / 8) - 7) * 0.075 * fan;
    const lift = (y: number) => (fan > 0 ? (Math.floor(y / 8) - 7) * this.gap : (Math.floor(y / 20) - 2) * 30) * o;
    const shape = (base: number, whole = false) => (i: number, p: SlicePose) => {
      const y = whole ? base : base + i; // the ducts stay in one piece
      p.y += lift(y) + (o > 0 ? Math.sin(Math.floor(y / 20) * 0.9 + this.w.time * 4) * 2 * o : 0);
      p.yaw = Math.sin(Math.floor(y / 20) * 0.8 + this.w.time * 1.6) * 0.07 * o * (1 - fan) + (whole ? 0 : turn(y));
      if (s > 0) { // wreck: the pile sags and its sheets slide out
        const k = hash(Math.floor(i / 5) + base) - 0.5, up = y / 117;
        p.x += k * 34 * s * up; p.z += (hash(Math.floor(i / 5) + 50) - 0.5) * 40 * s * up;
        p.yaw += k * 0.28 * s * up;
        p.y *= 1 - 0.3 * s * (whole ? 0 : 1);
      }
    };
    const plain = o <= 0 && s <= 0;
    if (plain) this.hull.setMatrix(world); else this.hull.setShaped(world, shape(0));
    DUCTS.forEach(([dx, dz], i) => {
      const ring = world.clone().multiply(new THREE.Matrix4().makeRotationY(turn(DUCT_Y)));
      _l.makeTranslation(dx * (1 + o * 0.35), DUCT_Y, dz);
      const d = ring.clone().multiply(_l);
      if (plain) this.ducts[i].setMatrix(d); else this.ducts[i].setShaped(d, shape(DUCT_Y, true));
      const top = DUCT_Y + FAN_Y;
      _l.makeTranslation(dx * (1 + o * 0.35), s > 0 ? top * (1 - 0.3 * s) : top + lift(DUCT_Y), dz);
      this.fans[i].set(ring.multiply(_l), this.spin * (i % 2 ? 1 : -1), this.power, this.state === "wreck" ? 0.35 : 1);
      if (this.state === "wreck") this.fans[i].mesh.visible = false;
    });
  }
}

// ---------------------------------------------------------------- arc tower
const RINGS = 3;
const BLUE = new THREE.Color(0.1, 0.42, 0.95), ICE = new THREE.Color(0.55, 0.92, 1);
export class ArcTower {
  x = 0; z = 0;
  /** 0..1: the body printing itself upwards, sheet by sheet */
  body = 0;
  /** 0..1 per ring, then the crown: dropping into place */
  rings = [0, 0, 0];
  crown = 0;
  charge = 0;
  /** see Airship.open; the sheets rise and turn */
  open = 0;
  /** pillar of light over the crown */
  beam = 0;
  private spin = 0;
  private mote = 0;
  private readonly pillar = new Beam();
  private readonly tower: StackInstance;
  private readonly ringI: StackInstance[];
  private readonly crownI: StackInstance;
  readonly core = new Core();
  private readonly light = new THREE.PointLight(0x4fd8ff, 0, 260, 0);
  private acc = 0;
  private readonly H: number;

  constructor(private readonly w: World) {
    this.tower = w.lib.get("arc-tower").alloc({ x: 0, y: 0.5 });
    this.ringI = Array.from({ length: RINGS }, () => w.lib.get("arc-ring").alloc());
    this.crownI = w.lib.get("arc-crown").alloc();
    this.H = w.lib.get("arc-tower").info.slices;
    w.scene.add(this.core.points, this.light, this.pillar.mesh);
    this.reset();
  }
  reset() {
    Object.assign(this, { body: 0, rings: [0, 0, 0], crown: 0, charge: 0, beam: 0, open: 0 });
    this.update(0);
  }
  full() {
    Object.assign(this, { body: 1, rings: [1, 1, 1], crown: 1, beam: 0, charge: 0, open: 0 });
  }
  get ready() {
    return this.crown >= 1;
  }
  private lift(y: number) {
    return Math.floor(y / 6) * 3.2 * this.open;
  }
  corePos() {
    return new THREE.Vector3(this.x, this.H + this.lift(this.H) + 30 + this.charge * 12, this.z);
  }

  /** everything that shines */
  private glow(dt: number, on: number, c: THREE.Vector3) {
    const w = this.w, q = this.charge, h = w.halos, flick = 0.86 + 0.14 * Math.sin(w.time * 47);
    if (this.body > 0 && this.body < 1) {
      // the printing front: a bright ring climbing the tower, with a projected outline ahead of it
      const y = Math.min(this.H, this.body * (this.H + 12)), r = y < 31 ? 44 - y * 0.55 : 17;
      w.arcs.hoop(this.x, y, this.z, r, 1);
      w.arcs.hoop(this.x, this.H + 4, this.z, 17, 0);
      w.arcs.hoop(this.x, 2, this.z, 50 + Math.sin(w.time * 20) * 2, 0);
      for (let i = 0; i < 6; i++) {
        const a = i * 1.0472 + w.time * 1.5, sx = Math.sin(a), cz = Math.cos(a);
        w.arcs.beam(this.x + sx * 50, 2, this.z + cz * 50, this.x + sx * r, y, this.z + cz * r);
      }
      h.add(this.x, y, this.z, 34, BLUE, 0.3 * flick);
      if (Math.random() < dt * 50) w.arcs.sparks(this.x + (Math.random() - 0.5) * r * 1.6, y, this.z + r * 0.7, 2, 60);
    }
    // glows stay inside the crown: anything wider paints the tower and the snow blue
    this.pillar.set(c.x, c.y, c.z - 2, this.beam, w.time);
    if (!on) return;
    h.add(c.x, c.y, c.z, 20 + 18 * q, BLUE, (0.3 + 0.25 * q) * flick);
    h.add(c.x, c.y, c.z, 12 + 10 * q, ICE, 0.25 + 0.35 * q);
    if (q > 0.05) {
      w.ground.patch(this.x, this.z, 60 + 60 * q, q);
      // motes spiral into the core
      this.mote += dt * 170 * q;
      while (this.mote > 1) {
        this.mote--;
        const a = Math.random() * 6.283, e = (Math.random() - 0.35) * 1.5, r = 70 + Math.random() * 70, life = 0.3 + Math.random() * 0.2;
        const x = Math.sin(a) * Math.cos(e) * r, y = Math.max(-c.y + 4, Math.sin(e) * r), z = Math.cos(a) * Math.cos(e) * r;
        w.fx.fx.emit(MOTE, c.x + x, c.y + y, c.z + z, -x / life, -y / life, -z / life, life);
      }
    } else w.ground.patch(0, 0, 0, 0);
  }

  update(dt: number) {
    const w = this.w;
    this.spin += dt * (0.25 + this.charge * 11);
    const n = this.H;
    this.tower.setHidden(this.body <= 0);
    if (this.body > 0) {
      const world = pose(this.x, 0, this.z);
      if (this.body >= 1 && this.open <= 0) this.tower.setMatrix(world);
      else if (this.body >= 1) this.tower.setShaped(world, (i, p) => { p.y += this.lift(i); p.yaw = (Math.floor(i / 6) - 7) * 0.14 * this.open; });
      else this.tower.setShaped(world, (i, p) => {
        const q = clamp((this.body * (n + 26) - i) / 26, 0, 1); // each sheet floats down and turns into place
        p.scale = q <= 0 ? 0 : 0.55 + 0.45 * easeOut(q);
        p.y += (1 - easeOut(q)) * 46;
        p.yaw = (1 - easeOut(q)) * 1.4;
      });
    }
    this.ringI.forEach((r, k) => {
      const q = this.rings[k];
      r.setHidden(q <= 0);
      if (q <= 0) return;
      const pulse = this.charge * Math.max(0, Math.sin(w.time * 16 - k * 1.7));
      r.tint(new THREE.Color(1 + pulse * 0.35, 1 + pulse * 0.4, 1 + pulse * 0.5));
      // charged rings float apart
      r.setMatrix(pose(this.x, this.lift(41 + k * 19) + 35 + k * (19 + this.charge * 3) + this.charge * 3 * Math.sin(w.time * 9 + k * 2) + (1 - q) * (1 - q) * 150, this.z, this.spin * (k % 2 ? -0.8 : 0.8) + (1 - q) * 4));
    });
    this.crownI.setHidden(this.crown <= 0);
    if (this.crown > 0) this.crownI.setMatrix(pose(this.x, n - 2 + this.lift(n) + this.charge * 12 + (1 - this.crown) ** 2 * 170, this.z, this.spin + (1 - this.crown) * 3));
    const on = this.crown >= 1 ? 1 : 0, c = this.corePos();
    this.core.set(c.x, c.y, c.z, on * (5 + this.charge * 13), w.time);
    this.glow(dt, on, c);
    this.light.position.set(c.x, 70, c.z + 40);
    this.light.intensity = on * (0.08 + this.charge * 0.17) * (0.88 + 0.12 * Math.sin(w.time * 40));
    // small arcs between the prongs and down the rings
    this.acc += dt * on * (2.5 + this.charge * 22);
    while (this.acc > 1) {
      this.acc--;
      const a = this.spin + Math.floor(Math.random() * 3) * 2.094, tip = new THREE.Vector3(c.x + Math.sin(a) * 15, c.y + 21, c.z + Math.cos(a) * 15);
      w.arcs.strike(() => c, () => tip, 0.1, 0.4, 0.8);
      if (this.charge > 0.4) {
        const b = Math.random() * 6.28, y = 35 + Math.floor(Math.random() * 3) * 19 + 8;
        const p = new THREE.Vector3(this.x + Math.sin(b) * 26, y, this.z + Math.cos(b) * 26);
        const q = p.clone().add(new THREE.Vector3((Math.random() - 0.5) * 34, 19, (Math.random() - 0.5) * 20));
        w.arcs.strike(() => p, () => q, 0.09, 0.4, 1.2);
        // and out over the snow
        if (Math.random() < 0.2) {
          const e = Math.random() * 6.28, r = 60 + Math.random() * 90 * this.charge;
          const foot = new THREE.Vector3(this.x + Math.sin(b) * 30, 10, this.z + Math.cos(b) * 30), far = new THREE.Vector3(this.x + Math.sin(e) * r, 1, this.z + Math.cos(e) * r);
          w.arcs.strike(() => foot, () => far, 0.14, 1, 1.5);
          w.halos.burst(far.x, 2, far.z, 12, BLUE, 0.5, 0.2);
        }
      }
    }
  }
}

// ---------------------------------------------------------------- base vehicle -> base
const AMBER = new THREE.Color(1, 0.5, 0.12);
const TURN_V = -28, TURN_Y = 1; // turntable centres on the vehicle and on the yard roof (z)
export class BaseVehicle {
  x = 0; z = 0; yaw = 0; speed = 0;
  visible = false;
  /** side walls: 0 folded away, 1 stood out beside the hull */
  walls = 0;
  /** walls joining the finished building */
  join = 0;
  /** sheets lifted apart */
  open = 0;
  /** vehicle sheets replaced by yard sheets, bottom to top */
  /** see Airship.fan */
  fan = 0;
  gap = 11;
  swap = 0;
  /** raised crane growing on the roof */
  crane = 0;
  craneYaw = 0;
  private acc = 0;
  private readonly body: StackInstance;
  private readonly yard: StackInstance;
  private readonly low: StackInstance;
  private readonly high: StackInstance;
  private readonly panel: StackInstance[];
  private readonly nV: number;
  private readonly nY: number;

  constructor(private readonly w: World) {
    const g = (n: string) => w.lib.get(n);
    this.body = g("base-vehicle").alloc();
    this.yard = g("base-yard").alloc();
    this.low = g("base-crane-low").alloc(g("base-crane-low").sliceCentroid(1));
    this.high = g("base-crane-high").alloc(g("base-crane-high").sliceCentroid(1));
    this.panel = [0, 1].map(() => g("base-panel").alloc());
    this.nV = g("base-vehicle").info.slices;
    this.nY = g("base-yard").info.slices;
    this.reset();
  }
  reset() {
    Object.assign(this, { visible: false, walls: 0, join: 0, open: 0, swap: 0, crane: 0, craneYaw: 0, speed: 0 });
    this.write();
  }
  /** the finished base, without the show */
  full() {
    Object.assign(this, { visible: true, walls: 0, join: 1, open: 0, fan: 0, swap: 1, crane: 1, craneYaw: 0.7 });
  }

  update(dt: number) {
    if (this.speed > 0) {
      const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
      this.x += s * this.speed * dt;
      this.z += c * this.speed * dt;
      this.acc += this.speed * dt;
      const fx = this.w.fx;
      while (this.acc > 3) {
        this.acc -= 3;
        for (const side of [-1, 1]) {
          const px = this.x + c * 32 * side - s * 50, pz = this.z - s * 32 * side - c * 50;
          fx.tracks.add(px, pz, this.yaw, 12, 5);
          if (Math.random() < 0.5) fx.puff(px, pz);
        }
        if (Math.random() < 0.14) fx.exhaust(this.x - s * 58, 58, this.z - c * 58);
      }
    }
    if (this.crane >= 1) this.craneYaw = 0.7 + Math.sin(this.w.time * 0.5) * 0.5;
    this.write();
  }

  private write() {
    const v = this.visible, morph = this.swap > 0 && this.swap < 1;
    this.body.setHidden(!v || this.swap >= 1);
    this.yard.setHidden(!v || this.swap <= 0);
    this.low.setHidden(!v || this.swap >= 1);
    this.high.setHidden(!v || this.crane <= 0);
    for (const p of this.panel) p.setHidden(!v || this.walls <= 0 || this.join >= 1);
    if (!v) return;
    const bob = this.speed > 5 ? Math.sin(this.w.time * 38) * 0.3 : 0;
    const world = pose(this.x, bob, this.z, this.yaw).clone();
    const o = this.open, t = this.w.time, nV = this.nV, nY = this.nY;
    // the replacement runs up the open stack; each sheet spins once while it changes
    const front = (u: number) => clamp((this.swap * 1.35 - u) / 0.35, 0, 1);
    const spread = (y: number) => (Math.floor(y / 8) * this.gap + Math.sin(Math.floor(y / 8) + t * 5) * 1.5) * o;
    if (this.swap < 1) {
      if (o <= 0 && !morph) this.body.setMatrix(world);
      else this.body.setShaped(world, (i, p) => {
        const q = front(i / nV);
        p.y += spread(i);
        p.scale = 1 - ease(q);
        p.yaw = ease(q) * 0.9;
      });
      const y = nV - 2;
      _l.makeTranslation(0, y + spread(y), TURN_V);
      const q = front(1);
      if (!morph) this.low.setMatrix(world.clone().multiply(_l));
      else this.low.setShaped(world.clone().multiply(_l), (_i, p) => { p.scale = 1 - ease(q); });
    }
    if (morph) {
      const y = spread(Math.min(1, this.swap * 1.2) * nV) + 6;
      this.w.arcs.frame(this.x, y, this.z, this.yaw, 66, 80);
      this.w.halos.add(this.x, y, this.z, 60, AMBER, 0.12);
    }
    if (this.swap > 0) {
      if (o <= 0 && !morph) this.yard.setMatrix(world);
      else this.yard.setShaped(world, (i, p) => {
        const q = front(i / nY);
        p.y += spread(i * (nV / nY)) + (1 - q) * 8;
        const f = (Math.floor(i / 6) - nY / 12) * 0.085 * this.fan;
        p.scale = q <= 0 ? 0 : 0.5 + 0.5 * back(q);
        p.yaw = (1 - easeOut(q)) * -0.9 + f;
      });
    }
    this.panel.forEach((p, k) => {
      const side = k ? 1 : -1, out = 37 + 42 * back(this.walls) - 24 * ease(this.join);
      // the wall tips outwards from the hull and stands up again
      const tip = Math.sin(Math.min(1, this.walls) * Math.PI) * 0.7;
      _l.compose(_v.set(side * out, 4 + (1 - easeOut(this.walls)) * 20 + ease(this.join) * 6, 0), _q.setFromEuler(_e.set(0, side > 0 ? 0 : Math.PI, 0)), _one);
      _l.multiply(new THREE.Matrix4().makeRotationZ(-tip));
      const s = ease(this.join);
      p.setShaped(world.clone().multiply(_l), (i, o2) => { o2.scale = clamp((1 - s) * 40 - i, 0, 1) > 0 ? 1 : 0; });
    });
    if (this.crane > 0) {
      _l.makeRotationY(this.craneYaw).setPosition(0, nY - 9 + spread(nV - 1), TURN_Y);
      if (this.fan) _l.premultiply(new THREE.Matrix4().makeRotationY((Math.floor((nY - 1) / 6) - nY / 12) * 0.085 * this.fan));
      const m = world.clone().multiply(_l), n = this.high.height;
      if (this.crane >= 1) this.high.setMatrix(m);
      else this.high.setShaped(m, (i, p) => {
        const q = clamp((this.crane * (n + 18) - i) / 18, 0, 1);
        p.scale = q <= 0 ? 0 : 0.6 + 0.4 * easeOut(q);
        p.y += (1 - easeOut(q)) * 30;
      });
    }
  }

  /** everything locks together: dust, sparks along the seams */
  slam() {
    const fx = this.w.fx;
    fx.sfx("slam", this.x, this.z);
    fx.dustRing(this.x, this.z, 2.4);
    this.w.ground.ring(this.x, this.z, 200, 0.8, 0.4, 1);
    fx.shake = Math.max(fx.shake, 1.3);
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * 6.283, r = 66;
      fx.fx.emit(AMBER_SPARK, this.x + Math.cos(a) * r, 8 + Math.random() * 50, this.z + Math.sin(a) * r, Math.cos(a) * 60, 40 + Math.random() * 60, Math.sin(a) * 60, 0.3 + Math.random() * 0.4);
    }
  }
}

// ---------------------------------------------------------------- tanks (targets and extras)
export class ShowTank {
  x = 0; z = 0; yaw = 0; turret = 0; speed = 0; want = 0;
  visible = false;
  dead = false;
  private recoil = 0;
  private flash = 0;
  private live = 0;
  private acc = 0;
  private pop: { x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number; w: number; down: boolean } | null = null;
  private readonly hull: StackInstance;
  private readonly gun: StackInstance;
  private readonly ring: { x: number; y: number };
  private readonly barrel: number;
  private readonly r = rng(7);

  constructor(private readonly w: World, readonly team: "ally" | "enemy") {
    const h = w.lib.get(`tank-${team}-hull`), t = w.lib.get(`tank-${team}-turret`), p = t.sliceCentroid(0);
    this.hull = h.alloc();
    this.gun = t.alloc(p);
    this.ring = h.sliceCentroid(h.info.slices - 1);
    this.barrel = t.info.h / 2 - p.y;
    this.reset();
  }
  reset() {
    Object.assign(this, { visible: false, dead: false, speed: 0, want: 0, pop: null, recoil: 0, flash: 0, live: 0 });
    this.hull.tint(WHITE);
    this.gun.tint(WHITE);
    this.write();
  }
  place(x: number, z: number, yaw: number, speed = 0) {
    this.reset();
    Object.assign(this, { x, z, yaw, turret: yaw, speed, want: speed, visible: true });
    this.write();
  }
  centre() {
    return new THREE.Vector3(this.x, this.hull.height * 0.8, this.z);
  }
  aim(x: number, z: number) {
    this.turret = Math.atan2(x - this.x, z - this.z);
  }
  /** a shell at a point on the ground */
  shoot(tx: number, tz: number, size = 0.9) {
    if (this.dead || !this.visible) return;
    this.aim(tx, tz);
    this.recoil = 1;
    const s = Math.sin(this.turret), c = Math.cos(this.turret), y = this.hull.height + 8;
    const mx = this.x + s * this.barrel, mz = this.z + c * this.barrel, fx = this.w.fx;
    fx.muzzle(mx, y, mz, s, c, "cannon", this.team);
    fx.blastDust(mx, mz, s, c);
    const d = Math.hypot(tx - mx, tz - mz), T = d / 620;
    for (let k = 0; k < T; k += 1 / 60) this.w.later(k, () => {
      const u = k / T, at = (v: number) => [mx + (tx - mx) * v, y * (1 - v) + 6 * v + Math.sin(v * Math.PI) * 14, mz + (tz - mz) * v] as const;
      const a = at(Math.max(0, u - 0.12)), b = at(u);
      fx.streaks.thick(...a, ...b, new THREE.Color(1, 0.55, 0.2), new THREE.Color(1, 1, 0.85));
    });
    this.w.later(T, () => fx.explode(tx, 5, tz, size));
  }
  /** current crawling over the hull */
  private crawl(dt: number) {
    if (this.live <= 0) return;
    this.live -= dt;
    const w = this.w, c = this.centre(), p = () => new THREE.Vector3(c.x + (Math.random() - 0.5) * 74, 4 + Math.random() * 42, c.z + (Math.random() - 0.5) * 60);
    { const a = p(), b = p(); w.arcs.strike(() => a, () => b, 0.07, 0.6, 1.4); }
  }
  zap() {
    this.live = 0.75;
    this.flash = 0.12;
    this.hull.tint(HOT);
    this.gun.tint(HOT);
  }
  die() {
    if (this.dead || !this.visible) return;
    this.dead = true;
    this.speed = this.want = 0;
    const fx = this.w.fx, a = this.r() * 6.283;
    fx.explode(this.x, 10, this.z, 2.4);
    fx.burn(this.x, this.hull.height, this.z, 26, 1);
    this.hull.tint(WRECK);
    this.gun.tint(WRECK);
    this.pop = { x: this.x, y: this.hull.height, z: this.z, vx: Math.cos(a) * 46, vy: 170 + this.r() * 50, vz: Math.sin(a) * 40, r: 0, w: 6 + this.r() * 4, down: false };
  }
  update(dt: number) {
    if (!this.visible) return;
    this.crawl(dt);
    this.speed += (this.want - this.speed) * Math.min(1, dt * 3);
    this.recoil = Math.max(0, this.recoil - dt * 5);
    if (this.flash > 0 && (this.flash -= dt) <= 0 && !this.dead) { this.hull.tint(WHITE); this.gun.tint(WHITE); }
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), fx = this.w.fx;
    this.x += s * this.speed * dt;
    this.z += c * this.speed * dt;
    this.acc += this.speed * dt;
    while (this.acc > 3) {
      this.acc -= 3;
      for (const side of [-1, 1]) {
        const px = this.x + c * 22 * side - s * 24, pz = this.z - s * 22 * side - c * 24;
        fx.track(px, pz, this.yaw);
        if (Math.random() < 0.35) fx.puff(px, pz);
      }
    }
    const p = this.pop;
    if (p && !p.down) {
      p.vy -= 280 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt;
      if (p.y < 4) { p.y = 4; p.down = true; p.r = 0.35; fx.dustRing(p.x, p.z, 0.6); fx.sfx("clank", p.x, p.z); }
    }
    this.write();
  }
  private write() {
    this.hull.setHidden(!this.visible);
    this.gun.setHidden(!this.visible);
    if (!this.visible) return;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), tilt = -this.recoil * 0.05;
    this.hull.setMatrix(pose(this.x, 0, this.z, this.yaw, tilt));
    const p = this.pop, b = this.recoil * 4;
    if (p) this.gun.setMatrix(pose(p.x, p.y, p.z, this.turret + p.r * 0.5, p.r, 0.2));
    else this.gun.setMatrix(pose(this.x + this.ring.x * c + this.ring.y * s - Math.sin(this.turret) * b, this.hull.height - 3, this.z - this.ring.x * s + this.ring.y * c - Math.cos(this.turret) * b, this.turret));
  }
}
