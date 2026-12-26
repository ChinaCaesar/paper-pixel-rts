// Static layout of the snow valley: two bases, forests, rocks, props.
import { RIVER, RIVER_HALF, ROADS, TRACKS, WORLD_H, WORLD_W } from "./ground";
import { distToPath, fbm, rng } from "./util";

export interface Placement {
  kind: string;
  x: number;
  z: number;
  yaw: number;
}
export interface Obstacle {
  x: number;
  z: number;
  r: number;
}

export const ALLY_BASE = { x: -950, z: 620 };
export const ENEMY_BASE = { x: 900, z: -520 };
/** where enemy waves enter the map (east edge, north-east, south-east) */
export const SPAWNS = [
  { x: 1100, z: -80 }, { x: 980, z: -980 }, { x: 1150, z: 640 }, { x: 1250, z: -520 },
];
const CLEARINGS = [
  { x: ALLY_BASE.x, z: ALLY_BASE.z, r: 320 },
  { x: ENEMY_BASE.x, z: ENEMY_BASE.z, r: 280 },
  { x: -300, z: 90, r: 200 }, // open snowfield west of the south bridge
  { x: 520, z: 60, r: 200 }, // killing field east of the south bridge
  { x: -150, z: -560, r: 170 },
  { x: 1100, z: 200, r: 220 },
  { x: 900, z: -900, r: 160 },
  ...SPAWNS.map((s) => ({ x: s.x, z: s.z, r: 150 })),
];

const RADIUS: Record<string, number> = {
  "prop-pine-a": 11, "prop-pine-b": 10, "prop-pine-c": 13,
  "prop-rock-a": 10, "prop-rock-b": 16, "prop-rock-c": 6,
  "prop-crates": 14, "prop-barrels": 10, "prop-barricade": 18, "prop-windsock": 5,
  "bld-ally-hq": 52, "bld-ally-factory": 60, "bld-enemy-outpost": 52, "turret-enemy-base": 22,
};

export const RADII = RADIUS;

/** concrete pads under the bases */
export const PADS = [
  { x: ALLY_BASE.x - 5, z: ALLY_BASE.z - 30, w: 330, h: 190, team: "ally" as const },
  { x: ENEMY_BASE.x + 60, z: ENEMY_BASE.z - 55, w: 160, h: 140, team: "enemy" as const },
];

export function layoutWorld() {
  const r = rng(2026);
  const props: Placement[] = [];
  const obstacles: Obstacle[] = [];
  const free = (x: number, z: number, rad: number) => obstacles.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + rad + 2);
  const put = (kind: string, x: number, z: number, yaw = 0, block = true) => {
    props.push({ kind, x, z, yaw });
    if (block) obstacles.push({ x, z, r: RADIUS[kind] ?? 10 });
  };

  // ally base (orange): command centre, factory, supplies
  put("bld-ally-hq", ALLY_BASE.x - 70, ALLY_BASE.z - 30);
  put("bld-ally-factory", ALLY_BASE.x + 80, ALLY_BASE.z - 10);
  put("prop-crates", ALLY_BASE.x - 10, ALLY_BASE.z + 95, 0.2);
  put("prop-crates", ALLY_BASE.x + 22, ALLY_BASE.z + 110, -0.4);
  put("prop-barrels", ALLY_BASE.x - 40, ALLY_BASE.z + 105, 0.5);
  put("prop-windsock", ALLY_BASE.x + 170, ALLY_BASE.z - 90, 0);

  // enemy outpost (sand): outpost, gun emplacement, barricade line, supplies
  put("bld-enemy-outpost", ENEMY_BASE.x + 60, ENEMY_BASE.z - 60);
  put("turret-enemy-base", ENEMY_BASE.x - 90, ENEMY_BASE.z + 30);
  for (let i = 0; i < 4; i++) put("prop-barricade", ENEMY_BASE.x - 170 + i * 62, ENEMY_BASE.z + 120 + (i % 2) * 8, 0.12 * (i - 1.5));
  put("prop-barrels", ENEMY_BASE.x + 150, ENEMY_BASE.z + 10, 1.1);
  put("prop-crates", ENEMY_BASE.x + 140, ENEMY_BASE.z + 50, 0.7);
  put("prop-windsock", ENEMY_BASE.x - 200, ENEMY_BASE.z - 120, 0);
  put("prop-windsock", -260, 160, 0);

  // rocks: along the river banks and scattered
  for (let i = 0; i < RIVER.length; i += 9) {
    if (r() < 0.45) continue;
    const p = RIVER[i], side = r() < 0.5 ? -1 : 1, q = RIVER[Math.min(i + 1, RIVER.length - 1)];
    const dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz) || 1, d = RIVER_HALF + 18 + r() * 20;
    const x = p.x - (dz / l) * d * side, z = p.z + (dx / l) * d * side;
    const kind = ["prop-rock-a", "prop-rock-b", "prop-rock-c"][Math.floor(r() * 3)];
    if (free(x, z, RADIUS[kind]) && !ROADS.some((rd) => distToPath(rd, x, z) < 44)) put(kind, x, z, r() * Math.PI * 2);
  }
  for (let i = 0; i < 160; i++) {
    const x = (r() - 0.5) * (WORLD_W - 120), z = (r() - 0.5) * (WORLD_H - 120);
    const kind = ["prop-rock-a", "prop-rock-b", "prop-rock-c", "prop-rock-c"][Math.floor(r() * 4)];
    if (distToPath(RIVER, x, z) < RIVER_HALF + 16 || ROADS.some((rd) => distToPath(rd, x, z) < 36) || !free(x, z, RADIUS[kind])) continue;
    put(kind, x, z, r() * Math.PI * 2);
  }

  // forests: noise-driven density, kept off the river, clearings and tracks
  const step = 22;
  for (let z = -WORLD_H / 2 + 30; z < WORLD_H / 2 - 20; z += step)
    for (let x = -WORLD_W / 2 + 30; x < WORLD_W / 2 - 20; x += step) {
      const jx = x + (r() - 0.5) * step * 0.9, jz = z + (r() - 0.5) * step * 0.9;
      const dens = fbm(jx / 260, jz / 260, 3);
      if (dens < 0.5 || r() > (dens - 0.5) * 3.2) continue;
      if (distToPath(RIVER, jx, jz) < RIVER_HALF + 26) continue;
      if (CLEARINGS.some((c) => Math.hypot(c.x - jx, c.z - jz) < c.r)) continue;
      if (TRACKS.some((t) => distToPath(t, jx, jz) < 30)) continue;
      if (ROADS.some((rd) => distToPath(rd, jx, jz) < 42)) continue;
      const pick = r();
      const kind = pick < 0.45 ? "prop-pine-a" : pick < 0.75 ? "prop-pine-c" : "prop-pine-b";
      if (!free(jx, jz, RADIUS[kind] - 4)) continue;
      put(kind, jx, jz, r() * Math.PI * 2);
    }
  return { props, obstacles };
}
