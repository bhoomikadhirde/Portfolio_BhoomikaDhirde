import { lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { ChapterId } from '../../data/types';
import { identity, site, ui } from '../../data/content';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, setAmbience } from '../../components/Audio/audioManager';
import { Book, type BookState, type TurningLeaf } from '../../components/Book/Book';
import { BookControls } from '../../components/Book/BookControls';
import { BookScene, BookStage } from '../../components/Book/BookScene';
import { Closure } from '../../components/Book/Closure';
import { CoverTitle } from '../../components/Book/CoverTitle';
import { ensureBookFonts } from '../../components/Book/fonts';
import { isBookOpen, setBookOpen } from '../../components/Book/handoff';
import { Fairy } from '../../components/Fairy/Fairy';
import { fairy, type Placement } from '../../components/Fairy/fairyController';
import { CHAPTER_OUTFIT } from '../../components/Fairy/outfits';
import { Icon } from '../../components/Icon';
import { ChapterDoorPage, ChapterTitlePage } from './ChapterDoor';
import { ChapterShell, type ChapterPhase } from './ChapterShell';
import { preloadChapter } from '../../chapters/registry';
import { ContentsLeft, ContentsRight } from './Contents';
import { IntroPage, InvitationPage } from './FirstSpread';
import { KeepsakeNote } from './KeepsakeNote';
import '../../components/Book/book.css';
import './magical.css';

void ensureBookFonts();

/** Development-only review panel for the fairy and sounds; removed from production builds. */
const FairyLab = import.meta.env.DEV ? lazy(() => import('../../dev/FairyLab')) : null;

interface MagicalPageProps {
  /** Chapter from the URL (#/magic/<chapter>); null shows the book. */
  readonly chapter: ChapterId | null;
}

/** Opening sequence: the cord slips off, then the cover swings open. */
type Stage = 'closed' | 'releasing' | 'opening' | 'open';

const STEP_DELAY: Record<Exclude<Stage, 'open'>, number> = { closed: 450, releasing: 650, opening: 1900 };
const NEXT: Record<Exclude<Stage, 'open'>, Stage> = { closed: 'releasing', releasing: 'opening', opening: 'open' };

/** The spreads of the book in reading order; a chapter id is that chapter's title spread. */
type SpreadId = 'intro' | 'toc' | ChapterId;

interface Turn {
  readonly from: SpreadId;
  readonly to: SpreadId;
  readonly direction: 'forward' | 'back';
}

interface Point {
  readonly x: number;
  readonly y: number;
}

const ENTER_MS = 900;
const LEAVE_MS = 650;
const DIVE_MS = 950;

const order = (id: SpreadId) => (id === 'intro' ? 0 : id === 'toc' ? 1 : 2);
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function toBookState(stage: Stage): BookState {
  if (stage === 'open') return 'open';
  return stage === 'opening' ? 'opening' : 'closed';
}

function focusLater(selector: string): void {
  window.setTimeout(() => {
    const el = document.querySelector<HTMLElement>(selector);
    el?.focus({ preventScroll: true });
  }, 60);
}

const PLACEMENTS: readonly Placement[] = ['top-left', 'top', 'top-right', 'left', 'right'];

function placementOf(value: string | undefined): Placement {
  return PLACEMENTS.find((p) => p === value) ?? 'right';
}

/** Resolves with the element once it is in the page (a lazy chapter may still be loading), or null after a while. */
function whenPresent(selector: string, signal: AbortSignal, timeoutMs = 4000): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    const started = performance.now();
    const look = () => {
      if (signal.aborted) return resolve(null);
      const el = document.querySelector<HTMLElement>(selector);
      if (el) return resolve(el);
      if (performance.now() - started > timeoutMs) return resolve(null);
      window.setTimeout(look, 50);
    };
    look();
  });
}

