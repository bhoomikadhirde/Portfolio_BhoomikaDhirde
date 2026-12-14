import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { ChapterId } from '../data/types';
import type { ChapterProps } from './types';

type ChapterModule = LazyExoticComponent<ComponentType<ChapterProps>>;

const loadAbout = () => import('./about');
const loadPirate = () => import('./pirate');
const loadForest = () => import('./forest');
const loadWizard = () => import('./wizard');
const loadGarden = () => import('./garden');
const loadResume = () => import('./resume');
const loadContact = () => import('./contact');
const loadFinale = () => import('./finale');

/** Loaders, so a chapter's code can start downloading the moment it is chosen. */
const chapterLoaders: Readonly<Record<ChapterId, () => Promise<unknown>>> = {
  about: loadAbout,
  forest: loadForest,
  pirate: loadPirate,
  wizard: loadWizard,
  garden: loadGarden,
  resume: loadResume,
  contact: loadContact,
  finale: loadFinale,
};

export function preloadChapter(chapter: ChapterId): void {
  void chapterLoaders[chapter]().catch(() => undefined);
}

/**
 * Each chapter is its own lazy-loaded module (spec 10). Until a chapter is built
 * (Phases 5-7) it shows a placeholder world in that chapter's colours.
 * Phase 5 replaces `pirate` with `lazy(() => import('./pirate'))` (and its loader), and so on.
 */
export const chapterModules: Readonly<Record<ChapterId, ChapterModule>> = {
  about: lazy(loadAbout),
  forest: lazy(loadForest),
  pirate: lazy(loadPirate),
  wizard: lazy(loadWizard),
  garden: lazy(loadGarden),
  resume: lazy(loadResume),
  contact: lazy(loadContact),
  finale: lazy(loadFinale),
};
