// 一个单位 = 若干切片部件 + 通用动作。特殊动作写在单位目录的 script 里，见 references/motion.md。
import * as THREE from "three";
import { StackKind, loadImage } from "./stack.js";
import { rand } from "./fx.js";

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t) => t * t * (3 - 2 * t);
const approach = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-rate * dt));
const angleDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

const WRECK = new THREE.Color(0.32, 0.29, 0.28);
const CLEAN = new THREE.Color(1, 1, 1);
const FAN_SPEED = 13; // 弧度/秒；60 帧下每帧约 12°，再快会看起来倒转
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const ONE = new THREE.Vector3(1, 1, 1);

async function json(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`读取失败（${r.status}）：${url}`);
  return r.json();
}

export class Unit {
  static async load(name, scene, fx) {
    const base = new URL(`../units/${name}/`, import.meta.url).href;
    const [data, meta] = await Promise.all([json(`${base}unit.json`), json(`${base}slices/slices.json`)]);
    const missing = data.parts.find((p) => !meta[p.id]);
    if (missing) throw new Error(`部件「${missing.id}」还没有切片，请运行 paper.py slice`);
    const images = await Promise.all(data.parts.map((p) => loadImage(`${base}slices/${p.id}.png`)));
    const script = data.script ? (await import(`${base}${data.script}`)).default : null;
    return new Unit(name, data, meta, images, script, scene, fx);
  }

  constructor(name, data, meta, images, script, scene, fx) {
    Object.assign(this, { name, data, fx, actions: script?.actions ?? {}, setup: script?.setup ?? null });
    this.kinds = [];
    this.nodes = [];
    data.parts.forEach((part, i) => {
      const mounts = part.mounts ?? [part.mount ?? "auto"];
      const kind = new StackKind(meta[part.id], images[i], mounts.length, part.spinRadius ?? 0);
      this.kinds.push(kind);
      scene.add(kind.mesh);
      const parent = i === 0 ? null : this.nodes.find((n) => n.part.id === part.parent);
      const c = part.pivot === "auto" ? kind.centroid(0) : { x: part.pivot?.[0] ?? 0, y: part.pivot?.[1] ?? 0 };
      mounts.forEach((mount, k) => {
        this.nodes.push({
          id: k ? `${part.id}-${k + 1}` : part.id, part, kind, parent, pivot: c,
          stack: kind.alloc(c),
          mount: parent ? this.mountOf(mount, parent) : new THREE.Vector3(),
          world: new THREE.Matrix4(),
          yaw: 0, spin: 0, recoil: 0, pop: null,
          // 给自定义动作用：附加位移、附加旋转、逐层变形
          offset: new THREE.Vector3(), rot: new THREE.Euler(0, 0, 0, "YXZ"), layer: null,
        });
      });
    });
    this.root = this.nodes[0];
    let top = 0;
    for (const n of this.nodes) {
      n.baseY = (n.parent?.baseY ?? 0) + n.mount.y;
      top = Math.max(top, n.baseY + n.kind.info.slices);
    }
    this.height = top;
    this.diagonal = Math.max(...this.nodes.map((n) => Math.hypot(n.kind.info.w, n.kind.info.h) + 2 * Math.hypot(n.mount.x, n.mount.z)));
    this.spreadGap = 3; // 拆层后每层额外拉开的倍数，由展示页按画面高度设置
    this.x = this.z = 0;
    this.yaw = 0.6;
    this.time = 0;
    this.restore();
  }

  /** "auto"：装在父部件顶面的中心，下沉 3 层，避免露缝 */
  mountOf(mount, parent) {
    if (mount !== "auto") return new THREE.Vector3(...mount);
    const n = parent.kind.info.slices, c = parent.kind.centroid(n - 1);
    return new THREE.Vector3(c.x - parent.pivot.x, n - 3, c.y - parent.pivot.y);
  }

  part(id) {
    const n = this.nodes.find((k) => k.id === id);
    if (!n) throw new Error(`没有部件「${id}」`);
    return n;
  }

  get air() {
    return this.data.kind === "air";
  }
  get mobile() {
    return this.data.kind !== "building";
  }
  get armed() {
    return (this.data.weapon ?? "none") !== "none";
  }

