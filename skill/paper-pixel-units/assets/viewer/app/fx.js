// 特效全部由代码画：火焰、烟和闪光写进密度缓冲，放大时换成分档配色；火星、雪屑、电弧是硬边小方块。
import * as THREE from "three";

export const rand = (a, b) => a + Math.random() * (b - a);
const sample = (arr, t) => {
  const x = Math.min(0.9999, Math.max(0, t)) * (arr.length - 1), i = Math.floor(x);
  return arr[i] + (arr[Math.min(arr.length - 1, i + 1)] - arr[i]) * (x - i);
};

// 每组数值沿粒子寿命均匀取样
const FIRE = { heat: [1, 0.85, 0.5, 0.2, 0], smoke: [0, 0, 0.15, 0.3, 0] };
const SMOKE = { heat: [0.25, 0, 0, 0, 0], smoke: [0.2, 0.5, 0.42, 0.25, 0] };
const FLASH = { heat: [0, 0], smoke: [0, 0], flash: [1, 0.4] };
const WISP = { heat: [0, 0, 0], smoke: [0.3, 0.26, 0] };

class Volume {
  constructor(cap, depth) {
    this.cap = cap;
    this.next = 0;
    this.items = new Array(cap).fill(null);
    this.pos = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
    this.hsf = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
    this.size = new THREE.BufferAttribute(new Float32Array(cap), 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", this.pos).setAttribute("aHSF", this.hsf).setAttribute("aSize", this.size);
    this.res = new THREE.Vector2(1, 1);
    const mat = new THREE.ShaderMaterial({
      uniforms: { tDepth: { value: depth }, res: { value: this.res } },
      vertexShader: `attribute float aSize; attribute vec3 aHSF; varying vec3 vHSF;
        void main() {
          vHSF = aHSF;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position.z -= 0.004 * gl_Position.w;
          gl_PointSize = aSize;
        }`,
      fragmentShader: `uniform sampler2D tDepth; uniform vec2 res; varying vec3 vHSF;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          float r2 = dot(q, q) * 4.0;
          if (r2 > 1.0 || gl_FragCoord.z > texture2D(tDepth, gl_FragCoord.xy / res).x + 0.00002) discard;
          gl_FragColor = vec4(vHSF * (1.0 - r2 * r2), 1.0);
        }`,
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(this.points);
  }
  emit(prof, x, y, z, vx, vy, vz, life, size0, size1, { drag = 2, lift = 0 } = {}) {
    this.items[this.next] = { prof, x, y, z, vx, vy, vz, life, size0, size1, drag, lift, age: 0 };
    this.next = (this.next + 1) % this.cap;
  }
  update(dt) {
    for (let i = 0; i < this.cap; i++) {
      const p = this.items[i];
      if (!p) continue;
      const t = (p.age += dt) / p.life;
      if (t >= 1) {
        this.items[i] = null;
        this.size.setX(i, 0);
        this.hsf.setXYZ(i, 0, 0, 0);
        continue;
      }
      const f = Math.exp(-p.drag * dt);
      p.vx = p.vx * f + 3 * dt; // 一点风
      p.vy = p.vy * f + p.lift * dt;
      p.vz *= f;
      p.x += p.vx * dt; p.y = Math.max(0.5, p.y + p.vy * dt); p.z += p.vz * dt;
      this.pos.setXYZ(i, p.x, p.y, p.z);
      this.hsf.setXYZ(i, sample(p.prof.heat, t), sample(p.prof.smoke, t), p.prof.flash ? sample(p.prof.flash, t) : 0);
      this.size.setX(i, Math.max(1, Math.round(p.size0 + (p.size1 - p.size0) * t)));
    }
    this.pos.needsUpdate = this.hsf.needsUpdate = this.size.needsUpdate = true;
  }
  clear() {
    this.items.fill(null);
    this.size.array.fill(0);
    this.hsf.array.fill(0);
    this.size.needsUpdate = this.hsf.needsUpdate = true;
  }
}

/** 硬边小方块：火星、碎片、雪屑、电弧 */
class Dots {
  constructor(cap) {
    this.cap = cap;
    this.next = 0;
    this.items = new Array(cap).fill(null);
    this.pos = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
    this.col = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
    this.size = new THREE.BufferAttribute(new Float32Array(cap), 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", this.pos).setAttribute("aColor", this.col).setAttribute("aSize", this.size);
    // 不写深度：否则每个小方块都会被描上一圈轮廓
    const mat = new THREE.ShaderMaterial({
      vertexShader: `attribute float aSize; attribute vec3 aColor; varying vec3 vColor;
        void main() {
          vColor = aColor;
          gl_PointSize = max(aSize, 1.0);
          // 有的显卡会把 0 大小的点画成 1 像素，已消失的点直接移出画面
          gl_Position = aSize > 0.0 ? projectionMatrix * modelViewMatrix * vec4(position, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: "varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.0); }",
      depthWrite: false, transparent: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.c = new THREE.Color();
  }
  emit(color, x, y, z, vx = 0, vy = 0, vz = 0, life = 0.5, size = 1, gravity = 0) {
    const i = this.next;
    this.items[i] = { x, y, z, vx, vy, vz, life, size, gravity };
    this.c.set(color);
    this.col.setXYZ(i, this.c.r, this.c.g, this.c.b);
    this.next = (i + 1) % this.cap;
  }
  update(dt) {
    for (let i = 0; i < this.cap; i++) {
      const p = this.items[i];
      if (!p) continue;
      if ((p.life -= dt) <= 0) {
        this.items[i] = null;
        this.size.setX(i, 0);
        continue;
      }
      p.vy -= p.gravity * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.5) { p.y = 0.5; p.vx *= 0.4; p.vz *= 0.4; p.vy *= -0.3; }
      this.pos.setXYZ(i, p.x, p.y, p.z);
      this.size.setX(i, p.size);
    }
    this.pos.needsUpdate = this.col.needsUpdate = this.size.needsUpdate = true;
  }
  clear() {
    this.items.fill(null);
    this.size.array.fill(0);
    this.size.needsUpdate = true;
  }
}

/** 压在雪地上的履带印 */
class Tracks {
  constructor(cap = 1500) {
    const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0x8ea0bd, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), cap);
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.count = this.next = 0;
    this.cap = cap;
    this.o = new THREE.Object3D();
  }
  add(x, z, yaw, w = 8, l = 6) {
    this.o.position.set(x, 0.15, z);
    this.o.rotation.set(0, yaw, 0);
    this.o.scale.set(w, 1, l);
    this.o.updateMatrix();
    this.mesh.setMatrixAt(this.next, this.o.matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.next = (this.next + 1) % this.cap;
    this.mesh.count = Math.min(this.cap, this.mesh.count + 1);
  }
  clear() {
    this.mesh.count = this.next = 0;
  }
}

export class Effects {
  constructor(scene, depth) {
    this.volume = new Volume(900, depth);
    this.dots = new Dots(1600);
    this.tracks = new Tracks();
    scene.add(this.dots.points, this.tracks.mesh);
    this.shots = [];
    this.bolts = [];
    this.fires = [];
    this.shake = 0;
  }

  flash(x, y, z, size = 16) {
    this.volume.emit(FLASH, x, y, z, 0, 0, 0, 0.09, size, size * 0.6);
  }
  puff(x, y, z, size = 8) {
    this.volume.emit(WISP, x, y, z, rand(-4, 4), rand(4, 12), rand(-4, 4), rand(0.6, 1.1), size * 0.5, size, { lift: 6 });
  }
  /** 被扬起的雪 */
  snow(x, z, n = 1, speed = 20) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(0.3, 1) * speed;
      this.dots.emit(Math.random() < 0.5 ? "#ffffff" : "#c9d6ea", x + rand(-3, 3), 1, z + rand(-3, 3),
        Math.cos(a) * v, rand(0.4, 1.2) * speed, Math.sin(a) * v, rand(0.3, 0.7), Math.random() < 0.3 ? 2 : 1, 90);
    }
  }
  sparks(x, y, z, n = 14, colors = ["#fff3c4", "#ffb03a", "#ff6a1f"]) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(30, 110);
      this.dots.emit(colors[i % colors.length], x, y, z, Math.cos(a) * v, rand(20, 110), Math.sin(a) * v, rand(0.2, 0.55), i % 4 ? 1 : 2, 220);
    }
  }
  /** 炮口焰：朝 yaw 方向 */
  muzzle(p, yaw) {
    const dx = Math.sin(yaw), dz = Math.cos(yaw);
    this.flash(p.x, p.y, p.z, 14);
    for (let i = 0; i < 6; i++)
      this.volume.emit(FIRE, p.x + dx * i * 2, p.y, p.z + dz * i * 2, dx * 60, 0, dz * 60, rand(0.08, 0.16), 9 - i, 3);
    for (let i = 0; i < 4; i++) this.puff(p.x + dx * 6, p.y, p.z + dz * 6, 9);
    this.snow(p.x, p.z, 10, 26);
  }
  /** 闪光 → 火球和碎片 → 黑烟。s 为大小倍数 */
  explode(x, y, z, s = 1) {
    this.flash(x, y, z, 30 * s);
    for (let i = 0; i < 16 * s; i++) {
      const a = rand(0, Math.PI * 2), v = rand(8, 42) * s;
      this.volume.emit(FIRE, x, y, z, Math.cos(a) * v, rand(8, 46) * s, Math.sin(a) * v, rand(0.35, 0.8), rand(9, 15) * s, rand(4, 9) * s, { drag: 3.2, lift: 16 });
    }
    for (let i = 0; i < 9 * s; i++)
      this.volume.emit(SMOKE, x + rand(-6, 6) * s, y + rand(0, 8), z + rand(-6, 6) * s, rand(-8, 8), rand(14, 34), rand(-8, 8), rand(1.2, 2.4), rand(8, 13) * s, rand(16, 25) * s, { drag: 1.2, lift: 12 });
    for (let i = 0; i < 18 * s; i++) {
      const a = rand(0, Math.PI * 2), v = rand(20, 90);
      this.dots.emit(i % 3 ? "#3a3a42" : "#ff9a2e", x, y, z, Math.cos(a) * v, rand(50, 150), Math.sin(a) * v, rand(0.5, 1.1), i % 3 ? 2 : 1, 230);
    }
    this.snow(x, z, 24 * s, 44);
    this.shake = Math.max(this.shake, 3 * s);
  }
  burn(x, y, z, seconds = 8, s = 1) {
    this.fires.push({ x, y, z, left: seconds, s, acc: 0 });
  }
  /** 飞行弹体，到达后爆炸。missile 带烟尾，并先向上拱起 */
  shoot(from, to, { missile = false, size = 0.8, onHit } = {}) {
    this.shots.push({ from: from.clone(), to: to.clone(), t: 0, time: from.distanceTo(to) / (missile ? 190 : 420), missile, size, onHit });
  }
  /** 分叉电弧；每两帧换一次形状，持续 seconds 秒 */
  bolt(from, to, { seconds = 0.35, core = "#f4ffff", glow = "#39cfff" } = {}) {
    this.bolts.push({ from: from.clone(), to: to.clone(), left: seconds, core, glow, frame: 0 });
    this.flash(to.x, to.y, to.z, 14);
    this.sparks(to.x, to.y, to.z, 12, [core, glow]);
    this.shake = Math.max(this.shake, 1.5);
  }

  update(dt) {
    for (const s of this.shots) {
      s.t += dt / s.time;
      const t = Math.min(1, s.t), lift = s.missile ? Math.sin(t * Math.PI) * 22 : 0;
      const x = s.from.x + (s.to.x - s.from.x) * t, z = s.from.z + (s.to.z - s.from.z) * t;
      const y = s.from.y + (s.to.y - s.from.y) * t + lift;
      this.dots.emit("#fff6d0", x, y, z, 0, 0, 0, 0.05, 3);
      this.dots.emit("#ff8a24", x, y, z, 0, 0, 0, 0.12, 2);
      if (s.missile) this.puff(x, y, z, 6);
      if (t >= 1) {
        this.explode(s.to.x, s.to.y, s.to.z, s.size);
        s.onHit?.();
      }
    }
    this.shots = this.shots.filter((s) => s.t < 1);
    for (const b of this.bolts) {
      b.left -= dt;
      if (b.frame++ % 2 === 0) this.drawBolt(b);
    }
    this.bolts = this.bolts.filter((b) => b.left > 0);
    for (const f of this.fires) {
      f.left -= dt;
      f.acc += dt;
      while (f.acc > 0.06) {
        f.acc -= 0.06;
        this.volume.emit(FIRE, f.x + rand(-5, 5) * f.s, f.y, f.z + rand(-5, 5) * f.s, 0, rand(10, 22), 0, rand(0.35, 0.7), 9 * f.s, 3, { lift: 12 });
        if (Math.random() < 0.5)
          this.volume.emit(SMOKE, f.x, f.y + 8, f.z, rand(-3, 3), rand(16, 26), 0, rand(1.4, 2.4), 7 * f.s, 18 * f.s, { drag: 0.8, lift: 10 });
      }
    }
    this.fires = this.fires.filter((f) => f.left > 0);
    this.volume.update(dt);
    this.dots.update(dt);
    this.shake = Math.max(0, this.shake - dt * 9);
  }

  drawBolt(b) {
    const d = b.to.clone().sub(b.from), len = d.length(), n = Math.max(3, Math.round(len / 9));
    let prev = b.from.clone();
    for (let i = 1; i <= n; i++) {
      const p = b.from.clone().addScaledVector(d, i / n);
      if (i < n) p.add(new THREE.Vector3(rand(-6, 6), rand(-6, 6), rand(-6, 6)));
      const steps = Math.max(1, Math.ceil(prev.distanceTo(p) / 1.5));
      for (let k = 0; k < steps; k++) {
        const q = prev.clone().lerp(p, k / steps);
        this.dots.emit(b.glow, q.x, q.y, q.z, 0, 0, 0, 0.045, 4);
      }
      for (let k = 0; k < steps; k++) {
        const q = prev.clone().lerp(p, k / steps);
        this.dots.emit(b.core, q.x, q.y, q.z, 0, 0, 0, 0.045, 2);
      }
      prev = p;
    }
  }

  clear() {
    this.volume.clear();
    this.dots.clear();
    this.tracks.clear();
    this.shots = [];
    this.bolts = [];
    this.fires = [];
    this.shake = 0;
  }
}
