// 展示页入口。网址参数：?unit=名称  ?ui=0 隐藏界面  ?scale=3 固定像素倍率
// ?seed=1 固定随机数  ?manual=1 不自动播放，由 __paper.step(秒) 推进（自动化检查用）
import * as THREE from "three";
import { Effects } from "./fx.js";
import { Pipeline } from "./pipeline.js";
import { buildScene } from "./scene.js";
import { Unit } from "./unit.js";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const TILT = Math.PI / 4, PEEL_TILT = 0.47; // 俯角；拆层时放低镜头，层间空隙才露得出来

if (params.has("seed")) {
  let a = Number(params.get("seed")) >>> 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fail(e) {
  console.error(e);
  $("error").textContent = `没有打开成功\n${e?.message ?? e}`;
  $("error").hidden = false;
}

async function start() {
  THREE.ColorManagement.enabled = false; // 素材颜色原样输出，不做色彩空间转换
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: $("view"), antialias: false, powerPreference: "high-performance" });
  } catch {
    throw new Error("浏览器没有可用的 WebGL2，请用新版 Chrome 或 Edge 并开启硬件加速");
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap; // 硬边像素阴影

  const pipe = new Pipeline(renderer), scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 7000);
  const fx = new Effects(scene, pipe.depth);
  const world = await buildScene(scene);
  const res = await fetch("./units/index.json", { cache: "no-store" });
  const names = res.ok ? await res.json() : [];
  if (!names.length) throw new Error("还没有切好片的单位。先运行 paper.py slice，再刷新");

  let unit = null, turning = true, demo = null, recorder = null, zoom = 0;
  const look = new THREE.Vector3();

  const fit = () => {
    if (!unit) return;
    const w = innerWidth, h = innerHeight;
    const auto = Math.round((h * 0.42) / ((unit.height + unit.diagonal) * Math.SQRT1_2));
    pipe.resize(w, h, Number(params.get("scale")) || Math.max(1, Math.min(8, auto + zoom)));
    camera.left = -pipe.w / 2;
    camera.right = pipe.w / 2;
    camera.top = pipe.h / 2;
    camera.bottom = -pipe.h / 2;
    camera.updateProjectionMatrix();
    fx.volume.res.set(pipe.w, pipe.h);
    // 拆开后整叠约占画面高度的八成
    const room = (pipe.h * 0.8 - unit.diagonal * Math.sin(PEEL_TILT)) / Math.cos(PEEL_TILT);
    unit.spreadGap = Math.max(0.8, Math.min(5, room / unit.height - 1));
  };

  const aim = (dt) => {
    const s = unit.spread, y = unit.alt + unit.height * (0.4 + s * (unit.spreadGap + 1) * 0.5 - s * 0.4);
    const k = dt ? 1 - Math.exp(-dt * 5) : 1;
    look.x += (unit.x - look.x) * k;
    look.y += ((unit.dead ? unit.height * 0.4 : y) - look.y) * k;
    look.z += (unit.z - look.z) * k;
    const shake = Math.round(fx.shake), jx = shake ? Math.round((Math.random() - 0.5) * 2 * shake) : 0, jy = shake ? Math.round((Math.random() - 0.5) * 2 * shake) : 0;
    // 镜头对齐到整像素，移动时像素才不会闪
    const tilt = TILT + (PEEL_TILT - TILT) * s * s * (3 - 2 * s);
    const c = Math.cos(tilt), sn = Math.sin(tilt), up = look.y * c - look.z * sn;
    const x = Math.round(look.x) + jx, y2 = look.y + (Math.round(up) + jy - up) / c;
    camera.position.set(x, y2 + sn * 1500, look.z + c * 1500);
    camera.lookAt(x, y2, look.z);
    camera.updateMatrixWorld();
    world.follow(look);
  };

  const step = (dt) => {
    if (demo) runDemo(dt);
    if (turning && !unit.moving && !unit.dead) unit.yaw += 0.5 * dt;
    unit.update(dt);
    fx.update(dt);
    aim(dt);
  };
  const draw = () => pipe.render(scene, camera, fx.volume.scene);

  // ---- 自动演示：组装 → 旋转 → 拆层合拢 → 移动 → 开火 → 专属动作 → 受击 → 摧毁
  function startDemo() {
    unit.restore();
    unit.x = unit.z = 0;
    turning = true;
    const q = [[0, "build"], [4.2, "spread"], [7.4, "spread"]];
    let t = 9;
    if (unit.mobile) { q.push([t, "move"], [t + 3.6, "move"]); t += 4.4; }
    if (unit.armed) { q.push([t, "fire"], [t + 1.1, "fire"]); t += 2.6; }
    // 专属动作放在移动之后：基地车要先开到位再展开
    for (const id of Object.keys(unit.actions)) { q.push([t, id]); t += (unit.actions[id].duration ?? 1) + 0.6; }
    q.push([t, "hit"], [t + 1, "destroy"]);
    demo = { t: 0, q, end: t + 4.5 };
    refresh();
  }
  function runDemo(dt) {
    demo.t += dt;
    while (demo.q.length && demo.q[0][0] <= demo.t) unit.run(demo.q.shift()[1]);
    if (demo.t >= demo.end) stopDemo();
    refresh();
  }
  function stopDemo() {
    demo = null;
    if (recorder?.state === "recording") recorder.stop();
    unit.restore();
    refresh();
  }
  function record() {
    const type = ["video/webm;codecs=vp9", "video/webm"].find((t) => window.MediaRecorder?.isTypeSupported(t));
    if (!type) return void ($("stat").textContent = "这个浏览器不能直接录制，请用系统录屏");
    const chunks = [];
    recorder = new MediaRecorder($("view").captureStream(60), { mimeType: type, videoBitsPerSecond: 16e6 });
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.onstop = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(chunks, { type }));
      a.download = `${unit.name}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      recorder = null;
      refresh();
    };
    startDemo();
    recorder.start();
    refresh();
  }

  // ---- 界面
  let buttons = [], select = null;
  function buildBar() {
    const bar = $("bar");
    bar.replaceChildren();
    buttons = [];
    select = document.createElement("select");
    select.setAttribute("aria-label", "选择单位");
    for (const n of names) select.add(new Option(n === unit.name ? unit.data.title ?? n : n, n, false, n === unit.name));
    select.onchange = () => open(select.value).catch(fail);
    bar.append(select);
    const add = (label, onclick, state = {}) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.onclick = () => { onclick(); refresh(); };
      bar.append(b);
      buttons.push({ b, label, ...state });
    };
    const alive = () => !unit.dead && !demo;
    add("旋转", () => (turning = !turning), { on: () => turning, can: alive });
    add("拆层", () => unit.run("spread"), { on: () => unit.spreadOn, can: alive });
    add("组装", () => unit.run("build"), { can: alive });
    if (unit.mobile) add("移动", () => unit.run("move"), { on: () => unit.moving, can: alive });
    for (const [id, act] of Object.entries(unit.actions)) add(act.label ?? id, () => unit.run(id), { can: alive });
    if (unit.armed) add("开火", () => unit.run("fire"), { can: alive });
    add("受击", () => unit.run("hit"), { can: alive });
    add("摧毁", () => unit.run("destroy"), { can: alive });
    add("复原", () => unit.restore(), { can: () => !demo });
    add("演示", () => (demo ? stopDemo() : startDemo()), { on: () => !!demo && !recorder, can: () => !recorder });
    add("录制演示", record, { can: () => !recorder && !demo });
  }
  function refresh() {
    for (const { b, on, can } of buttons) {
      if (on) b.setAttribute("aria-pressed", String(on()));
      b.disabled = can ? !can() : false;
    }
    if (select) select.disabled = !!recorder;
    const layers = unit.nodes.reduce((a, n) => a + n.kind.info.slices, 0);
    $("stat").textContent = recorder ? "正在录制，结束后自动下载" : `${unit.data.title ?? unit.name}：${unit.data.parts.length} 种部件，共 ${layers} 层切片`;
  }

  async function open(name) {
    if (!names.includes(name)) throw new Error(`没有单位「${name}」，可用：${names.join("、")}`);
    const next = await Unit.load(name, scene, fx);
    demo = null;
    unit?.dispose();
    unit = next;
    fit();
    aim(0);
    buildBar();
    refresh();
  }

  document.body.classList.toggle("clean", params.get("ui") === "0");
  addEventListener("resize", fit);
  $("view").addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom = Math.max(-4, Math.min(5, zoom - Math.sign(e.deltaY)));
    fit();
  }, { passive: false });
  let drag = null;
  $("view").addEventListener("pointerdown", (e) => { drag = e.clientX; $("view").setPointerCapture(e.pointerId); });
  $("view").addEventListener("pointermove", (e) => {
    if (drag === null || unit.moving || unit.dead) return;
    if (turning) { turning = false; refresh(); }
    unit.yaw += (e.clientX - drag) * 0.01;
    drag = e.clientX;
  });
  for (const t of ["pointerup", "pointercancel"]) $("view").addEventListener(t, () => (drag = null));
  addEventListener("keydown", (e) => { if (e.key === "h" || e.key === "H") document.body.classList.toggle("clean"); });

  await open(params.get("unit") ?? names[0]);

  const FRAME = 1 / 60;
  window.__paper = {
    get unit() { return unit; },
    run: (action) => { unit.run(action); refresh(); },
    demo: startDemo,
    step: (seconds) => { for (let i = Math.round(seconds / FRAME); i > 0; i--) step(FRAME); draw(); },
    open,
  };
  if (params.has("manual")) return draw();
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    try {
      step(dt);
      draw();
    } catch (e) {
      renderer.setAnimationLoop(null);
      fail(e);
    }
  });
}

start().catch(fail);
