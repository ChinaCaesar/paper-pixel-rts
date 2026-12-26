// Every sound of the show, synthesised sample by sample (no recordings). Each one is built in layers: a hard transient,
// a saturated body, sub bass and a tail. Pure functions of a seed, so they can be measured or exported without a browser.
import { rng } from "../util";

export const SR = 48000;
type Buf = Float32Array;
const TAU = Math.PI * 2;
const make = (s: number) => new Float32Array(Math.ceil(s * SR));
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const lerpExp = (a: number, b: number, u: number) => a * (b / a) ** clamp(u, 0, 1);

type Curve = number | ((t: number) => number);
const at = (c: Curve, t: number) => (typeof c === "number" ? c : c(t));

/** state-variable filter with a moving cutoff */
function filt(x: Buf, kind: "lp" | "hp" | "bp", f: Curve, q = 0.7): Buf {
  const y = new Float32Array(x.length);
  let a = 0, b = 0, g = 0, k = 1 / q, h = 0;
  for (let i = 0; i < x.length; i++) {
    if (i % 16 === 0) {
      g = Math.tan((Math.PI * clamp(at(f, i / SR), 10, SR * 0.45)) / SR);
      h = 1 / (1 + g * (g + k));
    }
    const v3 = x[i] - b, v1 = h * a + g * h * v3, v2 = b + g * h * a + g * g * h * v3;
    a = 2 * v1 - a;
    b = 2 * v2 - b;
    y[i] = kind === "lp" ? v2 : kind === "bp" ? v1 * k : x[i] - k * v1 - v2;
  }
  return y;
}
function noise(s: number, r: () => number): Buf {
  const b = make(s);
  for (let i = 0; i < b.length; i++) b[i] = r() * 2 - 1;
  return b;
}
/** phase-accumulating oscillator */
function osc(s: number, f: Curve, w: "sin" | "saw" | "sq" = "sin", ph = 0): Buf {
  const b = make(s);
  let p = ph;
  for (let i = 0; i < b.length; i++) {
    const dp = at(f, i / SR) / SR;
    p += dp;
    const u = p - Math.floor(p);
    if (w === "sin") b[i] = Math.sin(TAU * u);
    else {
      // band-limited steps keep the edges from sounding like a toy
      const blep = (t: number) => (t < dp ? (t /= dp, t + t - t * t - 1) : t > 1 - dp ? (t = (t - 1) / dp, t * t + t + t + 1) : 0);
      b[i] = w === "saw" ? 2 * u - 1 - blep(u) : (u < 0.5 ? 1 : -1) + blep(u) - blep((u + 0.5) % 1);
    }
  }
  return b;
}
const shape = (b: Buf, e: (t: number) => number) => { for (let i = 0; i < b.length; i++) b[i] *= e(i / SR); return b; };
/** attack, then exponential decay with the given time constant */
const hit = (a: number, tau: number) => (t: number) => (t < a ? t / a : Math.exp(-(t - a) / tau));
const drive = (b: Buf, k: number) => { const n = Math.tanh(k); for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * k) / n; return b; };
function mix(out: Buf, b: Buf, gain = 1, t = 0): Buf {
  const o = Math.round(t * SR), n = Math.min(b.length, out.length - o);
  for (let i = 0; i < n; i++) out[o + i] += b[i] * gain;
  return out;
}
/** struck metal: inharmonic partials, higher ones die first */
function metal(s: number, f: number, tau: number, r: () => number, ratios = [1, 1.51, 2.27, 2.76, 3.86, 5.4, 7.1, 8.93]): Buf {
  const b = make(s);
  ratios.forEach((k, i) => mix(b, shape(osc(s, f * k * (1 + (r() - 0.5) * 0.02), "sin", r()), hit(0.0008, tau / (1 + i * 0.55))), 0.6 / (1 + i * 0.45)));
  return b;
}
/** electrical crackle: random sparse impulses, rung through a bright filter */
function crackle(s: number, rate: Curve, r: () => number, f = 3600): Buf {
  const b = make(s);
  for (let i = 0; i < b.length; i++) if (r() < at(rate, i / SR) / SR) b[i] = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 0.65) * 7;
  return filt(b, "bp", f, 0.9);
}
/** keep the weight, but let small speakers hear the hit: scale what lies under 130 Hz, lift what lies over 1.6 kHz */
function balance(b: Buf, low: number, high: number): Buf {
  const lo = filt(b, "lp", 130, 0.7), mid = filt(b, "hp", 130, 0.7), hi = filt(b, "hp", 1600, 0.6), o = new Float32Array(b.length);
  let m = 1e-9;
  for (let i = 0; i < b.length; i++) m = Math.max(m, Math.abs((o[i] = mid[i] - lo[i] * low + hi[i] * (high - 1))));
  for (let i = 0; i < b.length; i++) o[i] /= m;
  return drive(o, 1.7);
}
/** last touches: remove rumble below hearing, fade the end, set the peak */
function finish(b: Buf, peak: number, fade = 0.02): Buf {
  b = filt(b, "hp", 26, 0.7);
  const n = Math.round(fade * SR);
  for (let i = 0; i < n; i++) b[b.length - 1 - i] *= i / n;
  let m = 1e-9;
  for (const v of b) m = Math.max(m, Math.abs(v));
  for (let i = 0; i < b.length; i++) b[i] *= peak / m;
  return b;
}

