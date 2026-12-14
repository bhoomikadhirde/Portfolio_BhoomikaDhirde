/**
 * The woodland walk is driven by one number: progress `p` (0 at the trailhead, 1 under the big oak),
 * taken from how far the chapter has been scrolled. Everything on screen is a function of `p`.
 */

export type StopId = 'start' | 'rabbit' | 'fawn' | 'owl' | 'fox' | 'bear';
export type AnimalId = Exclude<StopId, 'start'>;
export type BonusId = 'squirrel' | 'hedgehog' | 'raccoon';
export type CritterId = AnimalId | BonusId;

export interface Stop<Id extends string = StopId> {
  readonly id: Id;
  /** Progress at which the walker is beside this stop. */
  readonly at: number;
}

/** Chronological milestones; the bear's "what's next" is the end of the path. */
export const STOPS: readonly Stop[] = [
  { id: 'start', at: 0 },
  { id: 'rabbit', at: 0.14 },
  { id: 'fawn', at: 0.32 },
  { id: 'owl', at: 0.52 },
  { id: 'fox', at: 0.74 },
  { id: 'bear', at: 1 },
];

export const ANIMAL_STOPS = STOPS.filter((s): s is Stop<AnimalId> => s.id !== 'start');

/** Little extras hidden between the milestones. */
export const BONUSES: readonly Stop<BonusId>[] = [
  { id: 'squirrel', at: 0.42 },
  { id: 'hedgehog', at: 0.63 },
  { id: 'raccoon', at: 0.87 },
];

/** World length in screen widths: the camera travels `p * WORLD_WIDTHS` widths. */
export const WORLD_WIDTHS = 5;

/** The creek the path crosses (louder water nearby). */
const CREEK_AT = 0.235;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function smooth(a: number, b: number, x: number): number {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/* ---------- colours: keyframes along the walk, blended in between ---------- */

type Rgb = readonly [number, number, number];

function hex(h: string): Rgb {
  const n = Number.parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const KEYS_NAMES = ['skyTop', 'skyLow', 'far', 'haze', 'mid', 'ground', 'path', 'fore'] as const;
type ColorName = (typeof KEYS_NAMES)[number];
export type WoodColors = Readonly<Record<ColorName, string>>;

const key = (at: number, ...c: readonly [string, string, string, string, string, string, string, string]) =>
  ({ at, c: c.map(hex) }) as const;

/** Misty morning -> bright day -> golden afternoon -> blossom sunset -> firefly dusk. */
const KEYS = [
  key(0, '#c7d4d2', '#f1ead8', '#b9c8bf', '#d6dfd8', '#93a98c', '#8ea06c', '#e2cfae', '#6f8a52'),
  key(0.14, '#a9cfd8', '#f4eedb', '#9fb7a3', '#c8d8cc', '#71905e', '#7f9a58', '#dcc29a', '#5e7a44'),
  key(0.4, '#97c6da', '#f6f0da', '#95ae98', '#c3d6c9', '#6a8a57', '#7b9752', '#dbbf92', '#58763f'),
  key(0.58, '#e6c07e', '#f8e2b4', '#b3a676', '#e6d4a6', '#6e7e45', '#8a8d4a', '#dcb27c', '#66733a'),
  key(0.74, '#b88aa8', '#f3b98f', '#8f8194', '#d7aaa6', '#56614a', '#626b40', '#be956c', '#4b5832'),
  key(0.88, '#403f6d', '#9c8ac7', '#4d4b70', '#7d72a0', '#35423c', '#3f4b34', '#806c5a', '#2f3b28'),
  key(1, '#272b4e', '#6f619b', '#383c5e', '#5e5885', '#29342f', '#303b2a', '#6a5a4a', '#252f20'),
];

function mix(a: Rgb, b: Rgb, t: number): string {
  return `rgb(${Math.round(lerp(a[0], b[0], t))} ${Math.round(lerp(a[1], b[1], t))} ${Math.round(lerp(a[2], b[2], t))})`;
}

export function colorsAt(p: number): WoodColors {
  let i = 0;
  while (i < KEYS.length - 2 && (KEYS[i + 1]?.at ?? 1) < p) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1] ?? a;
  if (!a || !b) throw new Error('colour keys missing');
  const t = b.at === a.at ? 0 : smooth(a.at, b.at, p);
  const out = {} as Record<ColorName, string>;
  KEYS_NAMES.forEach((name, k) => {
    const ca = a.c[k];
    const cb = b.c[k];
    if (ca && cb) out[name] = mix(ca, cb, t);
  });
  return out;
}

/* ---------- light and sound ---------- */

export interface WoodMood {
  /** Morning mist, 1 at the trailhead. */
  readonly fog: number;
  /** Golden afternoon light. */
  readonly gold: number;
  /** Evening: fireflies, lit windows, crickets. */
  readonly dusk: number;
  /** Sun position as fractions of the screen, and how visible it is. */
  readonly sun: { readonly x: number; readonly y: number; readonly visible: number };
  /** How near the creek is (0.2 far away, 1 at the bridge). */
  readonly stream: number;
}

export function moodAt(p: number): WoodMood {
  const t = clamp(p / 0.86);
  return {
    fog: 1 - smooth(0.02, 0.11, p),
    gold: smooth(0.45, 0.6, p) * (1 - smooth(0.76, 0.88, p)),
    dusk: smooth(0.68, 0.94, p),
    sun: {
      x: lerp(0.14, 0.86, t),
      y: 0.46 - Math.sin(t * Math.PI) * 0.33 + smooth(0.78, 0.9, p) * 0.18,
      visible: 1 - smooth(0.8, 0.9, p),
    },
    stream: 0.2 + 0.8 * (1 - smooth(0, 0.1, Math.abs(p - CREEK_AT))),
  };
}

export const CREEK = CREEK_AT;

/* ---------- stops ---------- */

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

/**
 * Position along the trail signs (0..1). The signs are evenly spaced, so the walk is mapped
 * piecewise: halfway between two milestones is halfway between their signs.
 */
export function signPosition(p: number): number {
  const last = STOPS.length - 1;
  for (let i = 0; i < last; i += 1) {
    const a = STOPS[i]?.at ?? 0;
    const b = STOPS[i + 1]?.at ?? 1;
    if (p <= b) return (i + clamp((p - a) / (b - a))) / last;
  }
  return 1;
}
