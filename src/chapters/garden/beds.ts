import { beyondCode, garden } from '../../data/content';
import type { BeyondCodeItem } from '../../data/types';

/** The three flowerbeds around the birdbath. */
export type BedId = 'awards' | 'hackathons' | 'workshops';

export const BED_ORDER: readonly BedId[] = ['awards', 'hackathons', 'workshops'];

const BED_OF: Partial<Record<BeyondCodeItem['kind'], BedId>> = {
  achievement: 'awards',
  certificate: 'awards',
  hackathon: 'hackathons',
  workshop: 'workshops',
};

export interface Bloom {
  /** Outer petal colour. */
  readonly light: string;
  /** Petal base and speckles. */
  readonly deep: string;
}

/** Each bed has its own lily colour (spec palette: blush, lily rose, wisteria, lavender, golden light). */
export const BED_BLOOM: Readonly<Record<BedId, Bloom>> = {
  awards: { light: '#F6C4D2', deep: '#D6537A' },
  hackathons: { light: '#E4DAF6', deep: '#9B8AC4' },
  workshops: { light: '#FBE3B4', deep: '#E39A5B' },
};

export function plantBeds(items: readonly BeyondCodeItem[] = beyondCode): Readonly<Record<BedId, readonly BeyondCodeItem[]>> {
  const beds: Record<BedId, BeyondCodeItem[]> = { awards: [], hackathons: [], workshops: [] };
  for (const item of items) {
    const bed = BED_OF[item.kind];
    if (bed) beds[bed].push(item);
  }
  return beds;
}

export interface FlowerText {
  readonly kicker: string;
  readonly title: string;
  readonly detail: string;
  readonly budding: boolean;
}

/** What a flower's label says. Placeholder entries get a friendly "budding" note instead of their TODO text. */
export function flowerText(item: BeyondCodeItem): FlowerText {
  const kind = garden.kinds[item.kind];
  if (item.todo) {
    return { kicker: `${kind} · ${garden.budding.kicker}`, title: garden.budding[item.kind], detail: garden.budding.detail, budding: true };
  }
  return { kicker: item.date ? `${kind} · ${item.date}` : kind, title: item.title, detail: item.detail, budding: false };
}

export const fill = (template: string, values: Readonly<Record<string, string | number>>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
