import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { about, book, chapters, education, experience, extraMilestones, journey } from '../../data/content';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, setAmbienceParam, triggerAmbience } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';
import { fairy } from '../../components/Fairy/fairyController';
import { Icon } from '../../components/Icon';

import { Bear, BigOak, Fawn, Fox, Hedgehog, Owl, Rabbit, RaccoonLog, SquirrelTree, Treehouse } from './art/Animals';
import { clumpPositions, GROUND_START, MASKS, maskStyle } from './art/masks';
import { Bridge, Butterfly, Cloud, FlowerClump, Ground, Leaf } from './art/Woods';
import {
  ANIMAL_STOPS,
  BONUSES,
  calmProgress,
  clamp,
  colorsAt,
  CREEK,
  moodAt,
  nearestStop,
  signPosition,
  smooth,
  STOPS,
  WORLD_WIDTHS,
  type AnimalId,
  type CritterId,
  type StopId,
} from './path';
import './forest.css';
import { findKeepsake } from '../../lib/keepsakes';

const FONTS = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=Playfair+Display:ital,wght@1,600;1,700&display=swap';

/** Where the milestones stand across the screen (fraction of its width). */
const ALONG = { wide: 0.56, narrow: 0.5 } as const;

/** Parallax speeds of the scenery layers (1 = moves with the path). */
const DEPTH = { haze: 0.12, far: 0.24, mid: 0.5, fore: 1.3 } as const;

/** Size of each animal relative to the base size, and where its bubble sits. */
const CRITTER_SIZE: Readonly<Record<CritterId, number>> = {
  rabbit: 1,
  fawn: 1,
  owl: 0.8,
  fox: 0.95,
  bear: 1,
  squirrel: 0.95,
  hedgehog: 0.5,
  raccoon: 0.82,
};

const FIREFLIES = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: 34 + ((i * 53) % 52),
  d: (i % 5) * 0.7,
  s: 3.2 + (i % 4) * 0.9,
}));

