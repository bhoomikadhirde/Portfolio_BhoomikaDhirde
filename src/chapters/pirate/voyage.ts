import type { ProjectId } from '../../data/types';

/**
 * The voyage is driven by one number: progress `p` (0 at the harbour, 1 in the treasure cave),
 * taken from how far the chapter has been scrolled. Everything on screen is a function of `p`.
 */

export type StopId = 'harbor' | ProjectId | 'cave';

export interface Stop {
  readonly id: StopId;
  /** Progress at which the ship is alongside this stop. */
  readonly at: number;
}

/** Eight project islands between Dawn Harbour and the Treasure Cave (with Sunken Ruin at the underwater dive). */
export const STOPS: readonly Stop[] = [
  { id: 'harbor', at: 0 },
  { id: 'heaven-fashion', at: 0.09 },
  { id: 'hospital-management', at: 0.19 },
  { id: 'rag-chatbot', at: 0.29 },
  { id: 'flappy-bird', at: 0.39 },
  { id: 'glaucoma-detection', at: 0.52 },
  { id: 'snake-game', at: 0.65 },
  { id: 'doc-saab', at: 0.77 },
  { id: 'bespoke-atelier', at: 0.87 },
  { id: 'cave', at: 1 },
];

export const ISLAND_STOPS = STOPS.filter((s): s is Stop & { id: ProjectId } => s.id !== 'harbor' && s.id !== 'cave');

