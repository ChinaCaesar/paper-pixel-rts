// 雪地、松树、石头和灯光。灯光按“环境光 + 太阳 = 1”配平，受光面就是素材原色。
import * as THREE from "three";
import { StackKind, loadImage } from "./stack.js";
import { rand } from "./fx.js";

function snowTexture() {
  const S = 256, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "#d9e3f3";
  g.fillRect(0, 0, S, S);
  // 所有笔触都按边长取余绕回，保证平铺无缝
  const px = (x, y, color) => {
    g.fillStyle = color;
    g.fillRect(((Math.round(x) % S) + S) % S, ((Math.round(y) % S) + S) % S, 1, 1);
  };
  for (let i = 0; i < 90; i++) {
    const x = rand(0, S), y = rand(0, S), len = rand(10, 34), bend = rand(1, 3), phase = rand(0, 6);
    for (let k = 0; k < len; k++) px(x + k, y + Math.sin(phase + k * 0.12) * bend, i % 2 ? "#ccd8ec" : "#e6edf8");
  }
  for (let i = 0; i < 900; i++) px(rand(0, S), rand(0, S), ["#f6f9ff", "#c3d1e8", "#e9f0fb"][i % 3]);
  for (let i = 0; i < 10; i++) {
    const x = rand(0, S), y = rand(0, S);
    for (const [dx, dy] of [[0, 0], [1, -1], [-1, -1], [0, -2]]) px(x + dx, y + dy, "#a58f6c");
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(32, 32);
  return t;
}

export async function buildScene(scene) {
  scene.background = new THREE.Color(0x0b1018);
  scene.add(new THREE.AmbientLight(new THREE.Color(0.54, 0.58, 0.67), Math.PI));
  const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.913, 0.717), 0.584 * Math.PI);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -420, right: 420, top: 420, bottom: -420, near: 10, far: 2400 });
  sun.shadow.bias = -0.0006;
  scene.add(sun, sun.target);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8192, 8192).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: snowTexture() }));
  ground.receiveShadow = true;
  scene.add(ground);

  const base = new URL("../scenery/", import.meta.url).href;
  const res = await fetch(`${base}slices.json`);
  if (!res.ok) throw new Error("读取场景素材失败");
  const m = new THREE.Matrix4(), taken = [];
  const spot = () => {
    for (let k = 0; ; k++) {
      const a = rand(0, Math.PI * 2), r = rand(175, 480), x = Math.cos(a) * r, z = Math.sin(a) * r; // 中间留空给单位活动
      if (k < 40 && taken.some((t) => Math.hypot(t.x - x, t.z - z) < 36)) continue; // 不要叠在一起
      taken.push({ x, z });
      return { x, z };
    }
  };
  await Promise.all(Object.entries(await res.json()).map(async ([name, info]) => {
    const n = name.startsWith("pine") ? 26 : 9;
    const kind = new StackKind(info, await loadImage(`${base}${name}.png`), n);
    for (let i = 0; i < n; i++) {
      const { x, z } = spot();
      m.makeRotationY(rand(0, Math.PI * 2)).setPosition(x, 0, z);
      kind.alloc().write(m);
    }
    scene.add(kind.mesh);
  }));

  return {
    follow(p) {
      const x = Math.round(p.x), z = Math.round(p.z);
      sun.target.position.set(x, 0, z);
      sun.position.set(x - 0.45 * 900, 0.788 * 900, z - 0.42 * 900);
    },
  };
}
