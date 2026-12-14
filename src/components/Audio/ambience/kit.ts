/**
 * Building blocks for generated ambient soundscapes (Web Audio API).
 * A Scene owns an output gain, its continuous sources and a lookahead scheduler
 * for random one-shot events (birds, crackles, drips...). No audio files involved.
 */

export type NoiseColor = 'white' | 'pink' | 'brown';

export interface AmbienceHandle {
  stop(fadeSeconds: number): void;
  /** Continuous parameters, e.g. forest "dusk" 0..1 or pirate "underwater" 0..1. */
  set?(key: string, value: number): void;
  /** One-off events, e.g. "owl", "cannon", "bloom". */
  trigger?(event: string): void;
}

export type AmbienceFactory = (
  ctx: AudioContext,
  destination: AudioNode,
  params: ReadonlyMap<string, number>,
) => AmbienceHandle;

const SILENT = 0.0001;
/** Scenes are written at gentle internal levels; this brings them to a quiet-but-audible bed. */
const SCENE_GAIN = 3;
const LOOKAHEAD = 0.6;
const TICK_MS = 200;

const noiseCache = new Map<string, AudioBuffer>();

export function noiseBuffer(ctx: BaseAudioContext, color: NoiseColor): AudioBuffer {
  const key = `${color}-${ctx.sampleRate}`;
  const cached = noiseCache.get(key);
  if (cached) return cached;
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    if (color === 'white') {
      data[i] = white;
    } else if (color === 'pink') {
      // Paul Kellet's pink noise filter.
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    } else {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
  }
  noiseCache.set(key, buffer);
  return buffer;
}

export const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function pick<T>(items: readonly T[]): T {
  const item = items[Math.floor(Math.random() * items.length)];
  if (item === undefined) throw new Error('pick() needs a non-empty list');
  return item;
}

interface RecurringEvent {
  next: number;
  readonly min: number;
  readonly max: number;
  readonly fn: (time: number) => void;
}

export class Scene implements AmbienceHandle {
  readonly out: GainNode;
  /** Scenes assign these when they react to parameters or events. */
  set?: (key: string, value: number) => void;
  trigger?: (event: string) => void;
  private readonly sources: AudioScheduledSourceNode[] = [];
  private readonly events: RecurringEvent[] = [];
  private readonly tickers: ((from: number, to: number) => void)[] = [];
  private readonly timer: number;
  private scheduledUntil: number;
  private stopped = false;

  constructor(readonly ctx: AudioContext, destination: AudioNode, fadeIn = 2.5) {
    this.out = ctx.createGain();
    this.out.gain.setValueAtTime(SILENT, ctx.currentTime);
    this.out.gain.exponentialRampToValueAtTime(SCENE_GAIN, ctx.currentTime + fadeIn);
    this.out.connect(destination);
    this.scheduledUntil = ctx.currentTime;
    this.timer = window.setInterval(() => this.tick(), TICK_MS);
  }

  get now(): number {
    return this.ctx.currentTime;
  }

  track<T extends AudioScheduledSourceNode>(source: T): T {
    this.sources.push(source);
    return source;
  }

  /** Calls `fn(time)` at random intervals between min and max seconds. */
  every(min: number, max: number, fn: (time: number) => void, startDelay = rand(0, max)): void {
    this.events.push({ next: this.now + startDelay, min, max, fn });
  }

  /** Called for each scheduling window, for fine-grained modulation. */
  onWindow(fn: (from: number, to: number) => void): void {
    this.tickers.push(fn);
  }

  private tick(): void {
    if (this.stopped) return;
    const now = this.now;
    // While the context is suspended (hidden tab), push events forward instead of piling them up.
    if (this.ctx.state !== 'running') {
      this.events.forEach((event) => {
        if (event.next < now) event.next = now + rand(event.min, event.max);
      });
      this.scheduledUntil = now;
      return;
    }
    const from = Math.max(this.scheduledUntil, now);
    const to = now + LOOKAHEAD;
    this.tickers.forEach((fn) => fn(from, to));
    this.events.forEach((event) => {
      if (event.next < now) event.next = now;
      while (event.next < to) {
        try {
          event.fn(event.next);
        } catch {
          // One failed event must not silence the scene.
        }
        event.next += rand(event.min, event.max);
      }
    });
    this.scheduledUntil = to;
  }

