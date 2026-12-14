/**
 * Procedurally generated sound effects (Web Audio API).
 * Nothing is downloaded and there is no third-party audio to license:
 * every sound is built from oscillators and filtered noise at play time.
 */

export type SfxName =
  | 'sealCrack'
  | 'cordRelease'
  | 'bookOpen'
  | 'pageTurn'
  | 'chime'
  | 'sparkle'
  | 'whoosh'
  | 'arrive'
  | 'collect'
  | 'burst'
  | 'parchment';

let noiseBuffer: AudioBuffer | null = null;

function getNoise(ctx: BaseAudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  noiseBuffer = buffer;
  return buffer;
}

const SILENT = 0.0001;

interface NoiseOptions {
  readonly start: number;
  readonly duration: number;
  readonly filter: BiquadFilterType;
  readonly freq: number;
  readonly freqEnd?: number;
  readonly q?: number;
  readonly gain: number;
  readonly attack?: number;
}

function noise(ctx: BaseAudioContext, out: AudioNode, o: NoiseOptions): void {
  const src = ctx.createBufferSource();
  src.buffer = getNoise(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = o.filter;
  filter.Q.value = o.q ?? 1;
  filter.frequency.setValueAtTime(o.freq, o.start);
  if (o.freqEnd) filter.frequency.exponentialRampToValueAtTime(o.freqEnd, o.start + o.duration);
  const env = ctx.createGain();
  const attack = o.attack ?? 0.005;
  env.gain.setValueAtTime(SILENT, o.start);
  env.gain.exponentialRampToValueAtTime(o.gain, o.start + attack);
  env.gain.exponentialRampToValueAtTime(SILENT, o.start + o.duration);
  src.connect(filter).connect(env).connect(out);
  src.start(o.start, Math.random() * 1.5);
  src.stop(o.start + o.duration + 0.05);
}

interface ToneOptions {
  readonly start: number;
  readonly duration: number;
  readonly freq: number;
  readonly freqEnd?: number;
  readonly type?: OscillatorType;
  readonly gain: number;
  readonly attack?: number;
}

function tone(ctx: BaseAudioContext, out: AudioNode, o: ToneOptions): void {
  const osc = ctx.createOscillator();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(o.freq, o.start);
  if (o.freqEnd) osc.frequency.exponentialRampToValueAtTime(o.freqEnd, o.start + o.duration);
  const env = ctx.createGain();
  const attack = o.attack ?? 0.004;
  env.gain.setValueAtTime(SILENT, o.start);
  env.gain.exponentialRampToValueAtTime(o.gain, o.start + attack);
  env.gain.exponentialRampToValueAtTime(SILENT, o.start + o.duration);
  osc.connect(env).connect(out);
  osc.start(o.start);
  osc.stop(o.start + o.duration + 0.05);
}

/** A small bell: inharmonic partials give it a glassy, magical ring. */
function bell(ctx: BaseAudioContext, out: AudioNode, start: number, freq: number, gain: number): void {
  tone(ctx, out, { start, duration: 1.6, freq, gain });
  tone(ctx, out, { start, duration: 0.9, freq: freq * 2.76, gain: gain * 0.35 });
  tone(ctx, out, { start, duration: 0.5, freq: freq * 5.4, gain: gain * 0.12 });
}

const PENTATONIC = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3, 2637];

function pick<T>(items: readonly T[]): T {
  const item = items[Math.floor(Math.random() * items.length)];
  if (item === undefined) throw new Error('pick() needs a non-empty list');
  return item;
}