/** World length in screen widths: the camera travels `p * WORLD_WIDTHS` widths. */
export const WORLD_WIDTHS = 10;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function smooth(a: number, b: number, x: number): number {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/* ---------- colours: keyframes along the voyage, blended in between ---------- */

type Rgb = readonly [number, number, number];

function hex(h: string): Rgb {
  const n = Number.parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

interface Palette {
  readonly skyTop: Rgb;
  readonly skyLow: Rgb;
  readonly seaTop: Rgb;
  readonly seaDeep: Rgb;
  readonly cloud: Rgb;
}

const key = (at: number, skyTop: string, skyLow: string, seaTop: string, seaDeep: string, cloud: string) =>
  ({ at, c: { skyTop: hex(skyTop), skyLow: hex(skyLow), seaTop: hex(seaTop), seaDeep: hex(seaDeep), cloud: hex(cloud) } }) as const;

/** Misty dawn -> bright morning -> golden sunset -> underwater -> moonlit night -> cave glow. */
const KEYS = [
  key(0, '#aebfcb', '#f2d6bd', '#7f9ea3', '#3f6470', '#eef0f0'),
  key(0.09, '#7fbfdc', '#e3f1ea', '#3fb4ac', '#0f6f7a', '#ffffff'),
  key(0.2, '#4ba6d8', '#cdeeee', '#2fb0aa', '#0c5f6e', '#ffffff'),
  key(0.29, '#7d6fa8', '#f7c07a', '#5aa3a0', '#155a68', '#fde3c8'),
  key(0.37, '#4f4587', '#f28c38', '#b9714e', '#1d4d5e', '#f7b48a'),
  key(0.45, '#2c3a6c', '#cf7a4b', '#3a6f80', '#123848', '#b88b8e'),
  key(0.53, '#22355f', '#56709a', '#1fa39a', '#08303f', '#8e98b0'),
  key(0.64, '#16264a', '#3c5584', '#1b4466', '#081a2e', '#5d6a86'),
  key(0.72, '#0b1b33', '#1d2f52', '#16304d', '#061222', '#3b4560'),
  key(0.82, '#0b1b33', '#28466f', '#1a3b5c', '#071629', '#4b5878'),
  key(0.91, '#2a1a0e', '#6b4420', '#2f3a33', '#0e1611', '#5a4330'),
  key(1, '#2a1a0e', '#7a4c22', '#34402f', '#0e1611', '#5a4330'),
];

function mix(a: Rgb, b: Rgb, t: number): string {
  return `rgb(${Math.round(lerp(a[0], b[0], t))} ${Math.round(lerp(a[1], b[1], t))} ${Math.round(lerp(a[2], b[2], t))})`;
}

export interface SceneColors {
  readonly skyTop: string;
  readonly skyLow: string;
  readonly seaTop: string;
  readonly seaDeep: string;
  readonly cloud: string;
}

export function colorsAt(p: number): SceneColors {
  let i = 0;
  while (i < KEYS.length - 2 && p > (KEYS[i + 1]?.at ?? 1)) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1] ?? a;
  if (!a || !b) throw new Error('voyage palette is empty');
  const t = b.at === a.at ? 0 : clamp((p - a.at) / (b.at - a.at));
  const pick = (k: keyof Palette) => mix(a.c[k], b.c[k], t);
  return { skyTop: pick('skyTop'), skyLow: pick('skyLow'), seaTop: pick('seaTop'), seaDeep: pick('seaDeep'), cloud: pick('cloud') };
}

/* ---------- moods (each 0..1) ---------- */

export interface Mood {
  readonly fog: number;
  readonly day: number;
  readonly under: number;
  readonly night: number;
  readonly storm: number;
  readonly cave: number;
  /** Sun position as fractions of the screen; `visible` 0..1. */
  readonly sun: { readonly x: number; readonly y: number; readonly visible: number };
}

export function moodAt(p: number): Mood {
  const under = smooth(0.45, 0.5, p) * (1 - smooth(0.59, 0.63, p));
  const cave = smooth(0.91, 0.96, p);
  const night = smooth(0.6, 0.68, p) * (1 - cave);
  const storm = smooth(0.67, 0.7, p) * (1 - smooth(0.73, 0.76, p));
  const fog = 1 - smooth(0.02, 0.08, p);
  // The sun climbs from the dawn horizon and sets in the west around Skywing Spire.
  const t = clamp(p / 0.46);
  const sun = {
    x: lerp(0.18, 0.84, t),
    y: 0.62 - Math.sin(Math.PI * t) * 0.5,
    visible: 1 - smooth(0.42, 0.47, p),
  };
  const day = clamp(1 - night - storm * 0.6 - cave) * (1 - under);
  return { fog, day, under, night, storm, cave, sun };
}

/** Height of the water's surface as a fraction of the screen: it rises out of view when we dive. */
export function waterlineAt(under: number, narrow: boolean): number {
  return lerp(narrow ? 0.6 : 0.63, narrow ? 0.3 : 0.27, under);
}

/** The stop nearest to `p`, and how close it is (0 = alongside). */
export function nearestStop(p: number): { readonly index: number; readonly distance: number } {
  let index = 0;
  let distance = Number.POSITIVE_INFINITY;
  STOPS.forEach((s, i) => {
    const d = Math.abs(s.at - p);
    if (d < distance) {
      distance = d;
      index = i;
    }
  });
  return { index, distance };
}

/** Reduced motion: no continuous pan, the scene simply settles on the nearest stop. */
export function calmProgress(p: number): number {
  return STOPS[nearestStop(p).index]?.at ?? p;
}

/* ---------- the route on the mini-map (viewBox 0 0 200 130) ---------- */

export const MAP_POINTS: Readonly<Record<StopId, readonly [number, number]>> = {
  harbor: [16, 102],
  'heaven-fashion': [34, 62],
  'hospital-management': [56, 98],
  'rag-chatbot': [74, 52],
  'flappy-bird': [96, 88],
  'glaucoma-detection': [114, 42],
  'snake-game': [134, 82],
  'doc-saab': [154, 44],
  'bespoke-atelier': [172, 82],
  cave: [184, 28],
};

type Pt = readonly [number, number];

function segment(i: number): readonly [Pt, Pt, Pt, Pt] | null {
  const a = STOPS[i];
  const b = STOPS[i + 1];
  if (!a || !b) return null;
  const p0 = MAP_POINTS[a.id];
  const p3 = MAP_POINTS[b.id];
  const mx = (p0[0] + p3[0]) / 2;
  return [p0, [mx, p0[1]], [mx, p3[1]], p3];
}

export function mapRoutePath(): string {
  let d = '';
  for (let i = 0; i < STOPS.length - 1; i += 1) {
    const s = segment(i);
    if (!s) continue;
    if (!d) d = `M${s[0][0]} ${s[0][1]}`;
    d += ` C${s[1][0]} ${s[1][1]} ${s[2][0]} ${s[2][1]} ${s[3][0]} ${s[3][1]}`;
  }
  return d;
}

/** Where the little ship sits on the map at progress `p`, and which way it points (degrees). */
export function mapShipAt(p: number): { readonly x: number; readonly y: number; readonly angle: number } {
  let i = 0;
  while (i < STOPS.length - 2 && p > (STOPS[i + 1]?.at ?? 1)) i += 1;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const s = segment(i);
  if (!a || !b || !s) return { x: 0, y: 0, angle: 0 };
  const t = clamp((p - a.at) / (b.at - a.at));
  const u = 1 - t;
  const coord = (k: 0 | 1) => u * u * u * s[0][k] + 3 * u * u * t * s[1][k] + 3 * u * t * t * s[2][k] + t * t * t * s[3][k];
  const deriv = (k: 0 | 1) => 3 * u * u * (s[1][k] - s[0][k]) + 6 * u * t * (s[2][k] - s[1][k]) + 3 * t * t * (s[3][k] - s[2][k]);
  return { x: coord(0), y: coord(1), angle: (Math.atan2(deriv(1), deriv(0)) * 180) / Math.PI };
}
