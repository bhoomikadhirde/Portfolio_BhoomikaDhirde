import { useEffect, useState } from 'react';
import { site } from '../../data/content';
import { hrefs } from '../../router/routes';
import { usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx } from '../Audio/audioManager';
import { Book, type BookState } from './Book';
import { BookControls } from './BookControls';
import { BookScene, BookStage } from './BookScene';
import { Closure } from './Closure';
import { CoverTitle } from './CoverTitle';
import { ensureBookFonts } from './fonts';
import { setBookOpen } from './handoff';
import './book.css';

// Start fetching the book fonts as soon as the cover module loads.
void ensureBookFonts();

/** The book appears closed, the cord slips off, and as the cover swings open it hands straight off to the portfolio. */
type Stage = 'closed' | 'releasing' | 'opening' | 'leaving';

const STEP_DELAY: Record<Exclude<Stage, 'leaving'>, number> = { closed: 280, releasing: 240, opening: 450 };
const NEXT: Record<Exclude<Stage, 'leaving'>, Stage> = { closed: 'releasing', releasing: 'opening', opening: 'leaving' };

/** How long the opening book dissolves into the Professional portfolio's paper background. */
const FADE_MS = 300;

function toBookState(stage: Stage): BookState {
  return stage === 'opening' || stage === 'leaving' ? 'opening' : 'closed';
}

/**
 * The first screen: the leather book starts opening, then hands straight off to the Professional portfolio
 * before resting on empty open pages. (The Magical book is reached from the links on that page.)
 */
export default function Cover() {
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>(() => (reducedMotion ? 'opening' : 'closed'));

  useEffect(() => {
    document.title = site.title;
    setBookOpen(false);
  }, []);

  // Opening sequence (the sounds only play once the visitor has turned sound on).
  useEffect(() => {
    if (stage === 'leaving') return undefined;
    const delay = reducedMotion ? 150 : STEP_DELAY[stage];
    const timer = window.setTimeout(() => {
      const next = NEXT[stage];
      if (next === 'releasing') playSfx('cordRelease');
      if (next === 'opening') playSfx('bookOpen');
      setStage(next);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  // While the cover is swinging open: dissolve out and hand over to the Professional portfolio.
  // `replace`, so the browser's Back button does not land on this hand-off screen again.
  useEffect(() => {
    if (stage !== 'leaving') return undefined;
    const timer = window.setTimeout(() => window.location.replace(hrefs.pro), reducedMotion ? 0 : FADE_MS);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  const isOpening = stage === 'opening' || stage === 'leaving';

  return (
    <BookScene leaving={stage === 'leaving'}>
      <BookControls />
      <main className={`book-main book-main--cover ${stage === 'leaving' ? 'book-main--leaving' : ''}`}>
        {/* The cover title swings away with the cover, so the page keeps a heading of its own. */}
        <h1 className="visually-hidden">{site.coverTitle}</h1>
        <BookStage open={isOpening}>
          <Book state={toBookState(stage)} title={<CoverTitle as="p" />} closure={<Closure released={stage !== 'closed'} />} />
        </BookStage>
      </main>
    </BookScene>
  );
}