const sub = (s: number, f0: number, f1: number, tau: number, drop = 0.12) => shape(osc(s, (t) => f1 + (f0 - f1) * Math.exp(-t / drop)), hit(0.003, tau));

function blast(r: () => number, big: number): Buf {
  const s = 1.5 + big * 1.5, b = make(s);
  mix(b, shape(filt(noise(0.05, r), "hp", 1800), hit(0.0004, 0.008)), 0.9); // crack
  const body = shape(filt(noise(s, r), "lp", (t) => 90 + (2600 + 1400 * big) * Math.exp(-t / (0.09 + 0.07 * big)), 0.8), hit(0.002, 0.2 + 0.2 * big));
  mix(b, drive(body, 5), 0.95);
  mix(b, drive(sub(s, 120, 31, 0.28 + 0.28 * big), 2.2), 1);
  // the roll that follows, uneven like fire
  const roll = filt(filt(noise(s, r), "lp", 190, 0.8), "hp", 38), wob = filt(noise(s, r), "lp", 7);
  let w = 1e-9;
  for (const v of wob) w = Math.max(w, Math.abs(v));
  for (let i = 0; i < roll.length; i++) roll[i] *= 0.65 + (0.6 * wob[i]) / w;
  mix(b, shape(drive(roll, 6), (t) => Math.min(1, t / 0.08) * Math.exp(-t / (0.35 + 0.5 * big))), 0.55);
  mix(b, shape(crackle(s, (t) => 170 * Math.exp(-t / 0.5), r, 2300), (t) => (t > 0.12 ? 1 : 0)), 0.09); // debris
  return drive(b, 1.6);
}

function zap(r: () => number): Buf {
  const s = 1.5, b = make(s);
  mix(b, shape(filt(noise(0.04, r), "hp", 3200), hit(0.0002, 0.006)), 1.2);
  // arc: noise torn by a 100 Hz mains gate and by random drop-outs
  const arc = filt(noise(s, r), "bp", (t) => 5200 * Math.exp(-t / 0.35) + 700, 0.6), g = make(s);
  let v = 1;
  for (let i = 0; i < g.length; i++) { if (r() < 95 / SR) v = 0.1 + r() * 0.9; g[i] = v * ((i / SR) * 100 % 1 < 0.42 ? 1 : 0.22); }
  for (let i = 0; i < arc.length; i++) arc[i] *= g[i];
  mix(b, shape(drive(arc, 5), hit(0.001, 0.2)), 0.85);
  // plasma growl: detuned saws, falling, cut open by the filter
  for (const d of [1, 1.013, 0.503]) mix(b, shape(filt(osc(s, (t) => (62 + 150 * Math.exp(-t / 0.07)) * d, "saw"), "lp", (t) => 300 + 4200 * Math.exp(-t / 0.11), 2.4), hit(0.002, 0.22)), 0.32);
  mix(b, drive(sub(s, 150, 34, 0.3, 0.06), 2.4), 0.95);
  mix(b, shape(crackle(s, (t) => 420 * Math.exp(-t / 0.4), r, 5200), hit(0.01, 0.6)), 0.2);
  return drive(b, 1.8);
}