const LEAVES = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + 0.3;
  return {
    dx: Math.cos(a) * (60 + (i % 3) * 18),
    dy: Math.sin(a) * (44 + (i % 4) * 10),
    r: (i * 67) % 360,
    d: (i % 5) * 0.06,
    c: ['#a8b88f', '#d9833b', '#e7a0a8', '#5e7547', '#e6c27a'][i % 5] ?? '#a8b88f',
  };
});

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function ForestChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);
  const along = narrow ? ALONG.narrow : ALONG.wide;

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement | null>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const foreRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLElement>(null);
  const pawRef = useRef<HTMLSpanElement>(null);
  const perchReady = useRef(false);

  const [current, setCurrent] = useState<StopId>('start');
  const [open, setOpen] = useState<CritterId | null>(null);
  const [fact, setFact] = useState(0);
  const [acorn, setAcorn] = useState(false);
  const [hedgehogPeek, setHedgehogPeek] = useState(false);

  useEffect(() => {
    void ensureFontCss(FONTS);
    // The fairy first sits on the title frame (MagicalPage puts her there); after that she follows the walk.
    const timer = window.setTimeout(() => {
      perchReady.current = true;
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  /* ---------- the walk: everything follows the scroll position ---------- */

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const shell = root?.closest<HTMLElement>('.chapter-shell') ?? null;
    if (!root || !stage || !shell) return undefined;
    shellRef.current = shell;

    const critters = [...stage.querySelectorAll<HTMLElement>('[data-at]')];
    const sound = { dusk: -1, stream: -1 };
    let raf = 0;
    let lastStop = -1;
    let lastWidth = -1;
    let lastLight = '';

    const update = () => {
      raf = 0;
      const max = shell.scrollHeight - shell.clientHeight;
      const raw = max > 0 ? clamp(shell.scrollTop / max) : 0;
      // Reduced motion: no continuous pan; the scene settles on the nearest stop.
      const p = reducedMotion ? calmProgress(raw) : raw;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const css = stage.style;

      if (w !== lastWidth) {
        css.setProperty('--w', String(w));
        lastWidth = w;
      }

      const colors = colorsAt(p);
      const mood = moodAt(p);
      css.setProperty('--sky-top', colors.skyTop);
      css.setProperty('--sky-low', colors.skyLow);
      css.setProperty('--far', colors.far);
      css.setProperty('--haze', colors.haze);
      css.setProperty('--mid', colors.mid);
      css.setProperty('--ground', colors.ground);
      css.setProperty('--path', colors.path);
      css.setProperty('--fore', colors.fore);
      css.setProperty('--fog', mood.fog.toFixed(3));
      css.setProperty('--gold', mood.gold.toFixed(3));
      css.setProperty('--dusk', mood.dusk.toFixed(3));
      css.setProperty('--sun', mood.sun.visible.toFixed(3));

      // The animals take on the evening light in two gentle steps (not every frame).
      const light = mood.dusk > 0.75 ? 'night' : mood.dusk > 0.3 ? 'dusk' : mood.gold > 0.5 ? 'gold' : 'day';
      if (light !== lastLight) {
        stage.dataset.light = light;
        lastLight = light;
      }

      const cam = p * WORLD_WIDTHS * w;
      const move = (el: HTMLElement | null, k: number) => {
        if (el) el.style.transform = `translate3d(${(-cam * k).toFixed(1)}px, 0, 0)`;
      };
      move(worldRef.current, 1);
      move(hazeRef.current, DEPTH.haze);
      move(farRef.current, DEPTH.far);
      move(midRef.current, DEPTH.mid);
      move(foreRef.current, DEPTH.fore);
      if (sunRef.current) sunRef.current.style.transform = `translate3d(${(mood.sun.x * w).toFixed(1)}px, ${(mood.sun.y * h).toFixed(1)}px, 0)`;

      // The title frame fades as the walk begins.
      if (titleRef.current) {
        const t = reducedMotion ? (p === 0 ? 1 : 0) : 1 - smooth(0.012, 0.06, raw);
        titleRef.current.style.opacity = t.toFixed(3);
        titleRef.current.style.visibility = t < 0.02 ? 'hidden' : '';
      }
      stage.classList.toggle('is-walking', raw > 0.012);
      if (pawRef.current) pawRef.current.style.left = `${(signPosition(raw) * 100).toFixed(2)}%`;

      // Animals step out of the grass as the walker nears them.
      for (const el of critters) {
        const d = Math.abs(Number(el.dataset.at) - p);
        el.toggleAttribute('data-near', d < 0.1);
        el.toggleAttribute('data-here', d < 0.04);
      }

      const { index } = nearestStop(raw);
      if (index !== lastStop) {
        if (reducedMotion && lastStop !== -1) stage.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
        lastStop = index;
        const stop = STOPS[index];
        if (stop) {
          setCurrent(stop.id);
          // Arriving at a milestone opens its speech bubble.
          setOpen(stop.id === 'start' ? null : stop.id);
          if (stop.id === 'owl') triggerAmbience('owl');
        }
      }

      // Birdsong fades into crickets; the creek is loudest by the bridge.
      const params: Record<keyof typeof sound, number> = { dusk: mood.dusk, stream: mood.stream };
      (Object.keys(params) as (keyof typeof sound)[]).forEach((k) => {
        if (Math.abs(params[k] - sound[k]) > 0.03) {
          sound[k] = params[k];
          setAmbienceParam(k, params[k]);
        }
      });
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    shell.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      shell.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      setAmbienceParam('dusk', 0);
      setAmbienceParam('stream', 0.35);
    };
  }, [reducedMotion, narrow]);

  // The fairy hops from animal to animal as the walk reaches each one.
  useEffect(() => {
    if (!perchReady.current) return;
    if (current === 'start') void fairy.perch('[data-fairy-perch="chapter"]', 'top-right');
    else void fairy.perch(`[data-forest-perch="${current}"]`, 'top-right');
  }, [current]);

  /* ---------- walking ---------- */

  const walkTo = useCallback(
    (at: number): Promise<void> => {
      const shell = shellRef.current;
      if (!shell) return Promise.resolve();
      const top = at * (shell.scrollHeight - shell.clientHeight);
      if (Math.abs(shell.scrollTop - top) < 4) return Promise.resolve();
      shell.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      return new Promise((resolve) => {
        const started = performance.now();
        const check = () => {
          if (Math.abs(shell.scrollTop - top) < 3 || performance.now() - started > 2600) resolve();
          else requestAnimationFrame(check);
        };
        requestAnimationFrame(check);
      });
    },
    [reducedMotion],
  );

  const facts = useMemo(() => {
    const own = about.funFacts.filter((f) => !f.todo).map((f) => f.text);
    return own.length > 0 ? own : journey.hedgehog.fallback;
  }, []);
  const extras = extraMilestones.filter((m) => !m.todo);

  const toggle = (id: CritterId) => setOpen((o) => (o === id ? null : id));

  const pressCritter = async (id: CritterId, at: number) => {
    if (id === 'hedgehog') {
      if (open === 'hedgehog') setFact((n) => (n + 1) % facts.length);
      setHedgehogPeek(true);
      setOpen('hedgehog');
      playSfx('chime');
      void fairy.perch('[data-forest-perch="hedgehog"]', 'top-right');
      return;
    }
    if (id === 'squirrel') {
      if (!acorn) {
        setAcorn(true);
        findKeepsake('acorn');
        playSfx('sparkle');
      }
      setOpen('squirrel');
      void fairy.perch('[data-forest-perch="squirrel"]', 'top-right');
      return;
    }
    if (id === 'raccoon') {
      setOpen('raccoon');
      void fairy.perch('[data-forest-perch="raccoon"]', 'top-right');
      return;
    }
    if (current === id) {
      toggle(id);
      return;
    }
    await walkTo(at);
    if (!reducedMotion) await wait(60);
    setOpen(id);
  };

  /* ---------- what each animal says ---------- */

  const ssc = education.find((e) => e.id === 'ssc');
  const hsc = education.find((e) => e.id === 'hsc');
  const btech = education.find((e) => e.id === 'btech');
  const intern = experience[0];

  const bubbles: Readonly<Record<CritterId, ReactNode>> = {
    rabbit: ssc && (
      <>
        <p className="bubble__kicker">{journey.kickers.rabbit}</p>
        <h2 className="bubble__title">{ssc.qualification}</h2>
        <p>{ssc.institution}</p>
        <p className="bubble__meta">
          {ssc.location} · {ssc.period}
        </p>
      </>
    ),
    fawn: hsc && (
      <>
        <p className="bubble__kicker">{journey.kickers.fawn}</p>
        <h2 className="bubble__title">
          {hsc.qualification}
          {hsc.field ? `, ${hsc.field}` : ''}
        </h2>
        <p>{hsc.institution}</p>
        <p className="bubble__meta">
          {hsc.location} · {hsc.period}
        </p>
      </>
    ),
    owl: btech && (
      <>
        <p className="bubble__kicker">{journey.kickers.owl}</p>
        <h2 className="bubble__title">
          {btech.qualification}
          {btech.field ? `, ${btech.field}` : ''}
        </h2>
        <p>{btech.institution}</p>
        <p className="bubble__meta">
          {btech.location} · {btech.period}
        </p>
        {btech.detail && <p className="bubble__badge">{btech.detail}</p>}
      </>
    ),
    fox: intern && (
      <>
        <p className="bubble__kicker">{journey.kickers.fox}</p>
        <h2 className="bubble__title">{intern.role}</h2>
        <p>
          {intern.organization}, {intern.location}
        </p>
        <p className="bubble__meta">{intern.period}</p>
        <ul className="bubble__list">
          {intern.highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="bubble__links">
          {intern.link?.url && (
            <a href={intern.link.url} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={15} />
              {intern.link.label}
            </a>
          )}
          <a href={hrefs.chapter('pirate')}>
            <Icon name="arrow-right" size={15} />
            {journey.intern.voyage}
          </a>
        </p>
      </>
    ),
    bear: (
      <>
        <p className="bubble__kicker">{journey.kickers.bear}</p>
        <p className="bubble__lead">{about.lookingFor.text}</p>
        <p className="bubble__links">
          <a href={hrefs.chapter('pirate')}>
            <Icon name="arrow-right" size={15} />
            {journey.next.projects}
          </a>
          <a href={hrefs.chapter('contact')}>
            <Icon name="mail" size={15} />
            {journey.next.contact}
          </a>
        </p>
      </>
    ),
    squirrel: (
      <>
        <p className="bubble__kicker">{journey.squirrel.kicker}</p>
        <p>{journey.squirrel.line}</p>
      </>
    ),
    hedgehog: (
      <>
        <p className="bubble__kicker">{journey.hedgehog.kicker}</p>
        <p aria-live="polite">{facts[fact % facts.length]}</p>
        {facts.length > 1 && <p className="bubble__meta">{journey.hedgehog.more}</p>}
      </>
    ),
    raccoon: (
      <>
        <p className="bubble__kicker">{journey.raccoon.kicker}</p>
        {extras.length > 0 ? (
          <ul className="bubble__list">
            {extras.map((m) => (
              <li key={m.text}>{m.text}</li>
            ))}
          </ul>
        ) : (
          <p>{journey.raccoon.empty}</p>
        )}
      </>
    ),
  };

  const art: Readonly<Record<CritterId, ReactNode>> = {
    rabbit: <Rabbit />,
    fawn: <Fawn />,
    owl: <Owl />,
    fox: <Fox />,
    bear: <Bear />,
    squirrel: <SquirrelTree golden={acorn} />,
    hedgehog: <Hedgehog peek={hedgehogPeek || open === 'hedgehog'} />,
    raccoon: <RaccoonLog up={open === 'raccoon'} />,
  };

  const labels: Readonly<Record<CritterId, string>> = {
    rabbit: `${journey.animals.rabbit}: ${ssc?.qualification ?? ''}, ${ssc?.period ?? ''}`,
    fawn: `${journey.animals.fawn}: ${hsc?.qualification ?? ''}, ${hsc?.period ?? ''}`,
    owl: `${journey.animals.owl}: ${btech?.qualification ?? ''} ${btech?.field ?? ''}, ${btech?.period ?? ''}`,
    fox: `${journey.animals.fox}: ${intern?.role ?? ''}, ${intern?.organization ?? ''}`,
    bear: `${journey.animals.bear}: ${journey.kickers.bear}`,
    squirrel: journey.squirrel.label,
    hedgehog: journey.hedgehog.label,
    raccoon: journey.raccoon.label,
  };

  /** World x of something beside the walker at progress `at` (in screen widths). */
  const worldX = (at: number, offset: number = along) => at * WORLD_WIDTHS + offset;

  const critter = (id: CritterId, at: number, offset: number = along) => {
    const isOpen = open === id;
    const bubbleId = `bubble-${id}`;
    return (
      <div
        key={id}
        className={`critter critter--${id} ${isOpen ? 'is-open' : ''}`}
        data-at={at}
        style={{ '--x': worldX(at, offset), '--size': CRITTER_SIZE[id] } as CSSProperties}
      >
        <button
          type="button"
          className="critter__button"
          aria-label={labels[id]}
          aria-expanded={isOpen}
          aria-controls={bubbleId}
          onClick={() => void pressCritter(id, at)}
          onFocus={() => void walkTo(at)}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse' && ANIMAL_STOPS.some((s) => s.id === id)) setOpen(id);
          }}
        >
          {art[id]}
        </button>
        <div id={bubbleId} className="bubble" role="group" aria-label={labels[id]} inert={!isOpen}>
          <div className="bubble__body">{bubbles[id]}</div>
        </div>
      </div>
    );
  };

  const meta = chapters.forest;
  const clumps = useMemo(() => clumpPositions(narrow, WORLD_WIDTHS * DEPTH.fore + 1.4), [narrow]);
  const animalName = (id: StopId) => (id === 'start' ? journey.signs.start : journey.animals[id]);

  return (
    <div
      ref={rootRef}
      className={`woods ${reducedMotion ? 'woods--calm' : ''} ${narrow ? 'woods--narrow' : ''}`}
      style={{ '--along': along, '--world-widths': WORLD_WIDTHS, '--ground-start': GROUND_START } as CSSProperties}
    >
      <div ref={stageRef} className="woods__stage" role="region" aria-label={journey.stage} data-light="day">
        {/* title frame at the trailhead */}
        <header ref={titleRef} className="woods__title">
          <div className="title-frame">
            <p className="title-frame__ribbon">
              <span>
                {book.chapterDoor.chapterWord} {meta.number}
              </span>
            </p>
            <h1 className="title-frame__title" data-chapter-heading tabIndex={-1}>
              {meta.label}
            </h1>
            <span className="title-frame__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" />
          </div>
          <p className="woods__hint">
            {journey.scrollHint}
            <span aria-hidden="true" className="woods__hint-arrow">
              ↓
            </span>
          </p>
        </header>

        {/* sky */}
        <div className="woods__sky" aria-hidden="true">
          <div className="woods__moon" />
          <div ref={sunRef} className="woods__sun" />
          <div className="woods__clouds">
            <span className="woods__cloud woods__cloud--1">
              <Cloud />
            </span>
            <span className="woods__cloud woods__cloud--2">
              <Cloud />
            </span>
            {!narrow && (
              <span className="woods__cloud woods__cloud--3">
                <Cloud />
              </span>
            )}
          </div>
          <div className="woods__stars" />
        </div>

        {/* distant hills of pines, then the middle trees (silhouettes tinted by the time of day) */}
        <div ref={hazeRef} className="woods__layer woods__layer--haze" aria-hidden="true">
          <div className="woods__trees" style={maskStyle(MASKS.haze)} />
        </div>
        <div ref={farRef} className="woods__layer woods__layer--far" aria-hidden="true">
          <div className="woods__trees" style={maskStyle(MASKS.far)} />
        </div>
        <div className="woods__band" aria-hidden="true" />
        <div ref={midRef} className="woods__layer woods__layer--mid" aria-hidden="true">
          <div className="woods__trees" style={maskStyle(MASKS.mid)} />
        </div>

        {/* the path and everything that stands along it */}
        <div ref={worldRef} className="woods__world">
          <div className="woods__ground" aria-hidden="true">
            <Ground />
          </div>
          <div className="woods__bridge" style={{ '--x': worldX(CREEK, along) } as CSSProperties} aria-hidden="true">
            <Bridge />
          </div>
          <div className="landmark landmark--treehouse" style={{ '--x': worldX(0.74, along + (narrow ? 0.2 : 0.17)) } as CSSProperties} aria-hidden="true">
            <Treehouse />
          </div>
          <div className="landmark landmark--oak" style={{ '--x': worldX(1, along + 0.02) } as CSSProperties} aria-hidden="true">
            <BigOak />
          </div>

          {/* in walking order, so Tab follows the path */}
          {[...ANIMAL_STOPS, ...BONUSES]
            .sort((x, y) => x.at - y.at)
            .map((s) => critter(s.id, s.at, s.id === 'squirrel' ? (narrow ? 0.62 : 0.5) : along))}
        </div>

        {/* flowers and grass in front of the path */}
        <div ref={foreRef} className="woods__fore" aria-hidden="true">
          {clumps.map((c) => (
            <span key={c.x} className={`clump clump--${c.kind}`} style={{ '--x': c.x, '--s': c.size } as CSSProperties}>
              <FlowerClump kind={c.kind} />
            </span>
          ))}
          <div className="woods__grass" style={maskStyle(MASKS.grass)} />
        </div>

        {/* light and little life */}
        <div className="woods__rays" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="woods__mist" aria-hidden="true" />
        {!reducedMotion && (
          <div className="woods__life" aria-hidden="true">
            <span className="butterfly butterfly--1">
              <Butterfly hue="#e7a0a8" />
            </span>
            <span className="butterfly butterfly--2">
              <Butterfly hue="#9c8ac7" />
            </span>
            {!narrow && (
              <span className="butterfly butterfly--3">
                <Butterfly hue="#f2c879" />
              </span>
            )}
          </div>
        )}
        <div className="woods__fireflies" aria-hidden="true">
          {FIREFLIES.slice(0, narrow ? 10 : 18).map((ff, i) => (
            <span key={i} style={{ left: `${ff.x}%`, top: `${ff.y}%`, '--d': `${ff.d}s`, '--s': `${ff.s}s` } as CSSProperties} />
          ))}
        </div>

        {/* leaves swirl and clear as the chapter opens */}
        {!reducedMotion && (
          <div className="woods__leaves" aria-hidden="true">
            {LEAVES.map((l, i) => (
              <span key={i} style={{ '--dx': `${l.dx}vw`, '--dy': `${l.dy}vh`, '--r': `${l.r}deg`, '--d': `${l.d}s` } as CSSProperties}>
                <Leaf color={l.c} />
              </span>
            ))}
          </div>
        )}

        {/* trail signs: a little timeline to walk to any milestone */}
        <nav className="trail-signs" aria-label={journey.trail.label}>
          <div className="trail-signs__track">
            <span className="trail-signs__line" aria-hidden="true" />
            <span ref={pawRef} className="trail-signs__paw" aria-hidden="true" />
            <ol>
              {STOPS.map((s, i) => (
                <li key={s.id} style={{ '--at': i / (STOPS.length - 1) } as CSSProperties}>
                  <button
                    type="button"
                    className="trail-signs__stop"
                    aria-label={`${journey.trail.walkTo} ${animalName(s.id)}${s.id === 'start' ? '' : `: ${journey.kickers[s.id as AnimalId]}`}`}
                    aria-current={current === s.id ? 'step' : undefined}
                    onClick={() => void walkTo(s.at)}
                  >
                    <span aria-hidden="true">{journey.signs[s.id]}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>
    </div>
  );
}
