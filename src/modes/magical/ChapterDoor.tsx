import { book, chapters } from '../../data/content';
import type { ChapterId } from '../../data/types';
import { TocArt } from './TocArt';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/** Left page of a chapter's title spread. */
export function ChapterTitlePage({ chapter }: { readonly chapter: ChapterId }) {
  const meta = chapters[chapter];
  return (
    <section className="spread-page spread-page--chapter-title" data-chapter={chapter}>
      <p className="chapter-title__number">
        {book.chapterDoor.chapterWord} {ROMAN[meta.number]}
      </p>
      <p className="chapter-title__label">{meta.label}</p>
      <span className="chapter-title__rule" aria-hidden="true" />
    </section>
  );
}

/** Right page: a round window into the chapter's world, which the visitor falls into. */
export function ChapterDoorPage({ chapter }: { readonly chapter: ChapterId }) {
  return (
    <section className="spread-page spread-page--door" data-chapter={chapter}>
      <div className="chapter-door" data-dive-target>
        <div className="chapter-door__world" />
        <TocArt chapter={chapter} />
      </div>
      <p className="chapter-door__caption">{book.chapterDoor.stepInside}</p>
    </section>
  );
}
