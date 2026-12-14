import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { about, chapters, dressingTable, identity } from '../../data/content';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, triggerAmbience } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';
import { fairy } from '../../components/Fairy/fairyController';
import { Typewriter } from '../../modes/magical/Typewriter';

import { Chai, DiaryCover, FairyLights, HairClip, MirrorFrame, Perfume, Plant, PuffyHeart, StarSticker } from './art/Desk';
import { VignetteArt } from './art/Vignettes';
import { buildPolaroids, fill, tapeOf, tiltOf, type PolaroidData } from './polaroids';
import './about.css';
import { findKeepsake } from '../../lib/keepsakes';

const FONTS = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Quicksand:wght@400;500;600&display=swap';

const POLAROIDS = buildPolaroids();
const BIO = about.bio.map((p) => p.text);
/** The heart sticker hides under this polaroid. */
const HEART_UNDER = Math.min(2, POLAROIDS.length - 1);
const MS_PER_CHAR = 24;
const PARAGRAPH_PAUSE = 450;

const copy = dressingTable;

function Polaroid({
  data,
  index,
  flipped,
  onFlip,
  tucked,
}: {
  readonly data: PolaroidData;
  readonly index: number;
  readonly flipped: boolean;
  readonly onFlip: (id: string, flip: boolean) => void;
  /** Something tucked under the polaroid, peeking out of its corner. */
  readonly tucked?: ReactNode;
}) {
  const backId = `polaroid-back-${data.id}`;
  const frontRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  // Keyboard focus follows the face that is showing.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const target = flipped ? backRef.current : frontRef.current;
    if (target && document.activeElement !== target && target.closest('.polaroid')?.contains(document.activeElement)) target.focus({ preventScroll: true });
  }, [flipped]);

  return (
    <li
      className={`polaroid ${flipped ? 'is-flipped' : ''} ${data.budding ? 'is-budding' : ''}`}
      style={{ '--tilt': `${tiltOf(index)}deg`, '--i': index } as CSSProperties}
      data-polaroid={data.id}
    >
      <span className={`washi washi--${tapeOf(index)}`} aria-hidden="true" />
      <div className="polaroid__inner">
        <div className="polaroid__face polaroid__front" inert={flipped}>
          <button
            ref={frontRef}
            type="button"
            className="polaroid__hit"
            aria-expanded={flipped}
            aria-controls={backId}
            aria-label={fill(copy.polaroids.flipLabel, {
              caption: data.caption,
            })}
            onClick={() => onFlip(data.id, true)}
          >
            <span className="polaroid__photo">
              <VignetteArt kind={data.vignette} />
            </span>
            <span className="polaroid__caption" aria-hidden="true">
              {data.caption}
            </span>
          </button>
        </div>
        <div id={backId} className="polaroid__face polaroid__back" inert={!flipped} onClick={() => onFlip(data.id, false)}>
          <p className="polaroid__title">{data.title}</p>
          <ul className="polaroid__lines">
            {data.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <button
            ref={backRef}
            type="button"
            className="polaroid__back-btn"
            onClick={(e) => {
              e.stopPropagation();
              onFlip(data.id, false);
            }}
          >
            {copy.polaroids.flipBack}
          </button>
        </div>
      </div>
      {tucked}
    </li>
  );
}

