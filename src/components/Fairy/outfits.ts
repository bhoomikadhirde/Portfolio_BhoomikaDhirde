import type { ChapterId } from '../../data/types';

export type FairyOutfit = 'none' | 'bow' | 'leafCrown' | 'pirateHat' | 'wizardHat' | 'flowerCrown' | 'quill' | 'lantern';

export const FAIRY_OUTFITS: readonly FairyOutfit[] = ['none', 'bow', 'leafCrown', 'pirateHat', 'wizardHat', 'flowerCrown', 'quill', 'lantern'];

/** Spec section 8: one small accessory per chapter. */
export const CHAPTER_OUTFIT: Record<ChapterId, FairyOutfit> = {
  about: 'bow',
  forest: 'leafCrown',
  pirate: 'pirateHat',
  wizard: 'wizardHat',
  garden: 'flowerCrown',
  resume: 'quill',
  contact: 'lantern',
  finale: 'none',
};

export type TrailExtra = 'fireflies' | 'starlight' | null;

export interface TrailStyle {
  /** RGB triplets for sparkle colours. */
  readonly colors: readonly (readonly [number, number, number])[];
  /** Chapter-specific companions: fireflies join her in the forest, starlight at the lantern night. */
  readonly extra: TrailExtra;
}

const GOLD = [255, 214, 130] as const;
const WHITE = [255, 250, 240] as const;

export const TRAIL_STYLE: Record<FairyOutfit, TrailStyle> = {
  none: { colors: [GOLD, WHITE, [255, 186, 206]], extra: null },
  bow: { colors: [[255, 170, 200], [255, 214, 228], WHITE], extra: null },
  leafCrown: { colors: [GOLD, [214, 240, 150], WHITE], extra: 'fireflies' },
  pirateHat: { colors: [GOLD, [150, 226, 230], WHITE], extra: null },
  wizardHat: { colors: [[190, 160, 255], [150, 190, 255], GOLD], extra: null },
  flowerCrown: { colors: [[255, 182, 210], [236, 214, 255], [214, 240, 170]], extra: null },
  quill: { colors: [GOLD, [255, 236, 190], WHITE], extra: null },
  lantern: { colors: [[255, 200, 120], [200, 220, 255], WHITE], extra: 'starlight' },
};
