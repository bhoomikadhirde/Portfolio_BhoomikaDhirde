import type { ChapterId } from '../data/types';

/**
 * Hash-based routes so the site works on any static host:
 *   #/                 cover (mode choice)
 *   #/pro              professional page
 *   #/pro/<section>    professional page scrolled to a section
 *   #/magic            magical book
 *   #/magic/<chapter>  a chapter of the magical book
 */
export const proSections = ['about', 'education', 'experience', 'projects', 'skills', 'certifications', 'contact'] as const;
export type ProSection = (typeof proSections)[number];

const chapterIds: readonly ChapterId[] = [
  'about',
  'forest',
  'pirate',
  'wizard',
  'garden',
  'resume',
  'contact',
  'finale',
];

export type Route =
  | { readonly name: 'cover' }
  | { readonly name: 'pro'; readonly section: ProSection | null }
  | { readonly name: 'magic'; readonly chapter: ChapterId | null };

function isProSection(value: string): value is ProSection {
  return (proSections as readonly string[]).includes(value);
}

function isChapterId(value: string): value is ChapterId {
  return (chapterIds as readonly string[]).includes(value);
}

/** Unknown hashes resolve to the cover, so a bad link never shows a blank page. */
export function parseHash(hash: string): Route {
  const [mode = '', sub = ''] = hash.replace(/^#\/?/, '').split('/');
  if (mode === 'pro') return { name: 'pro', section: isProSection(sub) ? sub : null };
  if (mode === 'magic') return { name: 'magic', chapter: isChapterId(sub) ? sub : null };
  return { name: 'cover' };
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case 'cover':
      return '#/';
    case 'pro':
      return route.section ? `#/pro/${route.section}` : '#/pro';
    case 'magic':
      return route.chapter ? `#/magic/${route.chapter}` : '#/magic';
  }
}

export const hrefs = {
  cover: '#/',
  pro: '#/pro',
  magic: '#/magic',
  proSection: (section: ProSection): string => `#/pro/${section}`,
  chapter: (chapter: ChapterId): string => `#/magic/${chapter}`,
} as const;
