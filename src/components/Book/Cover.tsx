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

/** The book appears closed, the cord slips off, the cover swings open, then the page fades into the portfolio. */
type Stage = 'closed' | 'releasing' | 'opening' | 'open' | 'leaving';

const STEP_DELAY: Record<Exclude<Stage, 'leaving'>, number> = { closed: 1300, releasing: 650, opening: 1900, open: 500 };
const NEXT: Record<Exclude<Stage, 'leaving'>, Stage> = { closed: 'releasing', releasing: 'opening', opening: 'open', open: 'leaving' };

/** How long the open book fades before the Professional portfolio takes over. */
const FADE_MS = 600;

function toBookState(stage: Stage): BookState {
  if (stage === 'open' || stage === 'leaving') return 'open';
  return stage === 'opening' ? 'opening' : 'closed';
}

/**
 * The first screen: the leather book opens by itself, then the Professional portfolio opens.
 * (The Magical book is reached from the "Try the magical version" links on that page.)
 */
export default function Cover() {
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>(() => (reducedMotion ? 'open' : 'closed'));

  useEffect(() => {
    document.title = site.title;
    setBookOpen(false);
  }, []);

  // Opening sequence (the sounds only play once the visitor has turned sound on).
  useEffect(() => {
    if (stage === 'leaving') return undefined;
    const timer = window.setTimeout(() => {
      const next = NEXT[stage];
      if (next === 'releasing') playSfx('cordRelease');
      if (next === 'opening') playSfx('bookOpen');
      setStage(next);
    }, STEP_DELAY[stage]);
    return () => window.clearTimeout(timer);
  }, [stage]);

  // The book is open: fade out and hand over to the Professional portfolio.
  // `replace`, so the browser's Back button does not land on this hand-off screen again.
  useEffect(() => {
    if (stage !== 'leaving') return undefined;
    const timer = window.setTimeout(() => window.location.replace(hrefs.pro), reducedMotion ? 0 : FADE_MS);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  const isOpen = stage === 'open' || stage === 'leaving';

  return (
    <BookScene>
      <BookControls />
      <main className={`book-main ${stage === 'leaving' ? 'book-main--leaving' : ''}`}>
        {/* The cover title swings away with the cover, so the page keeps a heading of its own. */}
        <h1 className="visually-hidden">{site.coverTitle}</h1>
        <BookStage open={stage === 'opening' || isOpen}>
          <Book state={toBookState(stage)} title={<CoverTitle as="p" />} closure={<Closure released={stage !== 'closed'} />} />
        </BookStage>
      </main>
    </BookScene>
  );
}