  restore() {
    Object.assign(this, {
      alt: this.air ? this.data.altitude ?? 46 : 0, pitch: 0, roll: 0, jolt: 0, speed: 0, vy: 0,
      moving: false, dead: false, grounded: false, spreadOn: false, spread: 0, build: 1, building: false,
      sink: 0, hurt: 0, aimHold: 0, trackAcc: 0, running: null,
    });
    for (const n of this.nodes) {
      n.pop = null;
      n.recoil = n.yaw = 0;
      n.stack.tint(CLEAN);
    }
    this.resetPose();
    this.fx.clear();
    this.write();
  }

  /** 内置动作：move spread build fire hit destroy；其他名字交给单位自己的 script */
  run(action) {
    if (action === "restore") return this.restore();
    if (this.dead) return;
    if (action === "move") {
      if (this.mobile) this.moving = !this.moving;
    } else if (action === "spread") {
      this.spreadOn = !this.spreadOn;
      if (this.spreadOn) this.moving = false;
    } else if (action === "build") {
      this.build = 0;
      this.building = true;
      this.moving = this.spreadOn = false;
    } else if (action === "fire") this.fire();
    else if (action === "hit") this.hit();
    else if (action === "destroy") this.destroy();
    else if (this.actions[action]) {
      if (this.running && !this.running.act.hold) this.resetPose();
      this.running = { act: this.actions[action], t: 0 };
    } else throw new Error(`没有动作「${action}」`);
  }

  resetPose() {
    for (const n of this.nodes) {
      n.offset.set(0, 0, 0);
      n.rot.set(0, 0, 0);
      n.layer = null;
    }
    this.setup?.(this);
  }

  muzzles() {
    const out = [];
    for (const n of this.nodes)
      for (const m of n.part.muzzles ?? []) out.push([n, new THREE.Vector3(...m)]);
    if (!out.length) {
      const n = this.nodes.find((k) => k.part.motion === "aim") ?? this.root;
      out.push([n, new THREE.Vector3(0, n.kind.info.slices * 0.45, n.kind.info.h / 2 - n.pivot.y)]);
    }
    return out;
  }

  fire() {
    if (!this.armed) return;
    const { weapon } = this.data;
    this.aimHold = 1;
    for (const [n, local] of this.muzzles()) {
      const from = local.applyMatrix4(n.world);
      const dir = new THREE.Vector3(0, 0, 1).transformDirection(n.world);
      const yaw = Math.atan2(dir.x, dir.z), side = new THREE.Vector3(dir.z, 0, -dir.x);
      const at = (d, s = 0) => new THREE.Vector3(from.x, 4, from.z).addScaledVector(dir.clone().setY(0).normalize(), d).addScaledVector(side, s);
      n.recoil = 1;
      if (weapon === "arc") {
        // 链式电弧：一次连到三个落点
        const hits = [at(80, -20), at(115, 14), at(150, -8)];
        [from, ...hits.slice(0, 2)].forEach((a, i) => this.fx.bolt(a, hits[i]));
      } else {
        this.fx.muzzle(from, yaw);
        this.fx.shoot(from, at(150), { missile: weapon === "missile" });
      }
    }
  }

  center(k = 0.5) {
    return new THREE.Vector3(this.x, this.alt + this.height * k, this.z);
  }

  hit() {
    const c = this.center();
    this.hurt = 0.09;
    this.jolt = 1;
    this.fx.sparks(c.x, c.y, c.z, 22);
    this.fx.flash(c.x, c.y, c.z, 18);
    this.fx.shake = Math.max(this.fx.shake, 1.5);
  }

  destroy() {
    Object.assign(this, { dead: true, moving: false, spreadOn: false, spread: 0, build: 1, building: false, running: null });
    // 爆点放在车顶以上，低了火光会被车身挡住
    const s = clamp(this.diagonal / 50, 0.8, 2.4), c = this.center(0.85);
    this.fx.explode(c.x, c.y, c.z, s);
    for (const n of this.nodes) n.stack.tint(WRECK);
    if (this.air) {
      this.vy = 20;
      return;
    }
    this.fx.burn(c.x, this.root.kind.info.slices + 2, c.z, 10, s * 0.8);
    for (const n of this.nodes) {
      if (!n.part.pop || !n.parent) continue;
      const a = rand(0, Math.PI * 2), v = rand(30, 60), p = new THREE.Vector3().setFromMatrixPosition(n.world);
      n.pop = { p, v: new THREE.Vector3(Math.cos(a) * v, rand(120, 180), Math.sin(a) * v), yaw: this.yaw + n.yaw, rx: 0, spin: (Math.random() < 0.5 ? -1 : 1) * rand(5, 9), landed: false };
    }
  }