const sounds: Record<SfxName, (ctx: BaseAudioContext, out: AudioNode, t: number) => void> = {
  chime(ctx, out, t) {
    bell(ctx, out, t, pick(PENTATONIC.slice(0, 5)), 0.16);
  },

  sparkle(ctx, out, t) {
    for (let i = 0; i < 5; i += 1) bell(ctx, out, t + i * (0.05 + Math.random() * 0.04), pick(PENTATONIC.slice(3)), 0.06);
  },

  // Brittle wax snapping: a dull thump, a sharp crack and a few crumbs.
  sealCrack(ctx, out, t) {
    tone(ctx, out, { start: t, duration: 0.14, freq: 150, freqEnd: 55, gain: 0.45 });
    noise(ctx, out, { start: t, duration: 0.07, filter: 'highpass', freq: 1800, gain: 0.45 });
    for (let i = 0; i < 4; i += 1) {
      noise(ctx, out, { start: t + 0.02 + Math.random() * 0.12, duration: 0.025, filter: 'bandpass', freq: 2500 + Math.random() * 2000, q: 3, gain: 0.25 });
    }
    sounds.sparkle(ctx, out, t + 0.12);
  },

  // A cord sliding off a stud, plus two little bead clicks.
  cordRelease(ctx, out, t) {
    noise(ctx, out, { start: t, duration: 0.45, filter: 'bandpass', freq: 700, freqEnd: 260, q: 1.4, gain: 0.14, attack: 0.08 });
    tone(ctx, out, { start: t + 0.28, duration: 0.03, freq: 2300, gain: 0.08 });
    tone(ctx, out, { start: t + 0.36, duration: 0.03, freq: 1900, gain: 0.06 });
  },

  // Leather hinge creak, the air of a heavy cover swinging, and a soft landing.
  bookOpen(ctx, out, t) {
    for (let i = 0; i < 16; i += 1) {
      noise(ctx, out, { start: t + i * 0.034 + Math.random() * 0.01, duration: 0.045, filter: 'bandpass', freq: 520 + Math.random() * 260, q: 14, gain: 0.08 + Math.random() * 0.12 });
    }
    noise(ctx, out, { start: t + 0.15, duration: 1.1, filter: 'bandpass', freq: 260, freqEnd: 1300, q: 0.8, gain: 0.18, attack: 0.45 });
    for (let i = 0; i < 3; i += 1) {
      noise(ctx, out, { start: t + 0.55 + i * 0.09, duration: 0.16, filter: 'bandpass', freq: 2400, freqEnd: 3800, q: 1.2, gain: 0.05, attack: 0.03 });
    }
    tone(ctx, out, { start: t + 1.5, duration: 0.3, freq: 95, freqEnd: 48, gain: 0.3 });
    noise(ctx, out, { start: t + 1.5, duration: 0.22, filter: 'lowpass', freq: 500, gain: 0.16 });
  },

  // Fairy in flight: a soft airy swish that rises and falls, with a faint glitter on top.
  whoosh(ctx, out, t) {
    noise(ctx, out, { start: t, duration: 0.55, filter: 'bandpass', freq: 500, freqEnd: 2200, q: 1.6, gain: 0.12, attack: 0.22 });
    noise(ctx, out, { start: t + 0.25, duration: 0.45, filter: 'bandpass', freq: 2000, freqEnd: 700, q: 1.6, gain: 0.07, attack: 0.05 });
    for (let i = 0; i < 3; i += 1) bell(ctx, out, t + 0.1 + i * 0.09, pick(PENTATONIC.slice(4)), 0.025);
  },

  // Fairy lands: two rising bell notes.
  arrive(ctx, out, t) {
    const i = Math.floor(Math.random() * 3);
    bell(ctx, out, t, PENTATONIC[i] ?? 1046.5, 0.12);
    bell(ctx, out, t + 0.11, PENTATONIC[i + 2] ?? 1318.5, 0.1);
  },

  // Collectible found: a bright rising arpeggio and a shimmer.
  collect(ctx, out, t) {
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(ctx, out, t + i * 0.085, f, 0.13));
    tone(ctx, out, { start: t + 0.34, duration: 1.4, freq: 2093, gain: 0.05, attack: 0.05 });
    tone(ctx, out, { start: t + 0.34, duration: 1.4, freq: 2637, gain: 0.035, attack: 0.05 });
    for (let i = 0; i < 6; i += 1) bell(ctx, out, t + 0.4 + i * 0.07, pick(PENTATONIC.slice(4)), 0.03);
  },

  // Easter egg: a cascade of glitter.
  burst(ctx, out, t) {
    for (let i = 0; i < 14; i += 1) bell(ctx, out, t + i * 0.045 + Math.random() * 0.02, pick(PENTATONIC), 0.05);
  },

  // Parchment unrolling: a few dry crinkles.
  parchment(ctx, out, t) {
    for (let i = 0; i < 7; i += 1) {
      noise(ctx, out, { start: t + i * 0.07 + Math.random() * 0.04, duration: 0.09, filter: 'bandpass', freq: 1800 + Math.random() * 2200, q: 1.5, gain: 0.08 + Math.random() * 0.06, attack: 0.01 });
    }
    noise(ctx, out, { start: t, duration: 0.7, filter: 'bandpass', freq: 900, freqEnd: 2400, q: 0.7, gain: 0.07, attack: 0.2 });
  },

  pageTurn(ctx, out, t) {
    noise(ctx, out, { start: t, duration: 0.38, filter: 'bandpass', freq: 1100, freqEnd: 3600, q: 0.9, gain: 0.22, attack: 0.09 });
    noise(ctx, out, { start: t + 0.22, duration: 0.18, filter: 'highpass', freq: 2600, gain: 0.08, attack: 0.02 });
  },
};

export function playSynth(ctx: BaseAudioContext, out: AudioNode, name: SfxName): void {
  sounds[name](ctx, out, ctx.currentTime + 0.01);
}
