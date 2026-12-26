// Procedural sound effects (Web Audio, no sample files): short one-shots only,
// no ambient bed. Each sound is panned and attenuated by its distance from the
// camera centre, and a compressor on the master bus keeps stacked explosions
// from clipping.
export type Sfx = "cannon" | "twin" | "missile" | "boom" | "bigboom" | "clank" | "collapse" | "ack" | "attack" | "ready" | "select"
  | "lift" | "flyby" | "bank" | "hover" | "splash"
  | "whistle" | "servo" | "charge" | "zap" | "slam" | "drone"
  | "rise" | "online" | "alarm" | "burst" | "engine" | "vent" | "lock";

export class Audio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  muted = false;
  listener = { x: 0, z: 0 };
  private recent = new Map<Sfx, number[]>();
  /** capture mode: sounds are logged (time, kind, position, listener) instead of played */
  log: { t: number; kind: Sfx; x?: number; z?: number; size: number; lx: number; lz: number }[] | null = null;
  logClock = () => 0;
  /** offline render: overrides ctx.currentTime with the logged event time */
  private at: number | null = null;

  constructor() {
    const start = () => this.init();
    addEventListener("pointerdown", start, { once: true });
    addEventListener("keydown", start, { once: true });
  }

  private init(offline?: BaseAudioContext) {
    if (this.ctx && !offline) return;
    const ctx = (offline ?? new AudioContext()) as AudioContext;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 8;
    comp.ratio.value = 6;
    comp.attack.value = 0.004;
    comp.release.value = 0.2;
    const master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(comp).connect(ctx.destination);
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.ctx = ctx;
    this.master = master;
    this.noise = buf;
  }

  toggle() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.55;
    return this.muted;
  }

  /** world position (or null for UI sounds); size scales explosions */
  play(kind: Sfx, x?: number, z?: number, size = 1) {
    if (this.log) {
      this.log.push({ t: this.logClock(), kind, x, z, size, lx: this.listener.x, lz: this.listener.z });
      return;
    }
    const ctx = this.ctx, out = this.master;
    if (!ctx || !out || this.muted) return;
    // limit voices per kind (a volley of shots shouldn't stack 20 deep)
    const now = this.at ?? ctx.currentTime;
    const list = (this.recent.get(kind) ?? []).filter((t) => now - t < 0.12);
    if (list.length >= (kind === "boom" ? 3 : 2)) return;
    list.push(now);
    this.recent.set(kind, list);

    let gain = 1, pan = 0;
    if (x !== undefined && z !== undefined) {
      const dx = x - this.listener.x, dz = z - this.listener.z, d = Math.hypot(dx, dz);
      gain = Math.max(0, 1 - d / 900) ** 1.6;
      if (gain < 0.02) return;
      pan = Math.max(-0.9, Math.min(0.9, dx / 450));
    }
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    const g = ctx.createGain();
    g.gain.value = gain;
    g.connect(p).connect(out);
    const t = now + 0.005;

    const noise = (dur: number, type: BiquadFilterType, f0: number, f1: number, q: number, vol: number, at = t) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.playbackRate.value = 0.7 + Math.random() * 0.6;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.Q.value = q;
      f.frequency.setValueAtTime(f0, at);
      f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur);
      const e = ctx.createGain();
      e.gain.setValueAtTime(0, at);
      e.gain.linearRampToValueAtTime(vol, at + 0.004);
      e.gain.exponentialRampToValueAtTime(0.0008, at + dur);
      src.connect(f).connect(e).connect(g);
      src.start(at, Math.random());
      src.stop(at + dur + 0.05);
    };
    const tone = (dur: number, type: OscillatorType, f0: number, f1: number, vol: number, at = t) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, at);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur);
      const e = ctx.createGain();
      e.gain.setValueAtTime(0, at);
      e.gain.linearRampToValueAtTime(vol, at + 0.006);
      e.gain.exponentialRampToValueAtTime(0.0008, at + dur);
      o.connect(e).connect(g);
      o.start(at);
      o.stop(at + dur + 0.05);
    };

    // air that swells and fades (engines): attack in seconds, then an even decay to silence
    const air = (dur: number, attack: number, f0: number, f1: number, q: number, vol: number, at = t) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = q;
      f.frequency.setValueAtTime(f0, at);
      f.frequency.exponentialRampToValueAtTime(f1, at + dur);
      const e = ctx.createGain();
      e.gain.setValueAtTime(0, at);
      e.gain.linearRampToValueAtTime(vol, at + attack);
      e.gain.linearRampToValueAtTime(vol * 0.45, at + attack + (dur - attack) * 0.5);
      e.gain.linearRampToValueAtTime(0, at + dur);
      src.connect(f).connect(e).connect(g);
      src.start(at, Math.random() * 0.4);
      src.stop(at + dur + 0.05);
    };

    switch (kind) {
      case "lift": // engines spool up and push off: a growing roar with a hiss of blown snow
        air(1.35, 0.3, 160, 620, 0.7, 1.1);
        air(0.9, 0.1, 3200, 1500, 0.8, 0.22);
        tone(1.1, "triangle", 62, 128, 0.3);
        break;
      case "flyby": // rises towards the camera, drops in pitch as it passes
        air(1.15, 0.5, 820, 300, 0.9, 1.0);
        air(0.9, 0.45, 2600, 1100, 1.1, 0.2);
        tone(1.0, "triangle", 150, 84, 0.2);
        break;
      case "bank":
        air(1.0, 0.35, 320, 760, 1.0, 0.85);
        air(0.7, 0.3, 1800, 2600, 1.2, 0.14);
        break;
      case "hover": // settling: the roar opens up low and dies away
        air(1.25, 0.4, 560, 180, 0.8, 0.85);
        air(0.9, 0.3, 2400, 1300, 0.8, 0.16);
        break;
      case "whistle": // falling bomb
        tone(0.85, "sine", 1500, 420, 0.16);
        air(0.8, 0.4, 2600, 900, 2, 0.1);
        break;
      case "servo": // hydraulic arm: a short rising whine and a hiss of air
        tone(0.42, "triangle", 170, 330, 0.13);
        air(0.4, 0.05, 2600, 1500, 1, 0.14);
        break;
      case "charge": // capacitor filling up, with crackle
        tone(1.15, "sawtooth", 90, 760, 0.07);
        tone(1.15, "sine", 180, 1520, 0.1);
        for (let i = 0; i < 9; i++) noise(0.03, "highpass", 4200, 2800, 1, 0.16, t + 0.2 + i * 0.1 + Math.random() * 0.05);
        break;
      case "zap": // lightning: a hard crack, a torn buzz, a low thump
        noise(0.05, "highpass", 5200, 2400, 0.6, 0.8);
        noise(0.4, "bandpass", 3200, 500, 1.4, 0.7);
        for (let i = 0; i < 6; i++) noise(0.025, "bandpass", 2400 + Math.random() * 2600, 1800, 3, 0.4, t + 0.04 + i * 0.045);
        tone(0.3, "sawtooth", 130, 46, 0.3);
        break;
      case "slam": // heavy plates locking together
        noise(0.06, "bandpass", 1900, 1100, 1.5, 0.5);
        noise(0.5, "lowpass", 700, 70, 0.8, 0.9);
        tone(0.35, "sine", 96, 38, 0.8);
        break;
      case "drone": // the airship's fans passing: swells and dies away
        air(4.6, 1.8, 130, 90, 1.2, 0.9);
        tone(4.2, "triangle", 58, 48, 0.1);
        break;
      case "splash": // spray whipped off the water
        air(0.7, 0.12, 2600, 1300, 0.9, 0.4);
        for (let i = 0; i < 7; i++) noise(0.05, "bandpass", 1500 + Math.random() * 1600, 900, 5, 0.16, t + 0.08 + Math.random() * 0.5);
        break;
      case "cannon": // sharp crack + low thump
        noise(0.09, "highpass", 2400, 900, 0.7, 0.55);
        noise(0.35, "lowpass", 900, 120, 0.8, 0.8);
        tone(0.22, "sine", 140, 48, 0.7);
        break;
      case "twin":
        noise(0.06, "highpass", 3000, 1200, 0.7, 0.4);
        noise(0.2, "lowpass", 1400, 200, 0.8, 0.5);
        tone(0.14, "triangle", 220, 90, 0.35);
        break;
      case "missile": // ignition pop + rising whoosh
        noise(0.05, "bandpass", 1800, 1800, 1.2, 0.4);
        noise(0.6, "bandpass", 500, 2600, 2.5, 0.45, t + 0.02);
        break;
      case "boom":
      case "bigboom": {
        const s = kind === "bigboom" ? 1.4 : Math.min(1.2, 0.55 + size * 0.3);
        noise(0.05, "highpass", 3000, 1500, 0.6, 0.5 * s);
        noise(0.9 * s, "lowpass", 1600, 90, 0.9, 1.0 * s);
        tone(0.6 * s, "sine", 90, 32, 0.9 * s);
        if (kind === "bigboom") noise(1.6, "lowpass", 400, 60, 0.7, 0.6, t + 0.12);
        // falling debris crackle
        for (let i = 0; i < 4 * s; i++) noise(0.05, "bandpass", 2600 + Math.random() * 1500, 2000, 4, 0.12, t + 0.25 + Math.random() * 0.5);
        break;
      }
      case "clank": // shell striking armour
        tone(0.12, "square", 1300 + Math.random() * 300, 900, 0.1);
        noise(0.08, "bandpass", 3400, 2400, 3, 0.35);
        break;
      case "collapse":
        noise(2.2, "lowpass", 600, 50, 0.7, 0.9);
        for (let i = 0; i < 10; i++) noise(0.12, "bandpass", 300 + Math.random() * 900, 200, 2, 0.35, t + Math.random() * 1.6);
        break;
      case "ack": // order confirmed: two short blips
        tone(0.06, "square", 880, 880, 0.08);
        tone(0.06, "square", 1320, 1320, 0.08, t + 0.07);
        break;
      case "attack":
        tone(0.07, "square", 660, 660, 0.09);
        tone(0.09, "square", 440, 440, 0.09, t + 0.08);
        break;
      case "select":
        tone(0.04, "square", 1100, 1100, 0.05);
        break;
      case "ready": // unit built: rising three-note chime
        [660, 880, 1320].forEach((f, i) => tone(0.16, "triangle", f, f, 0.12, t + i * 0.09));
        break;
    }
  }

  /** capture mode: render logged events with the same synth into a stereo buffer */
  async renderOffline(events: NonNullable<Audio["log"]>, seconds: number, rate = 48000): Promise<AudioBuffer> {
    const off = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
    const saved = this.log;
    this.log = null;
    this.ctx = null;
    this.init(off);
    this.recent.clear();
    for (const e of [...events].sort((a, b) => a.t - b.t)) {
      if (e.t < 0 || e.t > seconds) continue;
      this.at = e.t;
      this.listener = { x: e.lx, z: e.lz };
      this.play(e.kind, e.x, e.z, e.size);
    }
    this.at = null;
    this.log = saved;
    return off.startRendering();
  }
}
