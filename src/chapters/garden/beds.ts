import { beyondCode, garden } from '../../data/content';
import type { BeyondCodeItem } from '../../data/types';

/** The four flowerbeds around the birdbath. Hobbies grow as inked daisies; the rest are lilies. */
export type BedId = 'awards' | 'hackathons' | 'workshops' | 'hobbies';

export const BED_ORDER: readonly BedId[] = ['awards', 'hackathons', 'workshops', 'hobbies'];

const BED_OF: Readonly<Record<BeyondCodeItem['kind'], BedId>> = {
  achievement: 'awards',
  certificate: 'awards',
  hackathon: 'hackathons',
  workshop: 'workshops',
  hobby: 'hobbies',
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
  hobbies: { light: '#F6EFD9', deep: '#B9A7E0' },
};

export function plantBeds(items: readonly BeyondCodeItem[] = beyondCode): Readonly<Record<BedId, readonly BeyondCodeItem[]>> {
  const beds: Record<BedId, BeyondCodeItem[]> = { awards: [], hackathons: [], workshops: [], hobbies: [] };
  for (const item of items) beds[BED_OF[item.kind]].push(item);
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