  update(dt) {
    const { fx } = this;
    this.time += dt;
    this.hurt = Math.max(0, this.hurt - dt);
    for (const k of this.kinds) k.uniforms.whiten.value = this.hurt > 0 ? 0.85 : 0;
    this.jolt = approach(this.jolt, 0, 7, dt);
    this.aimHold = Math.max(0, this.aimHold - dt);
    this.spread = clamp(this.spread + (this.spreadOn ? dt : -dt) / 1.4);
    if (this.building && (this.build += dt / 2.2) >= 1) {
      this.build = 1;
      this.building = false;
      fx.snow(this.x, this.z, 30, 40);
      fx.shake = Math.max(fx.shake, 1);
    }
    if (this.running) {
      const r = this.running, d = r.act.duration ?? 1;
      r.t = Math.min(1, r.t + dt / d);
      r.act.run(this, r.t, dt, fx);
      if (r.t >= 1 && this.running === r) {
        this.running = null;
        if (!r.act.hold) this.resetPose();
      }
    }
    if (this.dead) this.updateWreck(dt);
    else {
      this.updateMove(dt);
      for (const n of this.nodes) {
        n.recoil = Math.max(0, n.recoil - dt * 6);
        if (n.part.motion === "aim") {
          const want = this.moving ? 0 : Math.sin(this.time * 0.5) * 0.6;
          if (this.aimHold <= 0) n.yaw += clamp(angleDelta(n.yaw, want), -1.5 * dt, 1.5 * dt);
        }
        if (n.part.motion === "spin") n.spin += (n.part.spinSpeed ?? (n.part.spinRadius ? FAN_SPEED : 1.5)) * dt;
      }
    }
    this.write();
    if (this.air && !this.dead && this.build >= 1) this.jets(dt);
  }

  /** 绕原点画圈行驶或飞行，这样永远不会开出画面里的空地 */
  updateMove(dt) {
    const R = this.air ? 120 : 80, top = this.data.speed ?? (this.air ? 95 : 42);
    this.speed = approach(this.speed, this.moving ? top : 0, this.moving ? 2 : 4, dt);
    let turn = 0;
    if (this.moving) {
      const r = Math.hypot(this.x, this.z), want = Math.atan2(this.x, this.z) + Math.PI / 2 + clamp((r - R) / 40, -1, 1) * Math.PI / 4;
      turn = clamp(angleDelta(this.yaw, want), -1.4 * dt, 1.4 * dt);
      this.yaw += turn;
    }
    this.x += Math.sin(this.yaw) * this.speed * dt;
    this.z += Math.cos(this.yaw) * this.speed * dt;
    if (this.air) {
      this.alt = (this.data.altitude ?? 46) + Math.sin(this.time * 1.7) * 2;
      this.pitch = approach(this.pitch, (this.speed / top) * 0.16, 3, dt);
      this.roll = approach(this.roll, dt ? clamp((-turn / dt) * 0.35, -0.4, 0.4) : 0, 3, dt);
      return;
    }
    if (this.mobile && this.speed > 5) {
      this.trackAcc += this.speed * dt;
      const { w, h } = this.root.kind.info, c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      if (this.trackAcc > 3) {
        this.trackAcc = 0;
        for (const k of [-1, 1]) {
          const half = (w / 2 - 7) * k;
          if (this.data.tracks !== false) this.fx.tracks.add(this.x + c * half, this.z - s * half, this.yaw);
          if (Math.random() < 0.6) this.fx.snow(this.x + c * half - s * h * 0.4, this.z - s * half - c * h * 0.4, 1, 16);
        }
      }
    }
  }

  jets(dt) {
    for (const n of this.nodes) {
      if (!n.part.jet) continue;
      const p = _v.setFromMatrixPosition(n.world);
      for (let i = 0; i < 3; i++)
        this.fx.dots.emit(i ? "#56d6e8" : "#eaffff", p.x + rand(-3, 3), p.y - 1, p.z + rand(-3, 3), 0, -rand(50, 90), 0, rand(0.08, 0.16), 2);
      if (this.alt < 70 && Math.random() < dt * 25) this.fx.snow(p.x, p.z, 1, 30);
    }
  }

