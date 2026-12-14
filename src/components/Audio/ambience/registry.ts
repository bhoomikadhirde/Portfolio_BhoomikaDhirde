import type { AmbienceFactory } from './kit';

/** One generated soundscape per place in the book. Each loads only when first needed. */
export type AmbienceId = 'book' | 'about' | 'forest' | 'pirate' | 'wizard' | 'garden' | 'resume' | 'contact' | 'finale';

const loaders: Record<AmbienceId, () => Promise<{ default: AmbienceFactory }>> = {
  book: () => import('./scenes/book'),
  about: () => import('./scenes/about'),
  forest: () => import('./scenes/forest'),
  pirate: () => import('./scenes/pirate'),
  wizard: () => import('./scenes/wizard'),
  garden: () => import('./scenes/garden'),
  resume: () => import('./scenes/resume'),
  contact: () => import('./scenes/contact'),
  finale: () => import('./scenes/finale'),
};

export const AMBIENCE_IDS = Object.keys(loaders) as AmbienceId[];

export async function loadAmbience(id: AmbienceId): Promise<AmbienceFactory> {
  const module = await loaders[id]();
  return module.default;
}