  stop(fadeSeconds: number): void {
    if (this.stopped) return;
    this.stopped = true;
    window.clearInterval(this.timer);
    const now = this.now;
    this.out.gain.cancelScheduledValues(now);
    this.out.gain.setValueAtTime(Math.max(this.out.gain.value, SILENT), now);
    this.out.gain.exponentialRampToValueAtTime(SILENT, now + Math.max(fadeSeconds, 0.05));
    window.setTimeout(() => {
      this.sources.forEach((source) => {
        try {
          source.stop();
        } catch {
          // Already stopped.
        }
      });
      this.out.disconnect();
    }, fadeSeconds * 1000 + 150);
  }
}

/* ---------- Continuous layers ---------- */

export function gain(scene: Scene, value: number, destination: AudioNode = scene.out): GainNode {
  const node = scene.ctx.createGain();
  node.gain.value = value;
  node.connect(destination);
  return node;
}

export function filter(scene: Scene, type: BiquadFilterType, freq: number, q = 0.7, destination: AudioNode = scene.out): BiquadFilterNode {
  const node = scene.ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = freq;
  node.Q.value = q;
  node.connect(destination);
  return node;
}

/** Looping noise through an optional filter. Returns the level control. */
export function noiseLoop(
  scene: Scene,
  o: { color: NoiseColor; level: number; type?: BiquadFilterType; freq?: number; q?: number; destination?: AudioNode | undefined },
): { level: GainNode; filter: BiquadFilterNode | null } {
  const level = gain(scene, o.level, o.destination ?? scene.out);
  const shaped = o.type ? filter(scene, o.type, o.freq ?? 1000, o.q ?? 0.7, level) : null;
  const src = scene.track(scene.ctx.createBufferSource());
  src.buffer = noiseBuffer(scene.ctx, o.color);
  src.loop = true;
  src.connect(shaped ?? level);
  src.start(scene.now, rand(0, 3.5));
  return { level, filter: shaped };
}

/** Slow sine modulation of any AudioParam around its current value. */
export function lfo(scene: Scene, param: AudioParam, rate: number, depth: number): OscillatorNode {
  const osc = scene.track(scene.ctx.createOscillator());
  osc.frequency.value = rate;
  const amount = scene.ctx.createGain();
  amount.gain.value = depth;
  osc.connect(amount).connect(param);
  osc.start(scene.now + rand(0, 1));
  return osc;
}

export function drone(
  scene: Scene,
  o: { freq: number; type?: OscillatorType; level: number; detune?: number; destination?: AudioNode | undefined },
): OscillatorNode {
  const osc = scene.track(scene.ctx.createOscillator());
  osc.type = o.type ?? 'sine';
  osc.frequency.value = o.freq;
  osc.detune.value = o.detune ?? 0;
  osc.connect(gain(scene, o.level, o.destination ?? scene.out));
  osc.start(scene.now);
  return osc;
}

/** Feedback echo; returns the input node (dry signal passes straight through). */
export function echo(scene: Scene, o: { time: number; feedback: number; wet: number; tone?: number; destination?: AudioNode | undefined }): GainNode {
  const ctx = scene.ctx;
  const destination = o.destination ?? scene.out;
  const input = ctx.createGain();
  input.connect(destination);
  const delay = ctx.createDelay(2);
  delay.delayTime.value = o.time;
  const fb = ctx.createGain();
  fb.gain.value = o.feedback;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = o.tone ?? 2500;
  const wet = ctx.createGain();
  wet.gain.value = o.wet;
  input.connect(delay);
  delay.connect(tone).connect(fb).connect(delay);
  tone.connect(wet).connect(destination);
  return input;
}

/* ---------- One-shot events ---------- */

interface ToneShot {
  freq: number;
  freqEnd?: number;
  type?: OscillatorType;
  dur: number;
  level: number;
  attack?: number;
  destination?: AudioNode | undefined;
}