  updateWreck(dt) {
    const { fx } = this;
    if (this.air && !this.grounded) {
      // 失控旋转下坠，落地再炸一次
      this.vy -= 90 * dt;
      this.alt += this.vy * dt;
      this.yaw += 3.2 * dt;
      this.roll = approach(this.roll, 0.45, 2, dt);
      if (Math.random() < dt * 40) fx.puff(this.x, this.alt + this.height * 0.5, this.z, 14);
      if (this.alt <= 0) {
        this.alt = 0;
        this.grounded = true;
        this.roll = 0.12;
        this.pitch = 0.08;
        const s = clamp(this.diagonal / 60, 0.8, 2.4);
        fx.explode(this.x, this.height * 0.8, this.z, s);
        fx.burn(this.x, this.height * 0.8, this.z, 10, s * 0.8);
      }
    }
    if (this.data.kind === "building" && this.sink < 1) {
      const before = Math.floor(this.sink * 4);
      this.sink = Math.min(1, this.sink + dt / 1.6);
      this.roll = this.sink * 0.05;
      if (Math.floor(this.sink * 4) > before) {
        const { w, h } = this.root.kind.info;
        fx.explode(this.x + rand(-w, w) * 0.35, this.height * rand(0.2, 0.6), this.z + rand(-h, h) * 0.35, 0.8);
      }
    }
    for (const n of this.nodes) {
      const p = n.pop;
      if (!p || p.landed) continue;
      p.v.y -= 260 * dt;
      p.p.addScaledVector(p.v, dt);
      p.rx += p.spin * dt;
      p.yaw += p.spin * 0.6 * dt;
      if (Math.random() < dt * 40) fx.puff(p.p.x, p.p.y, p.p.z, 7);
      if (p.p.y <= 4 && p.v.y < 0) {
        p.p.y = 4;
        p.landed = true;
        p.rx = rand(-0.35, 0.35);
        fx.snow(p.p.x, p.p.z, 20, 34);
      }
    }
  }

  write() {
    const shiver = !this.air && this.speed > 3 ? Math.sin(this.time * 40) * 0.25 : 0;
    const jolt = this.jolt * Math.sin(this.time * 45) * 0.05;
    const y = this.alt + shiver - (this.data.kind === "building" ? ease(this.sink) * this.height * 0.45 : 0);
    const body = new THREE.Matrix4().compose(_v.set(this.x, y, this.z), _q.setFromEuler(_e.set(this.pitch, this.yaw, this.roll + jolt, "YXZ")), ONE);
    const layer = this.spread > 0 || this.build < 1 ? (el) => this.paper(el, y) : null;
    for (const n of this.nodes) {
      if (n.pop) {
        n.world.compose(n.pop.p, _q.setFromEuler(_e.set(n.pop.rx, n.pop.yaw, 0, "YXZ")), ONE);
      } else {
        const whole = n.part.motion === "spin" && !n.part.spinRadius ? n.spin : 0;
        _e.set(n.rot.x, n.rot.y + n.yaw + whole, n.rot.z, "YXZ");
        _m.compose(_v.copy(n.mount).add(n.offset), _q.setFromEuler(_e), ONE);
        n.world.multiplyMatrices(n.parent ? n.parent.world : body, _m);
        if (n.recoil) n.world.multiply(_m.makeTranslation(0, 0, -2.5 * n.recoil));
      }
      const own = n.layer;
      n.stack.write(n.world, layer || own ? (z, el) => {
        if (own && own(z, el, n) === false) return false;
        return layer ? layer(el) : true;
      } : null);
      if (n.part.spinRadius) n.stack.spin(n.spin);
    }
  }

  /** 拆层与组装：按离地高度处理，所以多个部件会作为一个整体拆开 */
  paper(el, y0) {
    const h = Math.max(0, el[13] - y0), r = clamp(h / this.height);
    if (this.build < 1) {
      const t = clamp((this.build * 1.25 - r) / 0.25);
      if (t <= 0) return false;
      el[13] += (1 - ease(t)) * 60;
    }
    if (this.spread > 0) {
      // 每层都拉开只会变成一座密实的塔；并成 8 叠、留出大空隙，才一眼看得出是纸片
      const group = Math.max(1, Math.ceil(this.height / 8));
      el[13] += ease(clamp(this.spread * 1.4 - r * 0.4)) * this.spreadGap * Math.floor(h / group) * group;
    }
    return true;
  }

  dispose() {
    for (const k of this.kinds) k.dispose();
    this.fx.clear();
  }
}
