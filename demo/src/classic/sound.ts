// Plays the synthesised sounds: position, distance, battlefield reverb, ducking under the big hits, limiter.
import type { SoundOut } from "../fx";
import type { Sfx } from "../audio";
import { impulse, RECIPES, render, SR } from "./synth";

interface Hit { t: number; kind: string; x?: number; z?: number; lx: number; lz: number }
interface Rig { ctx: BaseAudioContext; dry: GainNode; bed: GainNode; wet: GainNode; out: GainNode }

export class ShowSound implements SoundOut {
  listener = { x: 0, z: 0 };
  private bank = new Map<string, AudioBuffer[]>();
  private ir: AudioBuffer | null = null;
  private rig: Rig | null = null;
  private live: AudioContext | null = null;
  private muted = false;
  private turn = new Map<string, number>();
  private recent = new Map<string, number>();
  private playing = new Set<AudioBufferSourceNode>();
  /** where a sound seems to come from (the grid keeps its units far apart) */
  map: ((x: number, z: number) => [number, number]) | null = null;
  log: Hit[] | null = null;
  logClock = () => 0;

  constructor() {
    const start = () => {
      if (this.live) return;
      this.live = new AudioContext({ sampleRate: SR });
      this.rig = this.wire(this.live);
    };
    addEventListener("pointerdown", start, { once: true });
    addEventListener("keydown", start, { once: true });
  }

  /** synthesise everything up front, a few sounds at a time so the page stays responsive */
  async load() {
    const buf = (d: Float32Array[]) => {
      const b = new AudioBuffer({ length: d[0].length, numberOfChannels: d.length, sampleRate: SR });
      d.forEach((c, i) => b.copyToChannel(c as Float32Array<ArrayBuffer>, i));
      return b;
    };
    for (const [k, r] of Object.entries(RECIPES)) {
      this.bank.set(k, Array.from({ length: r.takes }, (_, i) => buf([render(k, i)])));
      await new Promise((f) => setTimeout(f, 0));
    }
    this.ir = buf([impulse(1), impulse(2)]);
    if (this.live) this.rig = this.wire(this.live); // woken before the reverb was ready
  }

  private wire(ctx: BaseAudioContext): Rig {
    const gain = (v: number) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const dry = gain(1), bed = gain(1), wet = gain(1), out = gain(this.muted ? 0 : 1);
    // small speakers carry no deep bass: trim it before the compressor and lift bite and air
    const tone = (type: BiquadFilterType, f: number, db: number) => {
      const n = ctx.createBiquadFilter();
      n.type = type; n.frequency.value = f; n.gain.value = db; n.Q.value = 0.7;
      return n;
    };
    const sum = tone("lowshelf", 150, -5), air = tone("highshelf", 5500, 3);
    const glue = ctx.createDynamicsCompressor();
    sum.connect(tone("peaking", 2400, 4.5)).connect(air).connect(glue);
    Object.entries({ threshold: -16, knee: 6, ratio: 3.5, attack: 0.012, release: 0.16 }).forEach(([k, v]) => ((glue as unknown as Record<string, AudioParam>)[k].value = v));
    const wall = ctx.createDynamicsCompressor();
    Object.entries({ threshold: -4, knee: 0, ratio: 20, attack: 0.001, release: 0.08 }).forEach(([k, v]) => ((wall as unknown as Record<string, AudioParam>)[k].value = v));
    bed.connect(sum);
    dry.connect(sum);
    if (this.ir) {
      const c = ctx.createConvolver();
      c.buffer = this.ir;
      wet.connect(c).connect(sum);
    }
    glue.connect(wall).connect(gain(0.82)).connect(out).connect(ctx.destination);
    // the last gain node sits between limiter and output
    return { ctx, dry, bed, wet, out };
  }

  toggle() {
    this.muted = !this.muted;
    if (this.rig) this.rig.out.gain.value = this.muted ? 0 : 1;
    return this.muted;
  }
  /** a new action starts: cut what still rings */
  stop() {
    for (const s of this.playing) s.stop();
    this.playing.clear();
    this.recent.clear();
  }

  play(kind: Sfx, x?: number, z?: number) {
    if (this.map && x !== undefined && z !== undefined) [x, z] = this.map(x, z);
    const h: Hit = { t: this.logClock(), kind, x, z, lx: this.listener.x, lz: this.listener.z };
    if (this.log) return void this.log.push(h);
    if (!this.rig || !this.live || !this.bank.size || !this.ir) return;
    this.fire(this.rig, h, this.live.currentTime + 0.005);
  }

  private fire(rig: Rig, h: Hit, t: number) {
    const takes = this.bank.get(h.kind), rec = RECIPES[h.kind];
    if (!takes) return;
    if (t - (this.recent.get(h.kind) ?? -9) < 0.05) return; // the same sound twice at once only gets louder, not bigger
    this.recent.set(h.kind, t);
    const n = this.turn.get(h.kind) ?? 0;
    this.turn.set(h.kind, n + 1);
    const { ctx } = rig;
    let vol = 1, pan = 0, far = 0;
    if (h.x !== undefined && h.z !== undefined) {
      const dx = h.x - h.lx, d = Math.hypot(dx, h.z - h.lz);
      far = Math.min(1, d / 900);
      vol = (1 - far) ** 1.1;
      pan = Math.max(-0.75, Math.min(0.75, dx / 480));
    }
    if (vol < 0.02) return;
    const s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner(), w = ctx.createGain();
    s.buffer = takes[n % takes.length];
    s.playbackRate.value = rec.takes > 1 ? 0.95 + ((n * 37) % 11) / 100 : 1;
    lp.type = "lowpass";
    lp.frequency.value = 18000 * (1 - far) ** 1.5 + 700; // distance dulls
    g.gain.value = vol;
    p.pan.value = pan;
    w.gain.value = rec.wet * (0.7 + far);
    s.connect(lp).connect(g).connect(p).connect(rec.bed ? rig.bed : rig.dry);
    p.connect(w).connect(rig.wet);
    s.start(t);
    this.playing.add(s);
    s.onended = () => this.playing.delete(s);
    if (rec.duck) { // engines make room for the hit
      const b = rig.bed.gain;
      b.cancelScheduledValues(t);
      b.setTargetAtTime(0.25, t, 0.01);
      b.setTargetAtTime(1, t + 0.35, 0.3);
    }
  }

  /** capture: the logged sounds of a shot through the same chain */
  async renderOffline(events: Hit[], seconds: number, rate = SR): Promise<AudioBuffer> {
    const off = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate), rig = this.wire(off);
    this.recent.clear();
    this.turn.clear();
    for (const e of [...events].sort((a, b) => a.t - b.t)) this.fire(rig, e, e.t + 0.005);
    const b = await off.startRendering();
    this.playing.clear();
    return b;
  }
}
