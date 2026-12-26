// The script: each action is a small routine that waits, moves actors and fires effects. `yield n` = wait n seconds.
import { tr } from "../lang";
import * as THREE from "three";
import { DUST, GRAIN, PUFF, SHOCK, SNOWBURST } from "../fx";
import { GunshipActor } from "./gunship";
import { Airship, ArcTower, BaseVehicle, ease, ShowTank, type World } from "./actors";

export type Routine = Generator<number, void, unknown>;
export const ACTIONS = [
  { id: "full", key: "1", label: tr("完整演出", "Full show") },
  { id: "airship", key: "2", label: tr("飞艇压境", "Airship attack") },
  { id: "slices", key: "3", label: tr("拆成纸片", "Peel into slices") },
  { id: "base", key: "4", label: tr("基地车展开", "Base unfolds") },
  { id: "tower", key: "5", label: tr("磁暴塔升起", "Arc tower rises") },
  { id: "chain", key: "6", label: tr("电弧连劈", "Chain lightning") },
  { id: "crash", key: "7", label: tr("击落飞艇", "Airship crash") },
] as const;
/** "film" is the 30 s cut with the 2x2 opening; it has no button */
export type ActionId = (typeof ACTIONS)[number]["id"] | "film";

const SNOW = new Set([SNOWBURST, SHOCK, PUFF, GRAIN, DUST]);
/** where things stand, relative to the middle of the stage */
const BASE_AT = { x: -165, z: 30, yaw: 0.62 };
const TOWER_AT = { x: 30, z: 0 };
const TANKS = [{ x: 172, z: 62 }, { x: 262, z: -22 }, { x: 330, z: 88 }];

