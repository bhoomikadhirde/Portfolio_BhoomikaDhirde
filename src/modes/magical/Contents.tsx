import type { MouseEvent } from 'react';
import { book, chapters, collectibles, contentsOrder, keepsakeHunt } from '../../data/content';
import { KEEPSAKE_COUNT, useKeepsakes } from '../../lib/keepsakes';
import { KeepsakeSeal } from './KeepsakeSeal';
import type { ChapterId } from '../../data/types';
import { hrefs } from '../../router/routes';
import { playSfx } from '../../components/Audio/audioManager';
import { Icon } from '../../components/Icon';
import { TocArt } from './TocArt';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export interface ContentsHandlers {
  /** Called with the clicked object; the page decides how to travel there. */
  readonly onChoose?: ((chapter: ChapterId, item: HTMLElement) => void) | undefined;
  readonly onBack?: (() => void) | undefined;
  /** The chapter currently being travelled to (its object glows). */
  readonly chosen?: ChapterId | null;
}

/** Throttled hover chime so sweeping across the page does not ring a dozen bells. */
let lastChime = 0;
function hoverChime(): void {
  const now = performance.now();
  if (now - lastChime < 180) return;
  lastChime = now;
  playSfx('chime');
}

function TocItem({ id, onChoose, chosen }: { readonly id: ChapterId } & ContentsHandlers) {
  const meta = chapters[id];
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onChoose || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onChoose(id, e.currentTarget);
  };
  return (
    <li className={`toc-item toc-item--${id} ${chosen === id ? 'is-chosen' : ''}`}>
      <a className="toc-item__link" href={hrefs.chapter(id)} data-toc={id} onClick={onClick} onPointerEnter={hoverChime} onFocus={hoverChime}>
        <TocArt chapter={id} />
        <span className="toc-item__text">
          <span className="toc-item__num">{ROMAN[meta.number]}</span>
          <span className="toc-item__label">{meta.label}</span>
          <span className="toc-item__hint">{meta.hint}</span>
        </span>
      </a>
    </li>
  );
}

const LEFT = contentsOrder.slice(0, 3);
const RIGHT = contentsOrder.slice(3);

/** Left page of the contents spread: title and the first three worlds. */
export function ContentsLeft({ onChoose, onBack, chosen }: ContentsHandlers) {
  return (
    <section className="spread-page spread-page--contents" aria-labelledby="contents-title">
      <header className="contents-head">
        <h2 id="contents-title" className="contents-head__title" data-fairy-perch="contents" tabIndex={-1}>
          {book.contents.title}
        </h2>
        <p className="contents-head__subtitle">{book.contents.subtitle}</p>
      </header>
      <ol className="toc-list toc-list--left" start={1}>
        {LEFT.map((id) => (
          <TocItem key={id} id={id} onChoose={onChoose} chosen={chosen ?? null} />
        ))}
      </ol>
      {onBack && (
        <button type="button" className="page-turn page-turn--prev page-turn--wide-only" onClick={onBack}>
          <Icon name="arrow-left" size={16} />
          {book.contents.back}
        </button>
      )}
    </section>
  );
}

/** Right page of the contents spread: the other four worlds and the keepsake seals. */
export function ContentsRight({ onChoose, onBack, chosen }: ContentsHandlers) {
  return (
    <section className="spread-page spread-page--contents-right" aria-label={`${book.contents.title}, continued`}>
      <ol className="toc-list toc-list--right" start={4}>
        {RIGHT.map((id) => (
          <TocItem key={id} id={id} onChoose={onChoose} chosen={chosen ?? null} />
        ))}
      </ol>
      <Keepsakes />
      {/* On one-page screens both pages stack, so "back" belongs at the very end. */}
      {onBack && (
        <button type="button" className="page-turn page-turn--prev page-turn--narrow-only" onClick={onBack}>
          <Icon name="arrow-left" size={16} />
          {book.contents.back}
        </button>
      )}
    </section>
  );
}

/** The seven keepsake seals: empty rings that fill with wax as each keepsake is found. */
function Keepsakes() {
  const found = useKeepsakes();
  return (
    <div className="keepsakes">
      <p className="keepsakes__label">
        {book.contents.keepsakes}{' '}
        <span className="keepsakes__count">
          {found.length} / {KEEPSAKE_COUNT}
        </span>
      </p>
      <ul className="keepsakes__seals" aria-label={book.contents.keepsakesHint}>
        {collectibles.map((c) => {
          const has = found.includes(c.id);
          const label = has ? keepsakeHunt.sealFound.replace('{name}', c.name) : keepsakeHunt.sealMissing;
          return (
            <li key={c.id} className={`keepsake-seal ${has ? 'is-found' : ''}`} title={has ? c.name : '?'}>
              <KeepsakeSeal id={c.id} found={has} />
              <span className="visually-hidden">{label}</span>
            </li>
          );
        })}
      </ul>
      {found.length === KEEPSAKE_COUNT && (
        <a className="keepsakes__finale" href={hrefs.chapter('finale')}>
          {keepsakeHunt.openFinale}
        </a>
      )}
    </div>
  );
}