export function toneShot(scene: Scene, t: number, o: ToneShot): void {
  const ctx = scene.ctx;
  const osc = ctx.createOscillator();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(o.freq, t);
  if (o.freqEnd) osc.frequency.exponentialRampToValueAtTime(o.freqEnd, t + o.dur);
  const env = ctx.createGain();
  env.gain.setValueAtTime(SILENT, t);
  env.gain.exponentialRampToValueAtTime(o.level, t + (o.attack ?? 0.005));
  env.gain.exponentialRampToValueAtTime(SILENT, t + o.dur);
  osc.connect(env).connect(o.destination ?? scene.out);
  osc.start(t);
  osc.stop(t + o.dur + 0.05);
}

interface NoiseShot {
  color?: NoiseColor;
  type: BiquadFilterType;
  freq: number;
  freqEnd?: number;
  q?: number;
  dur: number;
  level: number;
  attack?: number;
  destination?: AudioNode | undefined;
}

export function noiseShot(scene: Scene, t: number, o: NoiseShot): void {
  const ctx = scene.ctx;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx, o.color ?? 'white');
  const shape = ctx.createBiquadFilter();
  shape.type = o.type;
  shape.Q.value = o.q ?? 1;
  shape.frequency.setValueAtTime(o.freq, t);
  if (o.freqEnd) shape.frequency.exponentialRampToValueAtTime(o.freqEnd, t + o.dur);
  const env = ctx.createGain();
  env.gain.setValueAtTime(SILENT, t);
  env.gain.exponentialRampToValueAtTime(o.level, t + (o.attack ?? 0.004));
  env.gain.exponentialRampToValueAtTime(SILENT, t + o.dur);
  src.connect(shape).connect(env).connect(o.destination ?? scene.out);
  src.start(t, rand(0, 3));
  src.stop(t + o.dur + 0.05);
}

/** A small bell / music-box tone with inharmonic partials. */
export function bell(scene: Scene, t: number, freq: number, level: number, destination?: AudioNode): void {
  const d = destination ?? scene.out;
  toneShot(scene, t, { freq, dur: 2.2, level, destination: d });
  toneShot(scene, t, { freq: freq * 2.76, dur: 1.1, level: level * 0.3, destination: d });
  toneShot(scene, t, { freq: freq * 5.4, dur: 0.5, level: level * 0.1, destination: d });
}

/** Soft piano-like note: sine body, a touch of triangle brightness, long decay. */
export function pianoNote(scene: Scene, t: number, freq: number, level: number, destination?: AudioNode): void {
  const d = destination ?? scene.out;
  toneShot(scene, t, { freq, dur: 3.2, level, attack: 0.01, destination: d });
  toneShot(scene, t, { freq: freq * 2, type: 'triangle', dur: 1.4, level: level * 0.25, attack: 0.008, destination: d });
  toneShot(scene, t, { freq: freq * 3.01, dur: 0.6, level: level * 0.08, destination: d });
}

/** A songbird phrase: a few fast pitch-swept notes. */
export function birdPhrase(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const style = pick(['trill', 'whistle', 'warble'] as const);
  const base = rand(2300, 4200);
  const notes = style === 'trill' ? Math.round(rand(5, 9)) : Math.round(rand(2, 5));
  let time = t;
  for (let i = 0; i < notes; i += 1) {
    const dur = style === 'trill' ? rand(0.035, 0.05) : rand(0.08, 0.16);
    const start = style === 'whistle' ? base * (i % 2 ? 1.25 : 1) : base * rand(0.85, 1.2);
    const end = style === 'warble' ? start * rand(0.7, 1.4) : start * (style === 'trill' ? 0.8 : 1.08);
    toneShot(scene, time, { freq: start, freqEnd: end, dur, level: level * rand(0.6, 1), attack: 0.01, destination });
    time += dur + (style === 'trill' ? 0.015 : rand(0.04, 0.12));
  }
}

/** One cricket chirp: a 4.5 kHz tone pulsed three or four times. */
export function cricketChirp(scene: Scene, t: number, pitch: number, level: number, destination?: AudioNode): void {
  const pulses = Math.random() > 0.5 ? 3 : 4;
  for (let i = 0; i < pulses; i += 1) {
    toneShot(scene, t + i * 0.034, { freq: pitch, dur: 0.022, level, attack: 0.003, destination });
  }
}