/** time, what the camera looks at, world px per art px, turn round the upright axis, height angle */
export type Shot = [t: number, x: number, z: number, zoom: number, az: number, el: number];
/** smooth through every key, without overshoot */
export function railAt(k: Shot[], t: number): Shot {
  if (t <= k[0][0]) return k[0];
  const n = k.length - 1;
  if (t >= k[n][0]) return k[n];
  const i = k.findIndex((q) => q[0] > t) - 1, h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h;
  const d = (j: number, c: number) => (k[j + 1][c] - k[j][c]) / (k[j + 1][0] - k[j][0]);
  const tan = (j: number, c: number) => { if (j === 0 || j === n) return 0; const a = d(j - 1, c), b = d(j, c); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  return k[i].map((_, c) => c === 0 ? t : (2 * u ** 3 - 3 * u * u + 1) * k[i][c] + (u ** 3 - 2 * u * u + u) * h * tan(i, c) + (3 * u * u - 2 * u ** 3) * k[i + 1][c] + (u ** 3 - u * u) * h * tan(i + 1, c)) as Shot;
}

export class Show {
  readonly ship: Airship;
  readonly gunship: GunshipActor;
  readonly tower: ArcTower;
  readonly base: BaseVehicle;
  readonly foes: ShowTank[];
  readonly allies: ShowTank[];
  /** what the camera should look at (stage coordinates) and how fast it gets there */
  readonly look = { x: 0, z: 0, rate: 1.6 };
  current: ActionId | null = null;
  caption = "";
  /** 1 = normal, 2 = close-up */
  zoom = 1;
  /** true: the screen is split into four studio shots (cells) without a landscape */
  grid = false;
  cells: { x: number; y: number; z: number; scale: number; zoom: number; el?: number }[] = [];
  /** 0..1: the first quarter grows over the whole screen and pushes the others out */
  solo = 0;
  /** a camera move in keys: replaces the lazy follow while it is set */
  rail: { t0: number; keys: Shot[] } | null = null;
  /** moments the film's voice and titles hang on */
  onMark: (name: string) => void = () => {};
  private running: { r: Routine; wait: number }[] = [];
  private queue: { at: number; f: () => void }[] = [];
  private slow = 0;
  /** height the airship flies at */
  private alt = 150;

  constructor(readonly w: World, readonly cx: number, readonly cz: number) {
    w.later = (s, f) => void this.queue.push({ at: w.time + s, f });
    this.ship = new Airship(w);
    this.gunship = new GunshipActor(w);
    this.tower = new ArcTower(w);
    this.base = new BaseVehicle(w);
    this.foes = TANKS.map(() => new ShowTank(w, "enemy"));
    this.allies = [0, 1, 2].map(() => new ShowTank(w, "ally"));
    this.tower.x = cx + TOWER_AT.x;
    this.tower.z = cz + TOWER_AT.z;
    this.ship.onBomb = (x, z) => {
      for (const t of this.allies) if (t.visible && !t.dead && Math.hypot(t.x - x, t.z - z) < 62) t.die();
    };
  }

  play(id: ActionId) {
    this.running = [];
    this.queue = [];
    this.w.arcs.clear();
    this.w.halos.clear();
    this.w.ground.clear();
    this.w.dusk = 0;
    this.slow = 0;
    this.current = id;
    this.caption = "";
    this.zoom = 1;
    this.grid = false;
    this.rail = null;
    this.w.fx.fx.banned = null;
    this.gunship.reset();
    this.base.gap = 11;
    this.alt = 150;
    this.base.fan = 0;
    this.tower.x = this.cx + TOWER_AT.x;
    this.w.fx.clearFires();
    this.ship.reset();
    for (const t of [...this.foes, ...this.allies]) t.reset();
    if (id === "chain" || id === "crash" || id === "film") this.tower.full(); else this.tower.reset();
    if (id === "base" || id === "full") this.base.reset(); else this.homeBase();
    if (id === "airship" || id === "slices") this.base.reset();
    this.look.rate = 50; // cut to the first view
    this.go(this.script(id));
    this.later(0.05, () => (this.look.rate = 1.6));
  }
  private script(id: ActionId): Routine {
    switch (id) {
      case "full": return this.full();
      case "airship": return this.airship();
      case "slices": return this.slices();
      case "base": return this.unfold();
      case "tower": return this.raise();
      case "chain": return this.chain();
      case "crash": return this.crash();
      case "film": return this.film();
    }
  }
  private homeBase() {
    this.base.x = this.cx + BASE_AT.x;
    this.base.z = this.cz + BASE_AT.z;
    this.base.yaw = BASE_AT.yaw;
    this.base.full();
  }
  private go(r: Routine) {
    this.running.push({ r, wait: 0 });
  }
  private later(s: number, f: () => void) {
    this.w.later(s, f);
  }
  private view(x: number, z: number, rate = 1.6) {
    Object.assign(this.look, { x, z, rate });
  }
  /** run f(0..1) over some seconds */
  private *over(s: number, f: (u: number) => void): Routine {
    const t0 = this.w.time;
    for (;;) {
      const u = Math.min(1, (this.w.time - t0) / s);
      f(u);
      if (u >= 1) return;
      yield 0;
    }
  }

  /** the caller's step; returns the time step after slow motion */
  update(dt: number) {
    if (this.slow > 0) { this.slow -= dt; dt *= 0.12; }
    const w = this.w;
    w.time += dt;
    const due = this.queue.filter((q) => q.at <= w.time).sort((a, b) => a.at - b.at);
    this.queue = this.queue.filter((q) => q.at > w.time);
    for (const q of due) q.f();
    for (const j of [...this.running]) {
      j.wait -= dt;
      while (j.wait <= 0) {
        const n = j.r.next();
        if (n.done) { this.running = this.running.filter((k) => k !== j); break; }
        if (n.value === 0) { j.wait = 0; break; }
        j.wait += n.value;
      }
    }
    if (!this.running.length && !this.queue.length) this.current = null;
    this.gunship.update(dt);
    this.ship.update(dt);
    this.tower.update(dt);
    this.base.update(dt);
    for (const t of [...this.foes, ...this.allies]) t.update(dt);
    w.arcs.update(dt);
    return dt;
  }

  // ------------------------------------------------------------ actions
  /** fly along a straight line, easing at the ends when asked */
  private *fly(x0: number, z0: number, x1: number, z1: number, s: number, how: "in" | "out" | "through"): Routine {
    const sh = this.ship;
    sh.yaw = Math.atan2(x1 - x0, z1 - z0);
    sh.visible = true;
    yield* this.over(s, (u) => {
      const k = how === "through" ? u : how === "in" ? 1 - (1 - u) ** 2 : u * u;
      sh.x = this.cx + x0 + (x1 - x0) * k;
      sh.z = this.cz + z0 + (z1 - z0) * k;
      sh.y = this.alt + Math.sin(this.w.time * 1.3) * 3;
      sh.roll = Math.sin(this.w.time * 0.9) * 0.02;
    });
  }
  private *hover(s: number): Routine {
    const sh = this.ship, x = sh.x, z = sh.z;
    yield* this.over(s, (u) => {
      sh.x = x + Math.sin(u * 3) * 5;
      sh.z = z + Math.sin(u * 2) * 3;
      sh.y = this.alt + Math.sin(this.w.time * 1.3) * 3;
    });
  }

  /** the shadow first, then the ship over our tanks, a carpet of bombs under it */
  *airship(): Routine {
    this.caption = tr("飞艇压境", "Airship attack");
    this.view(-10, -45);
    [[-120, 118, 1.9], [-20, 62, 1.7], [86, 8, 2.1]].forEach(([x, z, yaw], i) => this.allies[i].place(this.cx + x, this.cz + z, yaw, 14));
    this.w.fx.sfx("alarm");
    this.w.fx.sfx("drone", this.cx + 200, this.cz - 100);
    const x0 = 560, z0 = -250, x1 = -190, z1 = 150, s = 6.4;
    const vx = (x1 - x0) / s, vz = (z1 - z0) / s;
    for (let i = 0; i < 7; i++) this.later(2.75 + i * 0.34, () => this.ship.drop(vx, vz));
    this.later(3.1, () => { for (const t of this.allies) t.want = 46; });
    yield* this.fly(x0, z0, x1, z1, s, "through");
  }
  /** every sheet of the ship lifts apart and closes again */
  *slices(): Routine {
    this.caption = tr("拆开看：全是一层层纸片", "Pulled apart: nothing but flat slices");
    this.view(30, -95);
    if (!this.ship.visible) yield* this.fly(420, -190, 30, 60, 2.6, "in");
    else this.view(this.ship.x - this.cx, this.ship.z - this.cz - 150);
    this.w.fx.sfx("servo", this.ship.x, this.ship.z);
    this.go(this.hover(3.9));
    yield* this.over(1, (u) => (this.ship.open = ease(u)));
    yield 1.7;
    this.w.fx.sfx("servo", this.ship.x, this.ship.z);
    yield* this.over(0.55, (u) => (this.ship.open = 1 - u ** 3));
    this.w.fx.sfx("slam", this.ship.x, this.ship.z);
    this.w.fx.shake = Math.max(this.w.fx.shake, 0.8);
    yield 0.7;
  }

  /** drives up, stops, stands its walls out, lifts apart, changes sheet by sheet, locks into a base */
  *unfold(): Routine {
    this.caption = tr("基地车展开", "Base unfolds");
    const b = this.base, fx = this.w.fx, s = Math.sin(BASE_AT.yaw), c = Math.cos(BASE_AT.yaw);
    const X = this.cx + BASE_AT.x, Z = this.cz + BASE_AT.z, D = 300, T = 3;
    this.view(BASE_AT.x + 30, BASE_AT.z - 30, this.look.rate);
    b.reset();
    b.visible = true;
    fx.sfx("engine", X, Z);
    b.yaw = BASE_AT.yaw;
    b.x = X - s * D;
    b.z = Z - c * D;
    // speed profile that covers D exactly: steady, then braking over the last second
    const v = D / (T - 0.5), t0 = this.w.time;
    for (let t = 0; t < T; t = this.w.time - t0) { b.speed = v * Math.min(1, Math.max(0.02, T - t)); yield 0; }
    b.speed = 0;
    b.x = X; b.z = Z;
    fx.sfx("clank", X, Z);
    fx.sfx("vent", X, Z);
    fx.dustRing(X, Z, 0.8);
    yield 0.45;
    fx.sfx("servo", X, Z);
    yield* this.over(0.6, (u) => (b.walls = u));
    fx.sfx("clank", X, Z);
    yield 0.12;
    fx.sfx("servo", X, Z);
    yield* this.over(0.75, (u) => (b.open = ease(u)));
    yield 0.35;
    fx.sfx("rise", X, Z);
    for (let i = 0; i < 4; i++) this.later(i * 0.34, () => fx.sfx("clank", X, Z));
    yield* this.over(1.45, (u) => (b.swap = u));
    b.swap = 1;
    yield 0.2;
    yield* this.over(0.34, (u) => { b.open = 1 - u ** 3; b.join = u; });
    b.open = 0;
    b.slam();
    yield 0.35;
    fx.sfx("servo", X, Z);
    yield* this.over(0.95, (u) => { b.crane = Math.min(u, 0.999); b.craneYaw = 0.7 + Math.sin(this.w.time * 0.5) * 0.5 - (1 - ease(u)) * 1.6; });
    b.crane = 1;
    fx.sfx("ready");
    yield 0.6;
  }


  /** prints itself out of the ground, rings drop on, the crown lands and lights up */
  *raise(): Routine {
    this.caption = tr("磁暴塔升起", "Arc tower rises");
    const t = this.tower, fx = this.w.fx;
    this.view(TOWER_AT.x, TOWER_AT.z - 40);
    t.reset();
    this.w.dusk = 0.45;
    this.w.ground.ring(t.x, t.z, 110, 0.8, 0.6);
    yield 0.4;
    fx.sfx("rise", t.x, t.z);
    fx.dustRing(t.x, t.z, 1);
    yield* this.over(1.25, (u) => (t.body = Math.max(0.01, u)));
    for (let k = 0; k < 3; k++) {
      yield* this.over(0.24, (u) => (t.rings[k] = Math.max(0.01, u)));
      fx.sfx("clank", t.x, t.z);
      fx.shake = Math.max(fx.shake, 0.45);
      this.w.arcs.sparks(t.x, 42 + k * 19, t.z + 24, 22, 100);
      this.w.halos.burst(t.x, 42 + k * 19, t.z, 34, new THREE.Color(0.1, 0.42, 0.95), 0.4, 0.2);
    }
    yield* this.over(0.32, (u) => (t.crown = Math.min(0.999, Math.max(0.01, u))));
    t.crown = 1;
    fx.sfx("slam", t.x, t.z);
    fx.shake = Math.max(fx.shake, 1);
    this.w.arcs.sparks(t.x, 118, t.z, 90, 170);
    // ignition: a pillar of light, a shock ring, bolts thrown out over the snow
    fx.sfx("online", t.x, t.z);
    this.w.ground.ring(t.x, t.z, 300, 1.1, 0.8);
    for (let i = 0; i < 3; i++) this.later(i * 0.07, () => {
      const a = i * 2.4 + 0.5, p = new THREE.Vector3(t.x + Math.sin(a) * 135, 2, t.z + Math.cos(a) * 115);
      this.w.arcs.strike(() => t.corePos(), () => p, 0.36, 2, 1.2);
      this.w.arcs.sparks(p.x, 4, p.z, 16, 90);
      this.w.halos.burst(p.x, 3, p.z, 22, new THREE.Color(0.1, 0.42, 0.95), 0.6, 0.3);
    });
    yield* this.over(0.95, (u) => { t.beam = 0.75 * (u < 0.12 ? u / 0.12 : 1 - Math.min(1, (u - 0.12) / 0.6) ** 1.5); t.charge = 0.7 * Math.sin(Math.min(1, u * 1.1) * Math.PI); });
    t.beam = 0; t.charge = 0;
    this.w.dusk = 0;
    yield 0.45;
  }

  private *load(s: number): Routine {
    const t = this.tower;
    this.w.dusk = 0.6;
    this.w.fx.sfx("charge", t.x, t.z);
    this.later(s * 0.8, () => this.w.ground.ring(t.x, t.z, 130, 0.5, 0.6));
    yield* this.over(s, (u) => { t.charge = u ** 1.6; this.w.fx.shake = Math.max(this.w.fx.shake, u * 0.6); });
    yield 0.12; // a breath before the strike
  }

  private zapTank(f: ShowTank, a: () => THREE.Vector3, b: () => THREE.Vector3) {
    const w = this.w, fx = w.fx;
    w.arcs.strike(a, b, 0.85, 4, 1);
    fx.sfx("zap", f.x, f.z);
    fx.glow(f.x, 40, f.z, 1.6, 0.25, 130, 0xd4ecff);
    fx.shake = Math.max(fx.shake, 1.5);
    w.ground.ring(f.x, f.z, 80, 0.4, 0.6);
    f.zap();
    w.arcs.sparks(f.x, 30, f.z, 34, 120);
    this.later(0.2, () => { f.die(); this.slow = Math.max(this.slow, 0.07); });
  }
  /** three tanks close in and fire; one bolt jumps through all of them */
  *chain(): Routine {
    this.caption = tr("电弧连劈", "Chain lightning");
    const t = this.tower, w = this.w, fx = w.fx;
    this.view(130, 20);
    fx.sfx("alarm");
    this.foes.forEach((f, i) => {
      const p = TANKS[i];
      f.place(this.cx + p.x + 300, this.cz + p.z + 30, Math.atan2(-300, -30), 0);
      f.speed = f.want = 100;
      this.later(3 + i * 0.06, () => (f.want = 0));
    });
    yield 2.9;
    this.foes.forEach((f, i) => this.later(i * 0.22, () => f.shoot(t.x + 34 + i * 12, t.z + 40 - i * 34, 1)));
    yield 0.6;
    yield* this.load(1.6);
    let from = () => t.corePos();
    for (const f of this.foes) {
      const a = from, b = () => f.centre();
      this.zapTank(f, a, b);
      from = b;
      yield 0.27;
    }
    // the current keeps running through all three before it lets go
    yield* this.over(0.8, (u) => (t.charge = 1 - u));
    fx.sfx("vent", t.x, t.z);
    w.dusk = 0;
    yield 1.6;
  }

  /** the ship comes back for the tower and is shot out of the sky */
  *crash(): Routine {
    this.caption = tr("击落飞艇", "Airship crash");
    const sh = this.ship, t = this.tower, w = this.w, fx = w.fx;
    this.view(120, -60);
    sh.reset();
    fx.sfx("alarm");
    fx.sfx("drone", this.cx + 220, this.cz - 60);
    yield* this.fly(690, -130, 250, 26, 3.6, "in");
    this.go(this.hover(3.1));
    yield 0.2;
    yield* this.load(1.6);
    const spots = [new THREE.Vector3(26, 62, 60), new THREE.Vector3(-20, 80, 4), new THREE.Vector3(10, 84, -78)];
    for (const [i, p] of spots.entries()) {
      w.arcs.strike(() => t.corePos(), () => sh.at(p.x, p.y, p.z), i === 2 ? 0.8 : 0.42, i === 2 ? 5 : 3, 1);
      fx.sfx("zap", sh.x, sh.z);
      fx.glow(sh.x, 120, sh.z, 1, 0.25, 200, 0xd4ecff);
      sh.hit(p);
      fx.shake = Math.max(fx.shake, 1.2);
      yield i === 2 ? 0.25 : 0.42;
    }
    this.slow = 0.12;
    this.go(this.over(0.8, (u) => (t.charge = 1 - u)));
    this.later(1, () => (w.dusk = 0.2));
    this.view(150, 60, 1.2);
    yield* this.fall();
    yield 2.6;
  }
  /** down: slow at first, nose dropping, rolling towards the camera */
  private *fall(T = 2.3): Routine {
    const sh = this.ship, w = this.w, fx = w.fx;
    const x = sh.x, z = sh.z, y = sh.y, yaw = sh.yaw;
    sh.state = "falling";
    for (let i = 0; i < 5; i++) this.later((0.11 + i * 0.156) * T, () => {
      const p = sh.at((i % 2 ? 1 : -1) * 40, 60, 90 - i * 42);
      fx.explode(p.x, p.y, p.z, 1.5, false);
    });
    yield* this.over(T, (u) => {
      const k = u * u;
      sh.y = y + (4 - y) * k;
      sh.x = x + 40 * u;
      sh.z = z + 74 * u;
      sh.yaw = yaw + 0.5 * k;
      sh.pitch = 0.26 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.5) * (1 - ease((u - 0.86) / 0.14));
      sh.roll = 0.3 * k * (1 - ease((u - 0.86) / 0.14) * 0.6);
      sh.power = 1 - u;
    });
    fx.shake = 2.6;
    w.dusk = 0;
    w.halos.burst(sh.x, 30, sh.z, 110, new THREE.Color(1, 0.5, 0.12), 0.35, 0.4);
    this.slow = 0.1;
    sh.crash();
    const r = sh.roll;
    yield* this.over(1.1, (u) => { sh.slump = easeOutQuad(u); sh.roll = r * (1 - u); sh.open = Math.sin(Math.min(1, u * 1.5) * Math.PI) * 0.55; });
  }

  /** a bomb that lands on a given spot */
  private bombAt(x: number, z: number) {
    const sh = this.ship, from = sh.at(0, 2, 14), T = (Math.sqrt(100 + 420 * (from.y - 4)) - 10) / 210;
    sh.drop((x - from.x) / T / 0.8, (z - from.z) / T / 0.8);
  }
  /** each star alone in its own quarter of the screen, far from the others, nothing else in sight */
  private studio(on: boolean) {
    const { cx, cz, w, gunship: g, tower: t, base: b, ship: s } = this;
    this.grid = on;
    this.solo = 0;
    w.fx.sweep();
    w.arcs.clear();
    w.halos.clear();
    w.ground.clear();
    w.dusk = 0;
    w.fx.fx.banned = on ? SNOW : null;
    for (const k of [...this.foes, ...this.allies]) k.reset();
    g.reset();
    s.reset();
    t.full();
    if (!on) {
      this.homeBase();
      b.fan = 0;
      b.gap = 11;
      t.x = cx + TOWER_AT.x;
      return;
    }
    const X = [0, 1, 2, 3].map((i) => cx + (i - 1.5) * 700);
    Object.assign(g, { visible: true, x: X[0], y: 40, z: cz, yaw: 0.6 });
    t.x = X[1];
    b.full();
    Object.assign(b, { x: X[2], z: cz, gap: 4 });
    Object.assign(s, { visible: true, x: X[3], y: 430, z: cz, yaw: -1.5, gap: 4 });
    // where each quarter looks (a little inwards, so the unit stands clear of the middle), size of its pixels, air round it
    this.cells = [{ x: X[0] + 8, y: 54, z: cz, scale: 3, zoom: 1.15 }, { x: X[1] - 14, y: 72, z: cz, scale: 2, zoom: 1.4 }, { x: X[2] + 18, y: 44, z: cz, scale: 2, zoom: 1.5 }, { x: X[3] - 14, y: 484, z: cz, scale: 2, zoom: 1.5 }];
  }
  /** the stars keep turning for as long as the grid is up */
  private *turntable(s: number, yaw: number): Routine {
    const { gunship: g, base: b, ship: a, w } = this, g0 = g.yaw, t0 = w.time;
    let spin = g0, last = t0;
    while (w.time - t0 < s && this.grid) {
      const t = w.time - t0;
      // alone on the screen it comes round to its broad side and only sways, so every sheet shows its shape
      const dt = w.time - last, side = -1.12 + Math.sin(t * 1.3) * 0.16;
      last = w.time;
      if (this.solo > 0) spin += (side - Math.atan2(Math.sin(spin), Math.cos(spin))) * (1 - Math.exp(-dt * 5));
      else spin += dt * 1.15;
      g.yaw = spin;
      g.roll = Math.sin(t * 1.4) * 0.08 * (1 - this.solo);
      b.yaw = yaw + t * 0.42;
      a.yaw = -1.52 + Math.sin(t * 0.8 + 0.4) * 0.42;
      a.y = 430 + Math.sin(t * 1.6) * 3;
      a.roll = Math.sin(t * 0.9) * 0.03;
      yield 0;
    }
  }
  /** bolts from the crown to the foot of the tower */
  private discharge(n: number, k = 0.8) {
    const { tower: t, w } = this;
    w.fx.sfx("zap", t.x, t.z);
    for (let i = 0; i < n; i++) this.later(i * 0.05, () => {
      const a = i * 2.4 + 0.5, p = new THREE.Vector3(t.x + Math.sin(a) * 96, 3, t.z + Math.cos(a) * 70);
      w.arcs.strike(() => t.corePos(), () => p, 0.34, 2, 1);
      w.arcs.sparks(p.x, 4, p.z, 14, 90);
    });
    this.go(this.over(0.7, (u) => (t.charge = k * Math.sin(u * Math.PI))));
  }
  private burst(s = 0.42) {
    this.gunship.gun = s;
    this.w.fx.sfx("burst", this.gunship.x, this.gunship.z);
  }

  /** the short film: four quarters -> all of it is paper -> one real fight -> four quarters */
  *film(): Routine {
    const { ship: sh, tower: t, base: b, gunship: g, w, cx, cz } = this, fx = w.fx;
    // ---- 1. grid: guns, bolt, unfolding, bombs, one after the other; everything lands on the last word
    this.studio(true);
    Object.assign(b, { swap: 0, crane: 0, join: 0, walls: 0 });
    this.go(this.turntable(9, 0.15));
    this.later(0.12, () => this.burst(0.5));
    this.later(0.62, () => this.discharge(3));
    this.go(this.changeBase());
    [1.15, 1.32, 1.49].forEach((s) => this.later(s, () => sh.drop(-30, 10)));
    [1.5, 1.6, 1.72, 1.82].forEach((s, i) => this.later(s, () => g.launch([0, 3, 1, 2][i], () => g.at(0, 30, 900), () => {})));
    yield 2.3;
    this.onMark("name");
    fx.sfx("slam");
    this.burst(0.45);
    this.discharge(5, 1);
    yield 0.72;
    // ---- 2. one of them stands for all: its quarter takes the screen, then it is pulled up into its sheets
    this.onMark("solo");
    fx.sfx("servo");
    const cell = this.cells[0], from0 = { ...cell };
    yield* this.over(0.5, (u) => {
      const k = ease(u);
      this.solo = k;
      cell.x = from0.x - 8 * k;
      cell.zoom = from0.zoom + (0.66 - from0.zoom) * k;
      cell.y = from0.y - 2 * k;
    });
    yield 0.8;
    this.onMark("reveal");
    fx.sfx("rise");
    const pull = (k: number) => {
      g.open = k;
      const q = 1 - (1 - k) ** 2.6; // the camera is ahead of the top sheet
      Object.assign(cell, { y: from0.y - 2 + 80 * q, zoom: 0.66 + 0.26 * q, el: Math.PI / 4 - 0.42 * q });
    };
    [0.08, 0.24, 0.4, 0.56].forEach((d) => this.later(d, () => fx.sfx("clank")));
    yield* this.over(0.85, pull);
    yield 1.05;
    fx.sfx("servo");
    yield* this.over(0.28, (u) => pull(1 - u * u));
    g.open = 0;
    this.onMark("closed");
    fx.sfx("slam");
    this.later(0.2, () => this.burst(0.4));
    yield 0.67;

    // ---- 3. the story: base, tower, attack from the ground, attack from the air, help, the strike. One moving shot.
    this.studio(false);
    this.onMark("battle");
    const B0 = w.time, until = (t: number) => Math.max(0.001, B0 + t - w.time);
    this.rail = { t0: B0, keys: [
      [0, -262, -120, 0.8, -0.5, 0.7], [1.1, -178, 0, 0.72, -0.28, 0.72], [2.6, -160, -14, 0.76, 0.06, 0.78], // the vehicle, then the base
      [3.3, 6, -40, 0.72, 0.24, 0.74], [4.4, 30, -62, 0.8, 0.45, 0.68], [4.8, 40, -50, 0.98, 0.42, 0.72], // round the rising tower
      [5.6, 400, 50, 0.92, 0.12, 0.7], [6.6, 236, 34, 0.98, -0.06, 0.72], // over to the tanks and in with them
      [7.4, 330, -170, 1.2, -0.24, 0.7], [8.5, 130, -56, 1.34, -0.1, 0.8], // up to the airship, back with it
      [9.3, -40, -110, 1.12, 0.12, 0.74], [10.3, 110, -96, 1.2, 0.16, 0.76], // the gunship comes through
      [11, -14, -140, 0.6, 0.3, 0.74], [11.9, -40, -132, 0.5, 0.48, 0.74], // the crown
      [12.2, 150, -44, 1.24, 0.2, 0.78], [13.4, 176, -76, 1.16, 0, 0.78], // the strike
      [14.2, 200, -58, 1.1, -0.14, 0.76], [15.1, 244, 14, 0.98, -0.3, 0.72], [17.2, 236, 20, 1.2, -0.42, 0.76], // down with the airship
    ] };
    this.alt = 150;
    t.reset();
    b.reset();
    const s0 = Math.sin(BASE_AT.yaw), c0 = Math.cos(BASE_AT.yaw), X = cx + BASE_AT.x, Z = cz + BASE_AT.z;
    Object.assign(b, { visible: true, yaw: BASE_AT.yaw });
    fx.sfx("engine", X, Z);
    yield* this.over(1.1, (u) => { const k = 190 * (1 - u) ** 1.7; b.x = X - s0 * k; b.z = Z - c0 * k; b.speed = u < 1 ? 60 * (1 - u) : 0; });
    Object.assign(b, { x: X, z: Z, speed: 0 });
    fx.sfx("clank", X, Z);
    fx.dustRing(X, Z, 0.8);
    this.later(0.45, () => this.onMark("unfold"));
    this.go(this.changeBase(0));
    yield until(2.75);

    // the tower prints itself upwards
    fx.sfx("rise", t.x, t.z);
    fx.dustRing(t.x, t.z, 1);
    w.dusk = 0.3;
    yield* this.over(0.85, (u) => (t.body = Math.max(0.01, u)));
    for (let k = 0; k < 3; k++) {
      yield* this.over(0.15, (u) => (t.rings[k] = Math.max(0.01, u)));
      fx.sfx("clank", t.x, t.z);
      w.arcs.sparks(t.x, 42 + k * 19, t.z + 24, 16, 100);
    }
    yield* this.over(0.22, (u) => (t.crown = Math.min(0.999, Math.max(0.01, u))));
    t.crown = 1;
    this.onMark("ignite");
    fx.sfx("slam", t.x, t.z);
    fx.sfx("online", t.x, t.z);
    fx.shake = Math.max(fx.shake, 1);
    w.ground.ring(t.x, t.z, 300, 1.1, 0.8);
    this.discharge(3, 0.6);
    this.go(this.over(0.7, (u) => (t.beam = 0.75 * (u < 0.12 ? u / 0.12 : 1 - Math.min(1, (u - 0.12) / 0.6) ** 1.5))));
    this.later(0.7, () => { t.beam = 0; w.dusk = 0; });

    // three tanks roll in and open fire
    this.foes.forEach((f, i) => {
      const p = TANKS[i];
      f.place(cx + p.x + 345, cz + p.z + 24, Math.atan2(-345, -24), 150);
      this.later(2 + i * 0.07, () => (f.want = 0));
      [0, 1.35].forEach((d) => this.later(2.25 + d + i * 0.17, () => f.shoot(t.x + 40 + i * 10, t.z + 44 - i * 30, 1)));
    });
    yield until(4.95);
    this.onMark("foes");
    fx.sfx("alarm");
    fx.sfx("engine", cx + 330, cz + 40);

    // its shadow first, then the airship itself; bombs in front of the base
    yield until(6.2);
    fx.sfx("drone", cx + 260, cz - 60);
    this.go(this.fly(690, -330, 222, 4, 2.5, "in"));
    [[-70, 118], [-14, 132], [44, 112]].forEach(([x, z], i) => this.later(1.75 + i * 0.2, () => this.bombAt(cx + x, cz + z)));

    // the gunship answers
    yield until(8.9);
    this.onMark("gunship");
    this.go(this.sortie());
    yield until(10.9);
    w.dusk = 0.6;
    fx.sfx("charge", t.x, t.z);
    yield* this.over(1, (u) => { t.charge = u ** 1.4; fx.shake = Math.max(fx.shake, u * 0.5); });
    yield 0.1;
    this.onMark("strike");
    let from = () => t.corePos();
    for (const f of this.foes) {
      const p = from, q = () => f.centre();
      this.zapTank(f, p, q);
      from = q;
      yield 0.21;
    }
    yield 0.1;
    const spots = [new THREE.Vector3(26, 62, 60), new THREE.Vector3(-20, 80, 4), new THREE.Vector3(10, 84, -78)];
    for (const [i, p] of spots.entries()) {
      w.arcs.strike(() => t.corePos(), () => sh.at(p.x, p.y, p.z), i === 2 ? 0.7 : 0.36, i === 2 ? 5 : 3, 1);
      fx.sfx("zap", sh.x, sh.z);
      fx.glow(sh.x, 120, sh.z, 1, 0.25, 200, 0xd4ecff);
      sh.hit(p);
      fx.shake = Math.max(fx.shake, 1.2);
      yield i === 2 ? 0.2 : 0.24;
    }
    this.slow = 0.07;
    this.go(this.over(0.8, (u) => (t.charge = 1 - u)));
    this.later(1, () => (w.dusk = 0.2));
    yield* this.fall(1.7);
    yield 0.7;
    this.rail = null;

    // ---- 4. the four quarters again, under the closing words
    this.studio(true);
    this.onMark("outro");
    this.go(this.turntable(6.3, 0.5));
    this.later(0.25, () => this.burst(0.4));
    this.later(0.95, () => this.discharge(4, 0.9)); // "open source"
    this.later(1.9, () => sh.drop(-30, 10));
    this.later(2.1, () => sh.drop(-30, 10));
    this.later(2.72, () => { this.burst(0.4); this.discharge(3); }); // "skill"
    [3.7, 3.82].forEach((s, i) => this.later(s, () => g.launch(i * 3, () => g.at(0, 30, 900), () => {})));
    yield 4.74;
    fx.sfx("slam");
    this.burst(0.5);
    this.discharge(5, 1);
    yield 1.6;
  }
  /** the vehicle turns into the base while it stands on its turntable */
  private *changeBase(wait = 0.3): Routine {
    const b = this.base, fx = this.w.fx;
    if (wait) yield wait;
    fx.sfx("servo", b.x, b.z);
    yield* this.over(0.26, (u) => (b.walls = u));
    yield* this.over(0.34, (u) => (b.open = ease(u)));
    fx.sfx("rise", b.x, b.z);
    yield* this.over(1.02, (u) => (b.swap = u));
    b.swap = 1;
    yield 0.1;
    yield* this.over(0.26, (u) => { b.open = 1 - u ** 3; b.join = u; });
    b.open = 0;
    b.slam();
    yield* this.over(0.6, (u) => (b.crane = Math.min(u, 0.999)));
    b.crane = 1;
  }
  /** the gunship sweeps in from the left, empties its racks into the airship and holds there, guns running */
  private *sortie(): Routine {
    const { gunship: g, ship: s, w, cx, cz } = this, fx = w.fx;
    const rnd = () => s.at((Math.random() - 0.5) * 40, 50, 40 + Math.random() * 50);
    Object.assign(g, { visible: true, z: cz - 60, y: 84 });
    g.aim = rnd;
    [0, 3, 1, 2].forEach((n, i) => this.later(0.75 + i * 0.13, () => {
      const spot = new THREE.Vector3((i % 2 ? 1 : -1) * 22, 62 + i * 8, 88 - i * 34);
      g.launch(n, () => s.at(spot.x, spot.y, spot.z), (p) => { fx.explode(p.x, p.y, p.z, 1.5, false); fx.shake = Math.max(fx.shake, 0.8); });
    }));
    this.later(0.35, () => this.burst(0.6));
    this.later(1.5, () => this.burst(0.5));
    yield* this.over(1.5, (u) => {
      const k = 1 - (1 - u) ** 2;
      g.x = cx - 480 + 374 * k;
      g.z = cz - 60 - 66 * k;
      g.y = 84 + 18 * k;
      g.yaw = Math.atan2(s.x - g.x, s.z - g.z);
      g.tilt = 0.4 * (1 - k);
      g.pitch = 0.2 * (1 - k) - 0.1 * Math.sin(u * Math.PI);
      g.roll = -0.25 * Math.sin(u * Math.PI);
    });
    const x = g.x, z = g.z, t0 = w.time;
    while (!this.grid) {
      const t = w.time - t0;
      g.x = x + Math.sin(t * 1.1) * 7;
      g.z = z + Math.sin(t * 0.8) * 5;
      g.roll = Math.sin(t * 1.1 + 1.6) * -0.06;
      yield 0;
    }
  }

  *full(): Routine {
    yield* this.airship();
    yield* this.fly(this.ship.x - this.cx, this.ship.z - this.cz, this.ship.x - this.cx - 34, this.ship.z - this.cz + 18, 0.5, "in");
    yield* this.slices();
    this.go(this.fly(this.ship.x - this.cx, this.ship.z - this.cz, this.ship.x - this.cx - 420, this.ship.z - this.cz + 220, 3.4, "out"));
    yield 1.5;
    // cut: same place later, the snow is clear
    for (const t of this.allies) t.reset();
    this.ship.reset();
    this.w.fx.clearFires();
    this.running = this.running.slice(0, 1);
    this.view(BASE_AT.x + 30, BASE_AT.z - 30, 50);
    this.later(0.05, () => (this.look.rate = 1.4));
    yield* this.unfold();
    yield* this.raise();
    yield* this.chain();
    yield* this.crash();
    this.caption = "";
    this.view(60, 40, 0.8);
    yield 2.5;
  }



}
const easeOutQuad = (u: number) => 1 - (1 - u) ** 2;
