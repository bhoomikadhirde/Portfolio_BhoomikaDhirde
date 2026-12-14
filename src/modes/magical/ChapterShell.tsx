import { Suspense, type CSSProperties } from 'react';
import type { ChapterId } from '../../data/types';
import { chapterModules } from '../../chapters/registry';
import { RibbonBookmark } from '../../components/Book/RibbonBookmark';

export type ChapterPhase = 'entering' | 'shown' | 'leaving';

interface ChapterShellProps {
  readonly chapter: ChapterId;
  readonly phase: ChapterPhase;
  /** Viewport point the world opens from (where the visitor "fell into the page"). */
  readonly origin: { readonly x: number; readonly y: number } | null;
}

/**
 * Full-screen frame every chapter world lives in: chapter colours, the opening reveal,
 * the ribbon bookmark back to the contents, and lazy loading of the chapter module.
 */
export function ChapterShell({ chapter, phase, origin }: ChapterShellProps) {
  const Chapter = chapterModules[chapter];
  const style = {
    '--reveal-x': origin ? `${origin.x}px` : '50%',
    '--reveal-y': origin ? `${origin.y}px` : '50%',
  } as CSSProperties;

  return (
    <div className={`chapter-shell chapter-shell--${phase}`} data-chapter={chapter} style={style} inert={phase === 'leaving'}>
      <div className="chapter-shell__world" aria-hidden="true" />
      <RibbonBookmark />
      <div className="chapter-shell__main">
        <Suspense fallback={<div className="chapter-shell__loading" aria-busy="true" />}>
          <Chapter chapter={chapter} />
        </Suspense>
      </div>
    </div>
  );
}