/** length matches the show's charging time and stops dead: the silence before the strike */
function charge(r: () => number): Buf {
  const s = 1.6, b = make(s), up = (t: number) => t / s;
  const cut = (t: number) => lerpExp(160, 5200, up(t) ** 1.4);
  for (const d of [1, 1.007, 1.5, 0.5]) mix(b, shape(filt(osc(s, (t) => lerpExp(41, 123, up(t) ** 1.8) * d, "saw"), "lp", cut, 3), (t) => 0.15 + up(t) ** 1.6), 0.24);
  // coil whine under a gate that speeds up
  let p = 0;
  const gate = make(s);
  for (let i = 0; i < gate.length; i++) { p += lerpExp(7, 34, up(i / SR)) / SR; gate[i] = p % 1 < 0.55 ? 1 : 0.18; }
  const whine = osc(s, (t) => lerpExp(420, 2300, up(t) ** 1.5)), mod = osc(s, (t) => lerpExp(97, 610, up(t)));
  for (let i = 0; i < whine.length; i++) whine[i] *= gate[i] * (0.4 + 0.6 * mod[i]);
  mix(b, shape(whine, (t) => up(t) ** 2), 0.2);
  const air = filt(noise(s, r), "bp", (t) => lerpExp(300, 7000, up(t) ** 1.3), 1.4);
  mix(b, shape(air, (t) => up(t) ** 2.2), 0.42);
  mix(b, shape(crackle(s, (t) => 20 + 330 * up(t) ** 2, r, 4600), (t) => 0.3 + 0.7 * up(t)), 0.2);
  mix(b, shape(osc(s, (t) => lerpExp(33, 55, up(t))), (t) => up(t)), 0.5);
  return drive(b, 2);
}

function online(r: () => number): Buf {
  const s = 2.6, b = make(s);
  mix(b, drive(sub(s, 160, 36, 0.6, 0.1), 2.2), 1);
  // a dark fifth opening up, then draining away
  for (const [f, k] of [[55, 1], [82.4, 0.8], [110.4, 0.7], [164.6, 0.4], [55.3, 1]])
    mix(b, shape(filt(osc(s, f, "saw", r()), "lp", (t) => 180 + 4200 * Math.min(1, t / 0.06) * Math.exp(-t / 0.5), 2), hit(0.02, 0.75)), 0.2 * k);
  mix(b, zap(r), 0.5);
  mix(b, shape(filt(noise(s, r), "bp", (t) => 900 + 5200 * Math.exp(-t / 0.5), 1), hit(0.03, 0.4)), 0.3);
  mix(b, shape(crackle(s, (t) => 160 * Math.exp(-t / 0.8), r, 5000), () => 1), 0.12);
  return drive(b, 1.7);
}

/** matter being printed: a gated digital stream that climbs, over a motor */
function rise(r: () => number): Buf {
  const s = 1.3, b = make(s), step = 0.0325;
  for (let k = 0; k * step < s - 0.05; k++) {
    const u = (k * step) / s, f = 190 * 2 ** (u * 1.6) * [1, 1.5, 2, 3][k % 4];
    const g = osc(0.06, (t) => f * (1 + 0.5 * Math.exp(-t / 0.006)), "saw");
    mix(b, shape(filt(g, "bp", 900 + 2600 * u, 1.6), hit(0.0015, 0.012)), 0.4 + 0.3 * u, k * step);
    if (k % 2 === 0) mix(b, shape(filt(noise(0.03, r), "hp", 4200), hit(0.0005, 0.004)), 0.24, k * step);
  }
  mix(b, shape(filt(osc(s, (t) => 48 + 34 * (t / s), "saw"), "lp", (t) => 220 + 900 * (t / s), 1.6), (t) => Math.min(1, t / 0.1)), 0.55);
  mix(b, shape(filt(noise(s, r), "bp", (t) => 400 + 2600 * (t / s), 1.4), (t) => 0.25 + 0.75 * (t / s)), 0.35);
  return drive(b, 1.8);
}