export default function AboutChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);

  const rootRef = useRef<HTMLDivElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const bioHeadRef = useRef<HTMLHeadingElement>(null);
  const perchReady = useRef(false);
  const timers = useRef<number[]>([]);

  const [peeled, setPeeled] = useState(reducedMotion);
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(() => new Set());
  const [diaryOpen, setDiaryOpen] = useState(false);
  /** How many bio paragraphs the pen has started on. */
  const [written, setWritten] = useState(0);
  const [instant, setInstant] = useState(false);
  /** The pen has written the last word. */
  const [finished, setFinished] = useState(false);
  const [heartFound, setHeartFound] = useState(false);

  useEffect(() => {
    void ensureFontCss(FONTS);
    const timer = window.setTimeout(() => {
      perchReady.current = true;
    }, 1500);
    const pending = timers.current;
    return () => {
      window.clearTimeout(timer);
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  /* ---------- polaroids ---------- */

  const onFlip = useCallback((id: string, flip: boolean) => {
    playSfx('parchment');
    setFlipped((prev) => {
      const next = new Set(prev);
      if (flip) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const findHeart = () => {
    if (heartFound) return;
    setHeartFound(true);
    findKeepsake('heart');
    playSfx('collect');
  };

  /* ---------- the diary ---------- */

  /** The pink gel pen writes the bio one paragraph at a time, with a little scratch for each. */
  const write = useCallback(
    (fast: boolean) => {
      clearTimers();
      setWritten(0);
      setInstant(fast);
      setFinished(fast);
      if (fast) {
        setWritten(BIO.length);
        return;
      }
      let at = reducedMotion ? 0 : 900;
      BIO.forEach((text, i) => {
        timers.current.push(
          window.setTimeout(() => {
            setWritten(i + 1);
            triggerAmbience('pen');
          }, at),
        );
        at += text.length * MS_PER_CHAR + PARAGRAPH_PAUSE;
      });
      timers.current.push(window.setTimeout(() => setFinished(true), at));
    },
    [reducedMotion],
  );

  const openDiary = () => {
    playSfx('pageTurn');
    setDiaryOpen(true);
    write(reducedMotion);
    window.setTimeout(() => {
      const head = bioHeadRef.current;
      head?.closest('.diary')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      head?.focus({ preventScroll: true });
    }, 60);
    if (perchReady.current) void fairy.perch('[data-about-perch="diary"]', 'top-right');
  };

  const closeDiary = () => {
    playSfx('pageTurn');
    clearTimers();
    setDiaryOpen(false);
    window.setTimeout(() => openBtnRef.current?.focus({ preventScroll: true }), 30);
    if (perchReady.current) void fairy.perch('[data-fairy-perch="chapter"]', 'top-right');
  };

  const heart = (
    <div className={`heart ${heartFound ? 'is-found' : ''}`}>
      <button type="button" className="heart__button" aria-label={copy.heart.label} aria-pressed={heartFound} onClick={findHeart}>
        <PuffyHeart />
      </button>
      <p className="heart__note" role="status">
        {heartFound ? copy.heart.found : ''}
      </p>
    </div>
  );

  const meta = chapters.about;
  const allWritten = instant || finished;

  return (
    <div ref={rootRef} className={`dressing ${reducedMotion ? 'dressing--calm' : ''} ${narrow ? 'dressing--narrow' : ''}`}>
      {/* The book page peels away like a sticker to show the desk underneath. */}
      {!peeled && (
        <div className="peel" aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && setPeeled(true)}>
          <span className="peel__flap" />
        </div>
      )}

      <section className="desk" aria-labelledby="about-title">
        <FairyLights />
        <span className="desk__light" aria-hidden="true" />

        <div className="desk__head">
          <div className="desk__props desk__props--left" aria-hidden="true">
            <Perfume />
            <HairClip />
            <StarSticker color="#f4c6d0" />
          </div>

          <div className="mirror">
            <MirrorFrame />
            <header className="mirror__label">
              <p className="mirror__kicker">{`Chapter ${meta.number}`}</p>
              <h1 id="about-title" className="mirror__title" data-chapter-heading tabIndex={-1}>
                {meta.label}
              </h1>
            </header>
            <span className="mirror__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" />
          </div>

          <div className="desk__props desk__props--right" aria-hidden="true">
            <Plant />
            <Chai />
            <StarSticker color="#c9b6e4" />
          </div>
        </div>

        <div className="desk__body">
          <section className="board" aria-labelledby="board-title">
            <h2 id="board-title" className="board__title">
              {copy.polaroids.hint}
            </h2>
            <ul className="board__list">
              {POLAROIDS.map((p, i) => (
                <Polaroid key={p.id} data={p} index={i} flipped={flipped.has(p.id)} onFlip={onFlip} tucked={i === HEART_UNDER ? heart : undefined} />
              ))}
            </ul>
          </section>

          <section className={`diary ${diaryOpen ? 'is-open' : ''}`} aria-labelledby={diaryOpen ? 'bio-title' : 'diary-label'}>
            <span className="diary__perch" data-about-perch="diary" />
            {!diaryOpen ? (
              <button ref={openBtnRef} type="button" className="diary__closed" onClick={openDiary}>
                <DiaryCover />
                <span id="diary-label" className="diary__cover-title">
                  {copy.diary.cover}
                </span>
                <span className="diary__open-cta">{copy.diary.open}</span>
              </button>
            ) : (
              <div
                className="diary__spread"
                onKeyDown={(e) => {
                  if (e.key !== 'Escape') return;
                  // Close the diary without leaving the chapter.
                  e.preventDefault();
                  closeDiary();
                }}
              >
                <span className="diary__leaf" aria-hidden="true">
                  <DiaryCover />
                </span>
                <div className="diary__page diary__page--left">
                  <figure className="diary__photo">
                    <span className="washi washi--gold" aria-hidden="true" />
                    <img src={identity.portraitPath} alt={identity.portraitAlt} width="800" height="1000" decoding="async" />
                    <figcaption>{copy.diary.photoCaption}</figcaption>
                  </figure>
                  <span className="diary__doodle" aria-hidden="true">
                    ♡
                  </span>
                </div>
                <div className="diary__page diary__page--right">
                  <h2 id="bio-title" ref={bioHeadRef} className="diary__heading" tabIndex={-1}>
                    {copy.diary.heading}
                  </h2>
                  {BIO.map((text, i) => (
                    <p key={text} className={`diary__line ${i < written ? 'is-started' : ''}`}>
                      <Typewriter text={text} start={i < written} instant={instant || reducedMotion} msPerChar={MS_PER_CHAR} />
                    </p>
                  ))}
                  <p className={`diary__sign ${allWritten ? 'is-shown' : ''}`} aria-hidden={!allWritten}>
                    {`~ ${copy.diary.sign}`}
                  </p>
                  <div className="diary__actions">
                    {allWritten ? (
                      !reducedMotion && (
                        <button type="button" className="diary__btn" onClick={() => write(false)}>
                          {copy.diary.rewrite}
                        </button>
                      )
                    ) : (
                      <button type="button" className="diary__btn" onClick={() => write(true)}>
                        {copy.diary.skip}
                      </button>
                    )}
                    <button type="button" className="diary__btn diary__btn--close" onClick={closeDiary}>
                      {copy.diary.close}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        <footer className="desk__foot">
          <span className="runner" aria-hidden="true" />
          <nav className="note" aria-labelledby="note-title">
            <span className="washi washi--lilac" aria-hidden="true" />
            <h2 id="note-title" className="note__title">
              {copy.next.title}
            </h2>
            <a className="note__link" href={hrefs.chapter('forest')}>
              {copy.next.journey}
              <span aria-hidden="true"> →</span>
            </a>
            <a className="note__link note__link--soft" href={hrefs.chapter('contact')}>
              {copy.next.contact}
            </a>
          </nav>
        </footer>
      </section>
    </div>
  );
}
