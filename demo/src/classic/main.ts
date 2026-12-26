// Showcase entry (index.html): three classic elements on a snowfield, one key per action.
import * as THREE from "three";
import { Effects, Snowfall } from "../fx";
import { buildGround, WORLD_H, WORLD_W } from "../ground";
import { tr, ZH } from "../lang";
import { PixelPipeline } from "../pipeline";
import { StackLibrary } from "../stack";
import { clamp, PX } from "../util";
import { Rotors } from "../rotor";
import { ShipKit } from "../shipkit";
import { layoutWorld, RADII } from "../world";
import type { World } from "./actors";
import { Arcs } from "./arc";
import { EnergyGround, Halos } from "./energy";
import { ShowSound } from "./sound";
import { ACTIONS, railAt, Show, type ActionId } from "./show";

THREE.ColorManagement.enabled = false; // pixel-art palettes stay as authored
const params = new URLSearchParams(location.search);
document.documentElement.lang = ZH ? "zh-CN" : "en";
document.title = tr("纸片像素风 · 经典元素", "Paper-slice pixel RTS");
document.getElementById("hint")!.textContent = tr("1–7 播放动作 · 拖动画面看四周 · 滚轮缩放 · M 静音 · H 隐藏界面", "1–7 play · drag to look around · scroll to zoom · M mute · H hide interface");
document.getElementById("loading")!.textContent = tr("加载素材…", "Loading…");
const EL = THREE.MathUtils.degToRad(45);
const SUN = new THREE.Vector3(-0.55, 0.95, -0.5).normalize();
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
/** the stage: open snow east of the river */
const STAGE = { x: 640, z: 300 };