export default function MagicalPage({ chapter }: MagicalPageProps) {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);

  // A deep link straight into a chapter skips the opening ceremony, and so does arriving
  // from the cover, which has already opened the book.
  const [stage, setStage] = useState<Stage>(() => (reducedMotion || chapter || isBookOpen() ? 'open' : 'closed'));
  const [spread, setSpread] = useState<SpreadId>(() => (chapter ? 'toc' : 'intro'));
  const [turn, setTurn] = useState<Turn | null>(null);
  /** Spread that arrived without a page turn fades in instead. */
  const [faded, setFaded] = useState(() => isBookOpen() && !chapter);
  const [chosen, setChosen] = useState<ChapterId | null>(null);
  const [dive, setDive] = useState<Point | null>(null);

  const [shown, setShown] = useState<ChapterId | null>(chapter);
  const [phase, setPhase] = useState<ChapterPhase>('entering');
  const [leaving, setLeaving] = useState<ChapterId | null>(null);
  const [revealFrom, setRevealFrom] = useState<Point | null>(null);

  const afterTurn = useRef<(() => void) | null>(null);
  const busy = useRef(false);
  const introPlayed = useRef(Boolean(chapter));
  const startedInChapter = useRef(Boolean(chapter));
  const mainRef = useRef<HTMLDivElement>(null);

  /* ---------- route changes: enter or leave a chapter (also browser back/forward) ---------- */

  const [prevChapter, setPrevChapter] = useState(chapter);
  if (chapter !== prevChapter) {
    setPrevChapter(chapter);
    if (chapter) {
      setShown(chapter);
      setPhase('entering');
      setLeaving(null);
      setStage('open');
      setSpread('toc');
      setTurn(null);
      setChosen(null);
    } else if (shown) {
      setLeaving(shown);
      setShown(null);
      setDive(null);
      setFaded(true);
    }
  }

  useEffect(() => {
    setBookOpen(false);
  }, []);

  useEffect(() => {
    document.title = `${identity.fullName} | Magical Portfolio`;
    return () => {
      document.title = site.title;
    };
  }, []);

  // Cover opening sequence.
  useEffect(() => {
    if (stage === 'open') return undefined;
    const timer = window.setTimeout(() => {
      const next = NEXT[stage];
      if (next === 'releasing') playSfx('cordRelease');
      if (next === 'opening') playSfx('bookOpen');
      setStage(next);
    }, STEP_DELAY[stage]);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const isOpen = stage === 'open';

  // Entering a chapter: outfit, soundscape, then the fairy settles by the chapter title.
  useEffect(() => {
    if (!chapter) return undefined;
    busy.current = false;
    fairy.setOutfit(CHAPTER_OUTFIT[chapter]);
    setAmbience(chapter);
    const abort = new AbortController();
    const timer = window.setTimeout(
      () => {
        setPhase('shown');
        setDive(null);
        setRevealFrom(null);
        // The chapter's code may still be arriving: perch and focus once its title exists.
        void whenPresent('[data-chapter-heading]', abort.signal).then((heading) => {
          if (!heading) return;
          // A chapter may choose where she sits (e.g. on a ship's mast) with data-fairy-placement.
          const perch = document.querySelector<HTMLElement | SVGElement>('[data-fairy-perch="chapter"]');
          void fairy.perch('[data-fairy-perch="chapter"]', placementOf(perch?.dataset.fairyPlacement));
          focusLater('[data-chapter-heading]');
        });
      },
      reducedMotion ? 250 : ENTER_MS,
    );
    return () => {
      window.clearTimeout(timer);
      abort.abort();
    };
  }, [chapter, reducedMotion]);

  // Leaving a chapter: back to the contents, the fairy flies home to that chapter's object.
  useEffect(() => {
    if (!leaving) return undefined;
    setAmbience('book');
    fairy.setOutfit('none');
    const timer = window.setTimeout(() => {
      setLeaving(null);
      void fairy.perch(`[data-toc="${leaving}"]`, 'top');
      focusLater(`[data-toc="${leaving}"]`);
    }, reducedMotion ? 200 : LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, reducedMotion]);

  // The candle-lit room around the book (silent until sound is on).
  useEffect(() => {
    if (!startedInChapter.current) setAmbience('book');
    return () => setAmbience(null);
  }, []);

  // Once the book is open the fairy appears, circles it once and settles by the page title.
  useEffect(() => {
    if (!isOpen || introPlayed.current) return undefined;
    introPlayed.current = true;
    let cancelled = false;
    const timer = window.setTimeout(
      () => {
        if (reducedMotion) {
          fairy.appear();
          void fairy.perch('[data-fairy-perch="invite"]');
          return;
        }
        const rect = document.querySelector('.book')?.getBoundingClientRect();
        fairy.appear(rect ? { x: rect.right - 12, y: rect.top + 24 } : undefined);
        void fairy.orbit('.book').then((completed) => {
          if (completed && !cancelled) void fairy.perch('[data-fairy-perch="invite"]');
        });
      },
      reducedMotion ? 300 : 450,
    );
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isOpen, reducedMotion]);

  // Escape inside a chapter returns to the contents.
  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e: KeyboardEvent) => {
      // An open dialog (e.g. a project card) handles its own Escape.
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog[open]')) window.location.hash = hrefs.magic;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shown]);

  /* ---------- page turning ---------- */

  const turnTo = useCallback(
    (to: SpreadId, then?: () => void) => {
      if (turn || to === spread) return;
      afterTurn.current = then ?? null;
      if (reducedMotion) {
        setSpread(to);
        setFaded(true);
        window.setTimeout(() => {
          const next = afterTurn.current;
          afterTurn.current = null;
          next?.();
        }, 50);
        return;
      }
      playSfx('pageTurn');
      setFaded(false);
      setTurn({ from: spread, to, direction: order(to) > order(spread) ? 'forward' : 'back' });
    },
    [turn, spread, reducedMotion],
  );

  const finishTurn = useCallback(() => {
    if (!turn) return;
    setSpread(turn.to);
    setTurn(null);
    const next = afterTurn.current;
    afterTurn.current = null;
    // Let the new pages render before measuring anything on them.
    window.requestAnimationFrame(() => next?.());
  }, [turn]);

  const goToContents = useCallback(() => {
    turnTo('toc', () => {
      void fairy.perch('[data-fairy-perch="contents"]');
      focusLater('#contents-title');
    });
  }, [turnTo]);

  const backToIntro = useCallback(() => {
    turnTo('intro', () => {
      void fairy.perch('[data-fairy-perch="invite"]');
      focusLater('#invite-title');
    });
  }, [turnTo]);

  /** Contents object clicked: fairy flies to it, it glows, the page turns, we fall into the page. */
  const chooseChapter = useCallback(
    (id: ChapterId, item: HTMLElement) => {
      if (busy.current || turn) return;
      busy.current = true;
      setChosen(id);
      preloadChapter(id);
      void (async () => {
        await fairy.flyTo(item, { placement: 'top' });
        await wait(reducedMotion ? 80 : 320);
        turnTo(id, () => {
          void (async () => {
            const door = document.querySelector('.book__page--right [data-dive-target]') ?? document.querySelector('[data-dive-target]');
            const rect = door?.getBoundingClientRect();
            const point = rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
            await wait(reducedMotion ? 0 : 450);
            void fairy.flyTo(point, { perch: false });
            setRevealFrom(point);
            // The book zooms in around the door (origin relative to the book's box).
            const box = mainRef.current?.getBoundingClientRect();
            setDive({ x: point.x - (box?.left ?? 0), y: point.y - (box?.top ?? 0) });
            // Open the world while the book is still rushing in, so there is no dark gap.
            await wait(reducedMotion ? 300 : DIVE_MS * 0.6);
            window.location.hash = hrefs.chapter(id);
          })();
        });
      })();
    },
    [turn, turnTo, reducedMotion],
  );

  const skipIntro = () => {
    setStage('open');
    if (spread === 'intro' && !turn) {
      setSpread('toc');
      setFaded(true);
      window.setTimeout(() => {
        void fairy.perch('[data-fairy-perch="contents"]');
        focusLater('#contents-title');
      }, 80);
    }
  };

  /* ---------- rendering the spreads ---------- */

  const canInteract = isOpen && !turn && !shown && !leaving;

  const renderPage = (id: SpreadId, side: 'left' | 'right', live: boolean): ReactNode => {
    if (id === 'intro') {
      return side === 'left' ? (
        <IntroPage live={live} active={live && isOpen && spread === 'intro' && !turn && !shown} reducedMotion={reducedMotion} />
      ) : (
        <InvitationPage onTurn={live ? goToContents : undefined} />
      );
    }
    if (id === 'toc') {
      const handlers = live && canInteract ? { onChoose: chooseChapter, onBack: backToIntro } : {};
      return side === 'left' ? <ContentsLeft {...handlers} chosen={chosen} /> : <ContentsRight {...handlers} chosen={chosen} />;
    }
    return side === 'left' ? <ChapterTitlePage chapter={id} /> : <ChapterDoorPage chapter={id} />;
  };

  const wrap = (id: SpreadId, side: 'left' | 'right', node: ReactNode) => (
    <div key={`${id}-${side}`} className={faded ? 'spread-fade' : 'spread-still'}>
      {node}
    </div>
  );

  let leftPage: ReactNode;
  let rightPage: ReactNode;
  let leaf: TurningLeaf | null = null;
  if (turn) {
    const forward = turn.direction === 'forward';
    const earlier = forward ? turn.from : turn.to;
    const later = forward ? turn.to : turn.from;
    // Under the turning page: the earlier spread's left and the later spread's right.
    // On one-page screens the page underneath is the whole later spread.
    leftPage = wrap(narrow ? later : earlier, 'left', renderPage(narrow ? later : earlier, 'left', true));
    rightPage = wrap(later, 'right', renderPage(later, 'right', true));
    leaf = {
      key: `${turn.from}-${turn.to}`,
      direction: turn.direction,
      front: renderPage(earlier, 'right', false),
      frontLead: renderPage(earlier, 'left', false),
      back: renderPage(later, 'left', false),
      onDone: finishTurn,
    };
  } else {
    leftPage = wrap(spread, 'left', renderPage(spread, 'left', true));
    rightPage = wrap(spread, 'right', renderPage(spread, 'right', true));
  }

  const mainClass = ['book-main', isOpen ? 'is-open' : '', dive ? 'is-diving' : '', shown && !dive ? 'is-away' : '', leaving ? 'is-returning' : '']
    .filter(Boolean)
    .join(' ');

  const mainStyle: CSSProperties | undefined = dive ? { transformOrigin: `${dive.x}px ${dive.y}px` } : undefined;

  const showSkip = !shown && !leaving && (!isOpen || spread === 'intro');

  return (
    <BookScene>
      <BookControls
        start={
          <a className="book-control" href={hrefs.pro}>
            <Icon name="arrow-left" size={16} />
            {ui.switchToProfessional}
          </a>
        }
        end={
          <>
            {showSkip && (
              <button type="button" className="book-control" onClick={skipIntro}>
                {ui.controls.skipIntro}
              </button>
            )}
            {shown && (
              <a className="book-control" href={hrefs.magic} aria-label={ui.controls.backToBook}>
                <Icon name="book" size={16} />
                <span className="book-control__optional" aria-hidden="true">
                  {ui.controls.backToBook}
                </span>
              </a>
            )}
          </>
        }
      />
      <main className="magic-main">
        {/* Inside a chapter, the chapter's own title is the page heading. */}
        {!shown && <h1 className="visually-hidden">{site.coverTitle}</h1>}
        <div ref={mainRef} className={mainClass} style={mainStyle} inert={Boolean(shown)}>
          <BookStage open={stage === 'opening' || isOpen}>
            <Book
              state={toBookState(stage)}
              title={<CoverTitle as="p" />}
              closure={<Closure released={stage !== 'closed'} />}
              leftPage={leftPage}
              rightPage={rightPage}
              leaf={leaf}
            />
          </BookStage>
        </div>
        {shown && <ChapterShell key={shown} chapter={shown} phase={phase} origin={revealFrom} />}
        {leaving && <ChapterShell key={`leaving-${leaving}`} chapter={leaving} phase="leaving" origin={null} />}
      </main>
      <KeepsakeNote />
      <Fairy />
      {FairyLab && (
        <Suspense fallback={null}>
          <FairyLab />
        </Suspense>
      )}
    </BookScene>
  );
}