export function crackle(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const pops = Math.random() > 0.7 ? 3 : 1;
  for (let i = 0; i < pops; i += 1) {
    noiseShot(scene, t + i * rand(0.01, 0.04), { type: 'highpass', freq: rand(1200, 3500), dur: rand(0.006, 0.02), level: level * rand(0.4, 1), destination });
  }
}

export function bubble(scene: Scene, t: number, low: number, high: number, level: number, destination?: AudioNode): void {
  const f = rand(low, high);
  toneShot(scene, t, { freq: f, freqEnd: f * rand(1.6, 2.4), dur: rand(0.04, 0.08), level, attack: 0.004, destination });
}

export function drip(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const f = rand(900, 1700);
  toneShot(scene, t, { freq: f, freqEnd: f * 2.2, dur: 0.05, level, attack: 0.002, destination });
}

export function creak(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const grains = Math.round(rand(6, 12));
  const freq = rand(380, 700);
  for (let i = 0; i < grains; i += 1) {
    noiseShot(scene, t + i * 0.03, { type: 'bandpass', freq: freq * rand(0.95, 1.05), q: 16, dur: 0.04, level: level * rand(0.4, 1), destination });
  }
}

export function gull(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const calls = Math.round(rand(2, 4));
  for (let i = 0; i < calls; i += 1) {
    const start = t + i * rand(0.32, 0.45);
    const f = rand(1100, 1500);
    toneShot(scene, start, { freq: f, freqEnd: f * 0.62, type: 'triangle', dur: 0.28, level, attack: 0.03, destination });
    toneShot(scene, start, { freq: f * 2.02, freqEnd: f * 1.2, dur: 0.22, level: level * 0.25, attack: 0.03, destination });
  }
}

export function owlHoot(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  [0, 0.55, 0.85].forEach((offset, i) => {
    toneShot(scene, t + offset, { freq: i === 0 ? 390 : 360, freqEnd: i === 0 ? 350 : 330, dur: i === 0 ? 0.45 : 0.28, level, attack: 0.06, destination });
  });
}

export function thunder(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  noiseShot(scene, t, { color: 'brown', type: 'lowpass', freq: 180, freqEnd: 90, dur: rand(2.5, 4), level, attack: rand(0.2, 0.5), destination });
  noiseShot(scene, t + 0.05, { color: 'pink', type: 'bandpass', freq: 400, q: 0.6, dur: 1.2, level: level * 0.35, attack: 0.1, destination });
}

/** A bee buzzing past, panning across the stereo field. */
export function beePass(scene: Scene, t: number, level: number, destination?: AudioNode): void {
  const ctx = scene.ctx;
  const dur = rand(2.5, 4.5);
  const body = ctx.createOscillator();
  body.type = 'sawtooth';
  body.frequency.value = rand(200, 250);
  const wobble = ctx.createOscillator();
  wobble.frequency.value = rand(5, 9);
  const wobbleDepth = ctx.createGain();
  wobbleDepth.gain.value = 6;
  wobble.connect(wobbleDepth).connect(body.frequency);
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 900;
  const env = ctx.createGain();
  env.gain.setValueAtTime(SILENT, t);
  env.gain.exponentialRampToValueAtTime(level, t + dur * 0.4);
  env.gain.exponentialRampToValueAtTime(SILENT, t + dur);
  const pan = ctx.createStereoPanner();
  const dir = Math.random() > 0.5 ? 1 : -1;
  pan.pan.setValueAtTime(-0.8 * dir, t);
  pan.pan.linearRampToValueAtTime(0.8 * dir, t + dur);
  body.connect(tone).connect(env).connect(pan).connect(destination ?? scene.out);
  body.start(t);
  wobble.start(t);
  body.stop(t + dur + 0.05);
  wobble.stop(t + dur + 0.05);
}

/** Ramp an AudioParam smoothly from now. */
export function glide(scene: Scene, param: AudioParam, value: number, seconds = 1.2): void {
  param.cancelScheduledValues(scene.now);
  param.setTargetAtTime(value, scene.now, seconds / 3);
}