function servo(r: () => number): Buf {
  const s = 0.75, b = make(s), env = (t: number) => Math.min(1, t / 0.05) * clamp((s - t) / 0.12, 0, 1);
  mix(b, shape(filt(osc(s, (t) => 62 + 26 * Math.min(1, t / 0.25), "saw"), "lp", 520, 1.8), env), 0.6); // motor
  mix(b, shape(filt(noise(s, r), "bp", (t) => 950 + 500 * (t / s), 1.6), env), 0.35); // hydraulics
  for (let t = 0.05; t < s - 0.1; t += 0.052) mix(b, shape(metal(0.05, 420 + r() * 90, 0.012, r), hit(0.0005, 0.012)), 0.34, t); // gear teeth
  mix(b, shape(filt(noise(0.22, r), "hp", 2600), hit(0.004, 0.06)), 0.3, s - 0.24); // valve
  return drive(b, 2);
}

function clank(r: () => number): Buf {
  const s = 0.9, b = make(s);
  mix(b, shape(filt(noise(0.03, r), "bp", 2400, 0.7), hit(0.0003, 0.006)), 1);
  mix(b, metal(s, 176 + r() * 40, 0.16, r), 0.6);
  mix(b, drive(sub(s, 130, 52, 0.07, 0.03), 2), 0.9);
  return drive(b, 2.4);
}
function slam(r: () => number): Buf {
  const s = 1.9, b = make(s);
  mix(b, shape(filt(noise(0.08, r), "lp", 5200), hit(0.0004, 0.014)), 1);
  mix(b, metal(s, 68, 0.42, r), 0.75);
  mix(b, metal(s, 143, 0.22, r), 0.4);
  mix(b, drive(sub(s, 105, 33, 0.38, 0.05), 2.4), 1.1);
  mix(b, shape(drive(filt(noise(s, r), "lp", 420), 4), hit(0.004, 0.16)), 0.5);
  mix(b, shape(filt(noise(0.5, r), "hp", 3000), hit(0.03, 0.12)), 0.1, 0.16);
  return drive(b, 2);
}
/** bomb coming down: torn air that drops in pitch, no whistle tone */
function falling(r: () => number): Buf {
  const s = 0.95, b = make(s), e = (t: number) => (t / s) ** 1.5 * clamp((s - t) / 0.03, 0, 1);
  mix(b, shape(filt(noise(s, r), "bp", (t) => lerpExp(1900, 620, t / s), 7), e), 1.5);
  mix(b, shape(filt(noise(s, r), "bp", (t) => lerpExp(700, 260, t / s), 2), e), 0.8);
  return drive(b, 1.5);
}
function drone(r: () => number): Buf {
  const s = 7, b = make(s), swell = (t: number) => Math.sin(Math.min(1, t / s) * Math.PI) ** 0.8;
  const dop = (t: number) => 1.05 - 0.1 * clamp((t - 2) / 3, 0, 1);
  for (const f of [36.7, 37.4, 55.2, 73.9]) mix(b, filt(osc(s, (t) => f * dop(t), "saw", r()), "lp", (t) => 130 + 260 * swell(t), 1.2), 0.3);
  const w = filt(noise(s, r), "lp", 420, 0.8);
  for (let i = 0; i < w.length; i++) { const t = i / SR, p = (t * 13.5 * dop(t)) % 1; w[i] *= 0.25 + 1.3 * Math.exp(-p * 5); } // blades
  mix(b, w, 0.75);
  return drive(shape(b, swell), 2);
}
function engine(r: () => number): Buf {
  const s = 3.3, b = make(s), e = (t: number) => Math.min(1, t / 0.4) * clamp((s - t) / 0.7, 0, 1), rpm = (t: number) => (t < 2.4 ? 30 : 30 - 9 * clamp((t - 2.4) / 0.7, 0, 1));
  let p = 0;
  const n = filt(noise(s, r), "lp", 900);
  for (let i = 0; i < b.length; i++) { p += rpm(i / SR) / SR; b[i] = Math.exp(-(p % 1) * 6) * (0.7 + 0.5 * n[i]) - 0.16; } // diesel firing
  let o = drive(filt(b, "lp", 520, 1.1), 3);
  mix(o, filt(osc(s, (t) => rpm(t) * 1.5, "saw"), "lp", 240, 1), 0.35);
  for (let t = 0.1; t < s - 0.5; t += 0.071) mix(o, metal(0.08, 300 + r() * 160, 0.014, r), 0.1 + r() * 0.06, t); // tracks
  o = shape(o, e);
  return drive(o, 1.6);
}
function cannon(r: () => number): Buf {
  const s = 1.2, b = make(s);
  mix(b, shape(filt(noise(0.04, r), "hp", 1500), hit(0.0003, 0.007)), 1.1);
  mix(b, drive(shape(filt(noise(s, r), "lp", (t) => 150 + 4200 * Math.exp(-t / 0.05), 0.9), hit(0.001, 0.12)), 6), 0.9);
  mix(b, drive(sub(s, 170, 40, 0.16, 0.04), 2.4), 1.1);
  mix(b, metal(0.5, 210, 0.08, r), 0.14, 0.05);
  return drive(b, 2);
}
/** a horn across the field: two hard-edged voices, through a tin speaker */
function alarm(r: () => number): Buf {
  const s = 1.7, b = make(s);
  for (const t0 of [0, 0.8]) {
    const g = make(0.66), f = (t: number) => 233 + 118 * clamp(t / 0.3, 0, 1);
    for (const d of [1, 1.006, 1.498]) mix(g, osc(0.66, (t) => f(t) * d, "sq", r()), 0.3);
    mix(b, shape(g, (t) => Math.min(1, t / 0.03) * clamp((0.66 - t) / 0.08, 0, 1)), 1, t0);
  }
  return filt(filt(drive(b, 4), "bp", 850, 0.8), "lp", 2600);
}
/** rotary gun: ten dry cracks with a mechanical whirr under them */
function burst(r: () => number): Buf {
  const s = 0.75, b = make(s);
  for (let i = 0; i < 10; i++) {
    const t = i * 0.042;
    mix(b, shape(filt(noise(0.09, r), "bp", 1500 + r() * 900, 0.8), hit(0.0004, 0.016)), 1, t);
    mix(b, drive(sub(0.09, 190, 70, 0.03, 0.02), 2), 0.55, t);
  }
  mix(b, metal(0.6, 320, 0.05, r), 0.2);
  return drive(b, 2.4);
}
/** ignition crack, then a rushing tail */
function missile(r: () => number): Buf {
  const s = 1.1, b = make(s);
  mix(b, shape(filt(noise(0.06, r), "hp", 1200), hit(0.0004, 0.012)), 0.9);
  mix(b, drive(shape(filt(noise(s, r), "bp", (t) => 2600 * Math.exp(-t / 0.5) + 380, 0.8), (t) => Math.min(1, t / 0.03) * Math.exp(-t / 0.28)), 4), 0.9);
  mix(b, drive(sub(0.3, 130, 50, 0.1, 0.05), 2), 0.6);
  return drive(b, 1.6);
}
function collapse(r: () => number): Buf {
  const s = 3.4, b = make(s);
  mix(b, blast(r, 1), 0.7);
  for (let i = 0; i < 7; i++) { // hull plates groaning and dropping
    const t = 0.15 + i * 0.36 + r() * 0.16, f = 70 + r() * 90;
    mix(b, shape(filt(osc(0.6, (u) => f * (1 - 0.25 * u) * (1 + 0.05 * Math.sin(u * 70)), "saw"), "bp", f * 5, 3), hit(0.05, 0.16)), 0.5, t);
    mix(b, i % 2 ? clank(r) : slam(r), 0.32 * (1 - i / 9), t + 0.1);
  }
  return drive(b, 1.5);
}
function vent(r: () => number): Buf {
  const s = 1.1;
  return shape(filt(noise(s, r), "bp", (t) => 5200 - 2600 * (t / s), 0.7), (t) => Math.min(1, t / 0.02) * Math.exp(-t / 0.3));
}
/** systems ready: two short, dark data tones over a relay */
function ready(r: () => number): Buf {
  const s = 0.9, b = make(s);
  [[0, 196], [0.13, 293.7]].forEach(([t, f]) => {
    const c = osc(0.5, f), m = osc(0.5, f * 2.01), o = make(0.5);
    let p = 0;
    for (let i = 0; i < o.length; i++) { p += f / SR; o[i] = Math.sin(TAU * p + 2.4 * m[i] * Math.exp((-i / SR) * 14)) * 0.8 + c[i] * 0.2; }
    mix(b, shape(o, hit(0.003, 0.11)), 0.7, t);
  });
  mix(b, clank(r), 0.35);
  return b;
}