const nativeRandom = Math.random;
if (params.get("seed")) {
  let a = Number(params.get("seed")) >>> 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function main() {
  const canvas = document.getElementById("view") as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.info.autoReset = false;
  const pipe = new PixelPipeline(renderer, canvas);
  pipe.spill = 0.7;
  pipe.vignette = 0.14;
  // about 640-800 art pixels across, whatever the window
  let scale = Number(params.get("scale")) || Math.max(1, Math.round(innerWidth / 700));
  pipe.resize(scale);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1018);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
  const fit = () => {
    const w = (pipe.width / 2) * pipe.zoom, h = (pipe.height / 2) * pipe.zoom;
    PX.value = 1 / pipe.zoom;
    Object.assign(camera, { left: -w, right: w, top: h, bottom: -h });
    camera.updateProjectionMatrix();
  };
  fit();
  const ambient = new THREE.AmbientLight(new THREE.Color(0.54, 0.58, 0.67), Math.PI);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.913, 0.717), 0.584 * Math.PI);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -720, right: 720, top: 720, bottom: -720, near: 10, far: 2600 });
  sun.shadow.mapSize.set(3072, 3072);
  sun.shadow.bias = -0.0006;
  scene.add(sun, sun.target);

  // the valley, with the middle of the stage cleared
  const props = layoutWorld().props.filter((p) => {
    const dx = (p.x - STAGE.x) / 430, dz = (p.z - STAGE.z - 10) / 215;
    return !p.kind.startsWith("bld") && !p.kind.startsWith("turret") && dx * dx + dz * dz > 1;
  });
  const detail = { props: props.map((p) => ({ x: p.x, z: p.z, r: RADII[p.kind] ?? 10 })), pads: [] };
  const [{ manifest, textures }, ground] = await Promise.all([StackLibrary.load(`${BASE}/stacks`), buildGround(BASE, detail)]);
  scene.add(ground);
  const lib = new StackLibrary(manifest, textures);
  const counts: Record<string, number> = {
    "gunship-body": 1, "gunship-duct": 2, "airship-hull": 1, "airship-duct": 4, "airship-bomb": 10, "arc-tower": 1, "arc-ring": 3, "arc-crown": 1,
    "base-vehicle": 1, "base-yard": 1, "base-crane-low": 1, "base-crane-high": 1, "base-panel": 2,
    "tank-enemy-hull": 3, "tank-enemy-turret": 3, "tank-ally-hull": 3, "tank-ally-turret": 3,
  };
  for (const p of props) counts[p.kind] = (counts[p.kind] ?? 0) + 1;
  lib.build(counts, scene);
  const m = new THREE.Matrix4();
  for (const p of props) lib.get(p.kind).alloc().setMatrix(m.makeRotationY(p.yaw).setPosition(p.x, 0, p.z));

  const fx = new Effects(scene, pipe);
  fx.rich = true;
  fx.addFireLights(scene);
  fx.rotors = new Rotors(lib.get("gunship-duct").info.slices);
  fx.rotors.sunYaw = Math.atan2(SUN.x, SUN.z);
  fx.kit = new ShipKit();
  scene.add(fx.rotors.mesh, fx.kit.group);
  const audio = new ShowSound();
  fx.audio = audio;
  await audio.load();
  const snow = new Snowfall(1400, { x: 620, y: 260, z: 620 });
  scene.add(snow.points);
  const world: World = { lib, fx, arcs: new Arcs(fx, scene), scene, time: 0, later: () => {}, dusk: 0, halos: new Halos(), ground: new EnergyGround(STAGE.x, STAGE.z) };
  scene.add(world.halos.points, world.ground.mesh);
  const DAY = new THREE.Color(0.54, 0.58, 0.67), DIM = DAY.clone().multiplyScalar(0.55);
  let dusk = 0;
  const show = new Show(world, STAGE.x, STAGE.z);

  // ---------- camera: follows the script until the user drags it ----------
  const cam = { x: STAGE.x, z: STAGE.z };
  let free = false, shakeT = 0;
  let zoom = 1;
  audio.map = (x, z) => {
    if (!show.grid) return [x, z];
    const i = show.cells.reduce((b, c, k) => (Math.abs(c.x - x) < Math.abs(show.cells[b].x - x) ? k : b), 0);
    return [audio.listener.x + (i % 2 ? 170 : -170), audio.listener.z];
  };
  function step(dt: number) {
    dt = show.update(dt);
    if (show.zoom !== zoom) { // a close-up doubles the size of the art pixels
      scale = Math.max(1, Math.round((scale * show.zoom) / zoom));
      zoom = show.zoom;
      pipe.resize(scale);
      fit();
    }
    // the light only dims, it never changes colour; lightning keeps its own light
    dusk += (world.dusk - dusk) * (1 - Math.exp(-dt * (world.dusk > dusk ? 5 : 1.6)));
    ambient.color.copy(DAY).lerp(DIM, dusk);
    sun.intensity = 0.584 * Math.PI * (1 - 0.5 * dusk);
    pipe.vignette = 0.14 + 0.2 * dusk;
    world.halos.flush(dt);
    world.ground.update(dt);
    if (!free) {
      const k = 1 - Math.exp(-dt * show.look.rate);
      cam.x += (STAGE.x + show.look.x - cam.x) * k;
      cam.z += (STAGE.z + show.look.z - cam.z) * k;
    }
    const s = Math.sin(EL), hw = (pipe.width / 2) * pipe.zoom, hh = ((pipe.height / 2) * pipe.zoom) / s;
    cam.x = clamp(cam.x, -WORLD_W / 2 + hw, WORLD_W / 2 - hw);
    cam.z = clamp(cam.z, -WORLD_H / 2 + hh, WORLD_H / 2 - hh);
    shakeT += dt;
    const sh = fx.shake > 0.05 ? Math.round(Math.sin(shakeT * 57) * Math.min(3, fx.shake * 1.3)) : 0;
    const x = Math.round(cam.x) + sh, z = Math.round(cam.z * s) / s;
    camera.position.set(x, Math.sin(EL) * 1500, z + Math.cos(EL) * 1500);
    camera.lookAt(x, 0, z);
    const wide = show.rail ? railAt(show.rail.keys, world.time - show.rail.t0) : null;
    if (pipe.zoom !== (wide?.[3] ?? 1)) { pipe.zoom = wide?.[3] ?? 1; fit(); }
    if (wide) { // a scripted move: free angle, still on the grid of art pixels
      const [, kx, kz, zm, az, el] = wide, sa = Math.sin(az), ca = Math.cos(az), se = Math.sin(el);
      const r = Math.round((kx * ca - kz * sa) / zm) * zm + sh * zm, f = (Math.round(((kx * sa + kz * ca) * se) / zm) * zm) / se;
      const px = STAGE.x + r * ca + f * sa, pz = STAGE.z - r * sa + f * ca;
      camera.position.set(px + sa * Math.cos(el) * 1500, se * 1500, pz + ca * Math.cos(el) * 1500);
      camera.lookAt(px, 0, pz);
      cam.x = px; cam.z = pz;
    }
    sun.position.set(x + SUN.x * 1000, SUN.y * 1000, z + SUN.z * 1000);
    sun.target.position.set(x, 0, z);
    audio.listener = { x, z };
    fx.update(dt);
    snow.update(dt, world.time, x, z);
  }

  // ---------- controls ----------
  const bar = document.getElementById("bar")!, cap = document.getElementById("caption")!, stat = document.getElementById("stat")!;
  const play = (id: ActionId) => { free = false; audio.stop(); show.play(id); };
  const buttons = ACTIONS.map((a) => {
    const b = document.createElement("button");
    b.innerHTML = `<kbd>${a.key}</kbd>${a.label}`;
    b.onclick = () => { play(a.id); b.blur(); };
    bar.append(b);
    return b;
  });
  const say = (t: string) => { if (cap.textContent !== t) { cap.textContent = t; cap.classList.toggle("on", !!t); } };
  addEventListener("keydown", (ev) => {
    const a = ACTIONS.find((a) => a.key === ev.key);
    if (a) play(a.id);
    if (ev.code === "KeyH") document.body.classList.toggle("clean");
    if (ev.code === "KeyM") audio.toggle();
  });
  addEventListener("wheel", (ev) => {
    scale = clamp(scale + (ev.deltaY < 0 ? 1 : -1), 1, 6);
    pipe.resize(scale);
    fit();
  });
  addEventListener("resize", () => { pipe.resize(); fit(); });
  let drag: { x: number; y: number } | null = null;
  canvas.addEventListener("pointerdown", (ev) => (drag = { x: ev.clientX, y: ev.clientY }));
  addEventListener("pointerup", () => (drag = null));
  addEventListener("pointermove", (ev) => {
    if (!drag) return;
    free = true;
    cam.x -= (ev.clientX - drag.x) / pipe.scale;
    cam.z -= (ev.clientY - drag.y) / pipe.scale / Math.sin(EL);
    drag = { x: ev.clientX, y: ev.clientY };
  });

  document.getElementById("loading")!.remove();
  // three.js draws ids from Math.random while drawing: keep those off a seeded sequence
  const draw = () => {
    const seeded = Math.random;
    Math.random = nativeRandom;
    renderer.info.reset();
    pipe.render(scene, camera, fx.fxScene);
    Math.random = seeded;
  };
  // the four studio shots: no landscape, each quarter with its own camera and pixel size, put together on a 2D canvas
  const valley = [ground, snow.points, world.ground.mesh, fx.scorch.mesh, fx.tracks.mesh, ...[...new Set(props.map((p) => p.kind))].map((k) => lib.get(k).mesh)];
  const STUDIO = new THREE.Color(0x15171c), SKY = scene.background as THREE.Color;
  const drawGrid = (g: CanvasRenderingContext2D, W: number, H: number) => {
    const back = scale, grow = 0.5 + 0.5 * show.solo, X = Math.round((W * grow) / 2) * 2, Y = Math.round((H * grow) / 2) * 2;
    g.fillStyle = "#2a2d36"; // the studio colour after grading
    g.fillRect(0, 0, W, H);
    for (const v of valley) v.visible = false;
    scene.background = STUDIO;
    pipe.vignette = 0;
    show.cells.forEach((v, i) => {
      const vw = i ? W / 2 : X, vh = i ? H / 2 : Y, dx = i % 2 ? X : 0, dy = i > 1 ? Y : 0;
      if (dx >= W || dy >= H) return;
      const s = Math.sin(v.el ?? EL), c = Math.cos(v.el ?? EL);
      pipe.size = [vw, vh];
      pipe.zoom = v.zoom;
      pipe.resize(Math.floor((v.scale * H) / 720));
      fit();
      camera.position.set(v.x, v.y + s * 1500, v.z + c * 1500);
      camera.lookAt(v.x, v.y, v.z);
      sun.position.set(v.x + SUN.x * 1000, SUN.y * 1000, v.z + SUN.z * 1000);
      sun.target.position.set(v.x, 0, v.z);
      draw();
      g.drawImage(canvas, Math.round((canvas.width - vw) / 2), Math.round((canvas.height - vh) / 2), vw, vh, dx, dy, vw, vh);
    });
    pipe.size = null;
    pipe.zoom = 1;
    pipe.resize(back);
    fit();
    scene.background = SKY;
    for (const v of valley) v.visible = true;
  };
  // ?capture=1: no realtime loop; a recording script drives the show frame by frame
  if (params.get("capture")) {
    let t = 0;
    const W = innerWidth, H = innerHeight, out = document.createElement("canvas"), last = document.createElement("canvas");
    out.width = last.width = W;
    out.height = last.height = H;
    const og = out.getContext("2d")!, lg = last.getContext("2d")!;
    let grid = false;
    og.imageSmoothingEnabled = false;
    audio.log = [];
    audio.logClock = () => t;
    (window as unknown as { __cap: object }).__cap = {
      show, fx, audio, pipe, camera, cam, world, out, last,
      play(id: ActionId) { t = 0; audio.log = []; show.play(id); },
      advance(dt = 1 / 60) { step(dt); t += dt; },
      /** draws into `out`; `last` keeps the grid as it was before the cut to the battlefield */
      frame(dt = 1 / 60) {
        step(dt);
        t += dt;
        if (grid && !show.grid) lg.drawImage(out, 0, 0);
        grid = show.grid;
        if (grid) return drawGrid(og, W, H);
        draw();
        og.drawImage(canvas, 0, 0, W, H);
      },
      /** this shot's sound as 16-bit stereo WAV, base64 */
      async wav(seconds: number) {
        const b = await audio.renderOffline(audio.log ?? [], seconds), n = b.length, L = b.getChannelData(0), R = b.getChannelData(1);
        const o = new DataView(new ArrayBuffer(44 + n * 4)), s = (p: number, x: string) => [...x].forEach((c, i) => o.setUint8(p + i, c.charCodeAt(0)));
        s(0, "RIFF"); o.setUint32(4, 36 + n * 4, true); s(8, "WAVEfmt "); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, 2, true);
        o.setUint32(24, b.sampleRate, true); o.setUint32(28, b.sampleRate * 4, true); o.setUint16(32, 4, true); o.setUint16(34, 16, true); s(36, "data"); o.setUint32(40, n * 4, true);
        for (let i = 0; i < n; i++) { o.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); o.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
        const u = new Uint8Array(o.buffer);
        let t = "";
        for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode(...u.subarray(i, i + 0x8000));
        return btoa(t);
      },
      get done() { return show.current === null; },
    };
    document.body.classList.add("clean");
    return;
  }
  show.play((params.get("play") as ActionId) || "full");
  const clock = new THREE.Clock();
  let frames = 0, acc = 0;
  const loop = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    step(dt);
    draw();
    say(show.caption);
    buttons.forEach((b, i) => b.classList.toggle("on", ACTIONS[i].id === show.current));
    frames++;
    acc += dt;
    if (acc > 0.5) {
      stat.textContent = `${Math.round(frames / acc)} FPS`;
      frames = acc = 0;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

main().catch((err) => {
  console.error(err);
  const el = document.getElementById("loading");
  if (el) el.textContent = tr("加载失败：", "Could not load: ") + err.message;
});
