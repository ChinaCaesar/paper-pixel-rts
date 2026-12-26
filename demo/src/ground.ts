// Ground: one canvas painted at 1 px = 1 world unit from the snow tiles, with a
// frozen river (ice tile), pebble banks, tread marks and a few clearings.
import * as THREE from "three";
import { pixelTexture } from "./stack";
import { distToPath, fbm, rng, smoothPath, type Vec2 } from "./util";

export const WORLD_W = 3072;
export const WORLD_H = 2304;

export const RIVER: Vec2[] = smoothPath([
  { x: 260, z: -1220 },
  { x: 170, z: -880 },
  { x: 330, z: -540 },
  { x: 140, z: -220 },
  { x: -40, z: 110 },
  { x: 90, z: 450 },
  { x: -130, z: 800 },
  { x: -70, z: 1220 },
], 6);
/** frozen river half-width; the open channel in the middle is impassable */
export const RIVER_HALF = 74;

/** river sample closest to a given z: bridges sit exactly on the river line */
function riverAt(z: number) {
  return RIVER.reduce((b, p) => (Math.abs(p.z - z) < Math.abs(b.z - z) ? p : b), RIVER[0]);
}
/** the two crossings: everything else on the river is a barrier for tanks */
export const BRIDGES: Vec2[] = [riverAt(110), riverAt(-540)].map((p) => ({ x: p.x, z: p.z }));
export const BRIDGE = BRIDGES[0];

/** roads: our base -> south bridge -> enemy outpost, and a northern loop over the second bridge */
export const ROAD: Vec2[] = smoothPath([
  { x: -820, z: 580 }, { x: -600, z: 430 }, { x: -360, z: 260 }, { x: BRIDGES[0].x - 140, z: BRIDGES[0].z + 40 }, BRIDGES[0],
  { x: BRIDGES[0].x + 150, z: BRIDGES[0].z - 50 }, { x: 420, z: -150 }, { x: 640, z: -330 }, { x: 760, z: -470 },
]);
export const ROAD2: Vec2[] = smoothPath([
  { x: -600, z: 430 }, { x: -560, z: 60 }, { x: -380, z: -300 }, { x: BRIDGES[1].x - 160, z: BRIDGES[1].z + 10 }, BRIDGES[1],
  { x: BRIDGES[1].x + 170, z: BRIDGES[1].z - 10 }, { x: 640, z: -560 }, { x: 760, z: -520 },
]);
export const ROADS = [ROAD, ROAD2];

export interface GroundDetail {
  /** props for contact shadows: position and footprint radius */
  props: { x: number; z: number; r: number; building?: boolean }[];
  /** concrete pads under the bases */
  pads: { x: number; z: number; w: number; h: number; team: "ally" | "enemy" }[];
}

export const TRACKS: Vec2[][] = [
  smoothPath([{ x: 1480, z: -620 }, { x: 1100, z: -520 }, { x: 820, z: -300 }, { x: 640, z: -120 }]),
  smoothPath([{ x: 1480, z: -500 }, { x: 1150, z: -380 }, { x: 900, z: -160 }, { x: 760, z: 40 }]),
  smoothPath([{ x: 1480, z: 700 }, { x: 1150, z: 520 }, { x: 900, z: 260 }, { x: 600, z: 80 }]),
  smoothPath([{ x: 1100, z: -1140 }, { x: 1060, z: -880 }, { x: 980, z: -700 }, { x: 900, z: -600 }]),
  smoothPath([{ x: 1480, z: -120 }, { x: 1250, z: -80 }, { x: 1000, z: 40 }, { x: 700, z: 60 }]),
];

async function img(url: string) {
  const i = new Image();
  i.src = url;
  await i.decode();
  return i;
}

const toCanvas = (p: Vec2) => ({ x: p.x + WORLD_W / 2, y: p.z + WORLD_H / 2 });

function strokePath(ctx: CanvasRenderingContext2D, path: Vec2[]) {
  ctx.beginPath();
  path.forEach((p, i) => {
    const c = toCanvas(p);
    if (i) ctx.lineTo(c.x, c.y);
    else ctx.moveTo(c.x, c.y);
  });
  ctx.stroke();
}