type Recipe = { f: (r: () => number) => Buf; peak: number; takes: number; /** share sent to the reverb */ wet: number; /** weight below 130 Hz and above 1.6 kHz */ eq?: [number, number]; /** pushes sustained sounds down */ duck?: boolean; bed?: boolean };
export const RECIPES: Record<string, Recipe> = {
  boom: { f: (r) => blast(r, 0.25), peak: 0.62, takes: 4, wet: 0.25, eq: [0.42, 2.2], duck: true },
  bigboom: { f: (r) => blast(r, 1), peak: 0.95, takes: 3, wet: 0.4, eq: [0.42, 2.2], duck: true },
  zap: { f: zap, peak: 0.95, takes: 3, wet: 0.45, eq: [0.2, 2.6], duck: true },
  charge: { f: charge, peak: 0.72, takes: 1, wet: 0.12, eq: [0.4, 2.2] },
  online: { f: online, peak: 0.95, takes: 1, wet: 0.5, eq: [0.34, 3], duck: true },
  rise: { f: rise, peak: 0.6, takes: 1, wet: 0.22, eq: [0.3, 2.2] },
  servo: { f: servo, peak: 0.42, takes: 2, wet: 0.16, eq: [0.35, 2] },
  clank: { f: clank, peak: 0.55, takes: 4, wet: 0.28, eq: [0.35, 3] },
  slam: { f: slam, peak: 0.92, takes: 2, wet: 0.42, eq: [0.2, 3.4], duck: true },
  whistle: { f: falling, peak: 0.3, takes: 3, wet: 0.2 },
  drone: { f: drone, peak: 0.55, takes: 1, wet: 0.12, eq: [0.5, 1.5], bed: true },
  engine: { f: engine, peak: 0.5, takes: 1, wet: 0.1, eq: [0.5, 2], bed: true },
  cannon: { f: cannon, peak: 0.8, takes: 3, wet: 0.35, eq: [0.38, 2.2], duck: true },
  burst: { f: burst, peak: 0.6, takes: 3, wet: 0.3, eq: [0.35, 2] },
  missile: { f: missile, peak: 0.62, takes: 4, wet: 0.3, eq: [0.35, 2] },
  alarm: { f: alarm, peak: 0.3, takes: 1, wet: 0.55 },
  collapse: { f: collapse, peak: 0.95, takes: 1, wet: 0.4, eq: [0.42, 2.2], duck: true },
  vent: { f: vent, peak: 0.25, takes: 1, wet: 0.2 },
  ready: { f: ready, peak: 0.4, takes: 1, wet: 0.3 },
};
export function render(kind: string, take = 0): Buf {
  const c = RECIPES[kind];
  let h = take * 7919 + 17;
  for (const ch of kind) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const b = c.f(rng(h));
  return finish(c.eq ? balance(b, ...c.eq) : b, c.peak);
}
/** open snowfield with hills behind it: a slap from the far side, then a dark tail */
export function impulse(seed: number): Buf {
  const r = rng(seed), s = 2.6, b = noise(s, r);
  shape(b, (t) => (t < 0.012 ? 0 : Math.exp(-t / 0.5) * 0.5) + (t > 0.17 && t < 0.2 ? 0.6 : 0) + (t > 0.31 && t < 0.35 ? 0.3 : 0));
  return finish(filt(filt(b, "lp", (t) => 5200 * Math.exp(-t / 0.7) + 500), "hp", 140), 0.5);
}