export async function buildGround(base: string, detail?: GroundDetail) {
  const [snowA, snowB, ice] = await Promise.all([
    img(`${base}/source/tiles/tile-snow-a.png`),
    img(`${base}/source/tiles/tile-snow-b.png`),
    img(`${base}/source/tiles-adjusted/tile-ice.png`),
  ]);
  const cv = document.createElement("canvas");
  cv.width = WORLD_W;
  cv.height = WORLD_H;
  const ctx = cv.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  const r = rng(7);

  // snow: seamless plain tile; the grassy tile is blended in
  // through a dithered noise mask instead of whole 128 px squares
  // classic seamless trick: blend each tile with a half-offset copy of itself,
  // weighted so tile edges come from the (continuous) tile centre
  const tiled = (src: HTMLImageElement) => {
    const t = document.createElement("canvas");
    t.width = t.height = 128;
    const tg = t.getContext("2d")!;
    tg.drawImage(src, 0, 0);
    const a = tg.getImageData(0, 0, 128, 128);
    const out = tg.createImageData(128, 128);
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 128; x++) {
        const w = Math.min(1 - Math.abs(x - 63.5) / 64, 1 - Math.abs(y - 63.5) / 64);
        const k = Math.min(1, Math.max(0, (w - 0.08) / 0.3));
        const i = (y * 128 + x) * 4, j = (((y + 64) % 128) * 128 + ((x + 64) % 128)) * 4;
        for (let c = 0; c < 3; c++) out.data[i + c] = a.data[i + c] * k + a.data[j + c] * (1 - k);
        out.data[i + 3] = 255;
      }
    tg.putImageData(out, 0, 0);
    const c = document.createElement("canvas");
    c.width = WORLD_W;
    c.height = WORLD_H;
    const g = c.getContext("2d")!;
    g.fillStyle = g.createPattern(t, "repeat")!;
    g.fillRect(0, 0, WORLD_W, WORLD_H);
    return c;
  };
  ctx.drawImage(tiled(snowA), 0, 0);
  const grass = tiled(snowB);
  const mask = document.createElement("canvas");
  mask.width = WORLD_W / 4;
  mask.height = WORLD_H / 4;
  const mg = mask.getContext("2d")!;
  const md = mg.createImageData(mask.width, mask.height);
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < mask.height; y++)
    for (let x = 0; x < mask.width; x++) {
      const n = fbm(x / 70, y / 70, 5);
      const on = (n - 0.48) * 10 > bayer[(y % 4) * 4 + (x % 4)] / 16;
      md.data[(y * mask.width + x) * 4 + 3] = on ? 255 : 0;
    }
  mg.putImageData(md, 0, 0);
  const gg = grass.getContext("2d")!;
  gg.imageSmoothingEnabled = false;
  gg.globalCompositeOperation = "destination-in";
  gg.drawImage(mask, 0, 0, WORLD_W, WORLD_H);
  ctx.drawImage(grass, 0, 0);

  // soft drift shading: a few large cool patches (pixel-stepped)
  for (let i = 0; i < 60; i++) {
    const cx = r() * WORLD_W, cy = r() * WORLD_H, rad = 40 + r() * 90;
    ctx.fillStyle = "rgba(150,175,215,0.10)";
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.ellipse(cx + k * 6, cy + k * 3, rad * (1 - k * 0.25), rad * 0.55 * (1 - k * 0.25), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // tread marks (two parallel lines per track)
  ctx.lineCap = "round";
  for (const t of TRACKS) {
    for (const side of [-7, 7]) {
      const off = t.map((p, i) => {
        const q = t[Math.min(i + 1, t.length - 1)], o = t[Math.max(i - 1, 0)];
        const dx = q.x - o.x, dz = q.z - o.z, l = Math.hypot(dx, dz) || 1;
        return { x: p.x - (dz / l) * side, z: p.z + (dx / l) * side };
      });
      ctx.strokeStyle = "rgba(120,140,175,0.55)";
      ctx.lineWidth = 5;
      strokePath(ctx, off);
      ctx.strokeStyle = "rgba(95,112,150,0.5)";
      ctx.lineWidth = 2;
      ctx.setLineDash([2, 3]);
      strokePath(ctx, off);
      ctx.setLineDash([]);
    }
  }

  // river: snow shadow lip, dark ice edge, ice body
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#a9bdd6";
  ctx.lineWidth = RIVER_HALF * 2 + 14;
  strokePath(ctx, RIVER);
  ctx.strokeStyle = "#2f6d86";
  ctx.lineWidth = RIVER_HALF * 2 + 4;
  strokePath(ctx, RIVER);
  ctx.strokeStyle = ctx.createPattern(ice, "repeat")!;
  ctx.lineWidth = RIVER_HALF * 2 - 2;
  strokePath(ctx, RIVER);
  // white frost streaks along the flow
  ctx.strokeStyle = "rgba(230,248,255,0.55)";
  ctx.lineWidth = 1;
  for (let k = 0; k < 7; k++) {
    const off = (r() - 0.5) * RIVER_HALF * 1.4;
    const seg = RIVER.slice(Math.floor(r() * 60), Math.floor(r() * 60) + 80 + Math.floor(r() * 120));
    ctx.setLineDash([6 + r() * 20, 8 + r() * 30]);
    strokePath(ctx, seg.map((p) => ({ x: p.x + off, z: p.z })));
  }
  ctx.setLineDash([]);

  // pebble banks: rounded stones with a snow cap and a cool shadow
  for (let i = 0; i < RIVER.length - 1; i += 2) {
    const a = RIVER[i], b = RIVER[i + 1];
    const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1;
    for (const side of [-1, 1]) {
      if (r() < 0.2) continue;
      const d = RIVER_HALF + 4 + r() * 6;
      const p = toCanvas({ x: a.x - (dz / l) * d * side, z: a.z + (dx / l) * d * side });
      const rx = 2.5 + r() * 2.5, ry = rx * (0.6 + r() * 0.2);
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = "#8ea3c0";
      ctx.beginPath(); ctx.ellipse(x + 1, y + 1.5, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = r() < 0.5 ? "#5d6b82" : "#6f7d94";
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f2f8ff";
      ctx.beginPath(); ctx.ellipse(x - rx * 0.15, y - ry * 0.45, rx * 0.7, ry * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  if (detail) paintDetail(ctx, detail);

  const tex = pixelTexture(new THREE.CanvasTexture(cv));
  const geo = new THREE.PlaneGeometry(WORLD_W, WORLD_H);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
  mesh.receiveShadow = true;
  return mesh;
}

// ---------------------------------------------------------------------------
// hand-placed and scattered detail, all drawn as pixel clusters

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function paintDetail(ctx: CanvasRenderingContext2D, d: GroundDetail) {
  const r = rng(99);
  const inRiver = (x: number, z: number) => distToPath(RIVER, x, z) < RIVER_HALF + 8;

  // wind drifts: long soft ridges, lit on the upwind side, shadowed behind
  for (let i = 0; i < 140; i++) {
    const x = (r() - 0.5) * WORLD_W, z = (r() - 0.5) * WORLD_H;
    if (inRiver(x, z)) continue;
    const c = toCanvas({ x, z }), len = 24 + r() * 60, bend = (r() - 0.5) * 14;
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.quadraticCurveTo(c.x + len / 2, c.y + bend - 3, c.x + len, c.y); ctx.stroke();
    ctx.strokeStyle = "rgba(150,172,212,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(c.x + 2, c.y + 2); ctx.quadraticCurveTo(c.x + len / 2, c.y + bend, c.x + len - 2, c.y + 2); ctx.stroke();
  }

  // roads: trampled, slightly grey snow with two darker ruts and slush speckle
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const rr = rng(5);
  for (const road of ROADS) {
    ctx.strokeStyle = "rgba(132,150,186,0.7)";
    ctx.lineWidth = 46;
    strokePath(ctx, road);
    ctx.strokeStyle = "rgba(168,182,210,0.95)";
    ctx.lineWidth = 36;
    strokePath(ctx, road);
    for (let i = 0; i < road.length; i++)
      for (let k = 0; k < 4; k++) {
        const c = toCanvas({ x: road[i].x + (rr() - 0.5) * 32, z: road[i].z + (rr() - 0.5) * 32 });
        px(ctx, c.x, c.y, 1 + Math.floor(rr() * 2), 1, rr() < 0.5 ? "#9aaac6" : "#e6eefa");
      }
    for (const side of [-9, 9]) {
      const off = road.map((p, i) => {
        const q = road[Math.min(i + 1, road.length - 1)], o = road[Math.max(i - 1, 0)];
        const dx = q.x - o.x, dz = q.z - o.z, l = Math.hypot(dx, dz) || 1;
        return { x: p.x - (dz / l) * side, z: p.z + (dx / l) * side };
      });
      ctx.strokeStyle = "rgba(104,118,154,0.8)";
      ctx.lineWidth = 5;
      strokePath(ctx, off);
      ctx.strokeStyle = "rgba(80,92,126,0.7)";
      ctx.lineWidth = 1;
      strokePath(ctx, off);
    }
  }

  // base pads: concrete slabs with panel seams, hazard edging, drifted snow on the rim
  for (const p of d.pads) {
    const c = toCanvas({ x: p.x - p.w / 2, z: p.z - p.h / 2 });
    const x0 = Math.round(c.x), y0 = Math.round(c.y);
    px(ctx, x0 - 2, y0 + 3, p.w + 4, p.h + 2, "rgba(70,86,118,0.35)");
    px(ctx, x0, y0, p.w, p.h, "#9aa3b0");
    for (let y = 0; y < p.h; y += 2)
      for (let x = (y / 2) % 2; x < p.w; x += 2) if (r() < 0.18) px(ctx, x0 + x, y0 + y, 1, 1, r() < 0.5 ? "#8b94a2" : "#a9b1bd");
    ctx.fillStyle = "#7d8694";
    for (let x = 32; x < p.w; x += 32) ctx.fillRect(x0 + x, y0, 1, p.h);
    for (let y = 32; y < p.h; y += 32) ctx.fillRect(x0, y0 + y, p.w, 1);
    const hz = p.team === "ally" ? ["#e8642c", "#2a2e36"] : ["#c9a24a", "#3a2a22"];
    for (let x = 0; x < p.w; x++) {
      const col = Math.floor((x + 0) / 4) % 2 ? hz[0] : hz[1];
      px(ctx, x0 + x, y0 + 1, 1, 3, col);
      px(ctx, x0 + x, y0 + p.h - 4, 1, 3, col);
    }
    for (let y = 0; y < p.h; y++) {
      const col = Math.floor(y / 4) % 2 ? hz[0] : hz[1];
      px(ctx, x0 + 1, y0 + y, 3, 1, col);
      px(ctx, x0 + p.w - 4, y0 + y, 3, 1, col);
    }
    for (let i = 0; i < p.w + p.h; i++) {
      // snow lumps spilling over the rim
      const t = r(), onX = r() < p.w / (p.w + p.h);
      const sx = onX ? x0 + t * p.w : x0 + (r() < 0.5 ? 0 : p.w);
      const sy = onX ? y0 + (r() < 0.5 ? 0 : p.h) : y0 + t * p.h;
      px(ctx, sx - 1, sy - 1, 2 + Math.floor(r() * 3), 2, "#f4f8ff");
    }
    // a few oil stains
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = "rgba(40,44,56,0.25)";
      ctx.beginPath();
      ctx.ellipse(x0 + 20 + r() * (p.w - 40), y0 + 20 + r() * (p.h - 40), 5 + r() * 8, 3 + r() * 4, r() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // contact shadows: cool, soft-stepped ovals under every prop
  for (const p of d.props) {
    const c = toCanvas({ x: p.x + 3, z: p.z + 3 });
    const rx = p.r * (p.building ? 1.15 : 1.25), ry = rx * 0.8;
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = `rgba(70,92,140,${0.1 + k * 0.06})`;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, rx * (1 - k * 0.22), ry * (1 - k * 0.22), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // dry grass tufts poking through the snow, and gravel specks
  const grass = ["#8a7752", "#a8915e", "#6f6146"];
  for (let i = 0; i < 1400; i++) {
    const x = (r() - 0.5) * WORLD_W, z = (r() - 0.5) * WORLD_H;
    if (inRiver(x, z) || ROADS.some((rd) => distToPath(rd, x, z) < 24)) continue;
    const c = toCanvas({ x, z });
    if (r() < 0.7) {
      const blades = 2 + Math.floor(r() * 4);
      for (let b = 0; b < blades; b++) {
        const h = 2 + Math.floor(r() * 4), bx = c.x + b - blades / 2 + (r() < 0.3 ? 1 : 0);
        px(ctx, bx, c.y - h, 1, h, grass[Math.floor(r() * 3)]);
      }
      px(ctx, c.x - blades / 2, c.y, blades + 1, 1, "rgba(120,140,180,0.5)");
    } else {
      px(ctx, c.x, c.y, 2, 1, "#5d6878");
      px(ctx, c.x, c.y - 1, 2, 1, "#f2f7ff");
    }
  }

  // ice cracks: jagged white lines with a dark edge
  for (let i = 0; i < 46; i++) {
    const p = RIVER[Math.floor(r() * RIVER.length)];
    let x = p.x + (r() - 0.5) * RIVER_HALF * 1.4, z = p.z + (r() - 0.5) * 30;
    let a = r() * Math.PI * 2;
    const segs = 3 + Math.floor(r() * 5);
    for (let s = 0; s < segs; s++) {
      const l = 4 + r() * 9, nx = x + Math.cos(a) * l, nz = z + Math.sin(a) * l;
      if (distToPath(RIVER, nx, nz) > RIVER_HALF - 4) break;
      const c0 = toCanvas({ x, z }), c1 = toCanvas({ x: nx, z: nz });
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(30,80,110,0.6)";
      ctx.beginPath(); ctx.moveTo(c0.x + 0.5, c0.y + 1.5); ctx.lineTo(c1.x + 0.5, c1.y + 1.5); ctx.stroke();
      ctx.strokeStyle = "rgba(235,250,255,0.85)";
      ctx.beginPath(); ctx.moveTo(c0.x + 0.5, c0.y + 0.5); ctx.lineTo(c1.x + 0.5, c1.y + 0.5); ctx.stroke();
      x = nx; z = nz; a += (r() - 0.5) * 1.6;
    }
  }

  // bridges: timber deck on stone piers across the whole river, dark rails, snow on the rails
  for (const BR of BRIDGES) {
    const i0 = RIVER.reduce((bi, p, i) => (Math.hypot(p.x - BR.x, p.z - BR.z) < Math.hypot(RIVER[bi].x - BR.x, RIVER[bi].z - BR.z) ? i : bi), 0);
    const a = RIVER[Math.max(0, i0 - 2)], b = RIVER[Math.min(RIVER.length - 1, i0 + 2)];
    const flow = Math.atan2(b.z - a.z, b.x - a.x);
    const c = toCanvas(BR), L = RIVER_HALF * 2 + 34, Wd = 40;
    ctx.save();
    ctx.translate(Math.round(c.x), Math.round(c.y));
    ctx.rotate(flow);
    px(ctx, -Wd / 2 + 3, -L / 2 + 4, Wd, L, "rgba(20,40,60,0.45)"); // shadow on the ice
    for (const py of [-L / 2 + 22, -10, 14, L / 2 - 30]) {
      px(ctx, -Wd / 2 - 4, py, Wd + 8, 10, "#59606c"); // stone piers
      px(ctx, -Wd / 2 - 4, py, Wd + 8, 2, "#8a93a2");
    }
    for (let y = -L / 2; y < L / 2; y += 4) {
      px(ctx, -Wd / 2, y, Wd, 3, r() < 0.5 ? "#7a5638" : "#6b4a30");
      px(ctx, -Wd / 2, y + 3, Wd, 1, "#3e2a1c");
      if (r() < 0.5) px(ctx, -Wd / 2 + r() * Wd, y, 2 + r() * 6, 1, "#f2f6ff");
    }
    for (const sx of [-Wd / 2 - 3, Wd / 2]) {
      px(ctx, sx, -L / 2, 3, L, "#2f2a28");
      for (let y = -L / 2; y < L / 2; y += 2) if (r() < 0.6) px(ctx, sx, y, 3, 1, "#eef4ff");
      for (let y = -L / 2; y < L / 2; y += 14) px(ctx, sx - 1, y, 5, 3, "#1e1a19");
    }
    ctx.restore();
  }
}
