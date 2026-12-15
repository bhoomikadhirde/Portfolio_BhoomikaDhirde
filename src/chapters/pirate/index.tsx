import { useCallback, useEffect, useRef, useState, type CSSProperties, type JSX } from 'react';
import type { ProjectId } from '../../data/types';
import { book, chapters, identity, projectById, voyage } from '../../data/content';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, setAmbienceParam, triggerAmbience } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';
import { Icon } from '../../components/Icon';

import {
  AtelierIsle,
  Chest,
  Clam,
  HarbourDock,
  HospitalIsle,
  Jellyfish,
  LibraryIsle,
  LighthouseIsle,
  MarketIsle,
  RivalShip,
  SerpentIsle,
  SkywingIsle,
  SunkenRuin,
} from './art/Islands';
import { CaveFrame, CLOUD_PERIOD_VW, CloudStrip, FarShore, Gulls, Stars, WAVE_PERIOD_VW, WaveStrip } from './art/Scenery';
import { Ship } from './art/Ship';
import { MapCard } from './MapCard';
import { Helm, MiniMap } from './Navigation';
import {
  calmProgress,
  clamp,
  colorsAt,
  ISLAND_STOPS,
  mapShipAt,
  moodAt,
  nearestStop,
  STOPS,
  waterlineAt,
  WORLD_WIDTHS,
  type StopId,
} from './voyage';
import './pirate.css';
import { findKeepsake } from '../../lib/keepsakes';

const PIRATA_ONE = 'https://fonts.googleapis.com/css2?family=Pirata+One&display=swap';

/** Where the ship and the islands sit across the screen (fractions of its width). */
const LAYOUT = {
  wide: { ship: 0.3, isle: 0.66 },
  narrow: { ship: 0.27, isle: 0.73 },
} as const;

const ISLAND_ART: Readonly<Record<ProjectId, () => JSX.Element>> = {
  'heaven-fashion': MarketIsle,
  'hospital-management': HospitalIsle,
  'rag-chatbot': LibraryIsle,
  'flappy-bird': SkywingIsle,
  'glaucoma-detection': SunkenRuin,
  'snake-game': SerpentIsle,
  'doc-saab': LighthouseIsle,
  'bespoke-atelier': AtelierIsle,
};

/** The rival ship shows up once, between the market and the library. */
const RIVAL_AT = 0.245;
const GLAUCOMA_AT = ISLAND_STOPS.find((s) => s.id === 'glaucoma-detection')?.at ?? 0.53;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type RivalState = 'idle' | 'fired' | 'gone';

export default function PirateChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);
  const layout = narrow ? LAYOUT.narrow : LAYOUT.wide;

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement | null>(null);
  const seaRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const waveBackRef = useRef<HTMLDivElement>(null);
  const waveMidRef = useRef<HTMLDivElement>(null);
  const waveFrontRef = useRef<HTMLDivElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const mapShipRef = useRef<SVGGElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const needleRef = useRef<SVGGElement>(null);

  const [current, setCurrent] = useState<StopId>('harbor');
  const [card, setCard] = useState<ProjectId | null>(null);
  const [anchored, setAnchored] = useState(false);
  const [mapOpen, setMapOpen] = useState(!narrow);
  const [rival, setRival] = useState<RivalState>('idle');
  const [clamOpen, setClamOpen] = useState(false);
  const [chestOpen, setChestOpen] = useState(false);

  // Arriving in the cave opens the chest (state adjusted during render, not in an effect).
  if (current === 'cave' && !chestOpen) setChestOpen(true);

  useEffect(() => {
    void ensureFontCss(PIRATA_ONE);
    // The title scroll unrolls as the chapter opens.
    const timer = window.setTimeout(() => playSfx('parchment'), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (chestOpen) playSfx('collect');
  }, [chestOpen]);

  /* ---------- the voyage: everything follows the scroll position ---------- */

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const shell = root?.closest<HTMLElement>('.chapter-shell') ?? null;
    if (!root || !stage || !shell) return undefined;
    shellRef.current = shell;

    const islands = [...stage.querySelectorAll<HTMLElement>('[data-at]')];
    const sound = { underwater: -1, storm: -1, cave: -1, night: -1 };
    let raf = 0;
    let lastStop = -1;
    let lastWidth = -1;
    let lastHeight = -1;
    let thundered = false;

    const update = () => {
      raf = 0;
      const max = shell.scrollHeight - shell.clientHeight;
      const raw = max > 0 ? clamp(shell.scrollTop / max) : 0;
      // Reduced motion: no continuous pan; the scene settles on the nearest stop.
      const p = reducedMotion ? calmProgress(raw) : raw;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const css = stage.style;

      if (w !== lastWidth || h !== lastHeight) {
        css.setProperty('--w', String(w));
        css.setProperty('--h', String(h));
        lastWidth = w;
        lastHeight = h;
      }

      const colors = colorsAt(p);
      const mood = moodAt(p);
      css.setProperty('--sky-top', colors.skyTop);
      css.setProperty('--sky-low', colors.skyLow);
      css.setProperty('--sea-top', colors.seaTop);
      css.setProperty('--sea-deep', colors.seaDeep);
      css.setProperty('--cloud', colors.cloud);
      css.setProperty('--fog', mood.fog.toFixed(3));
      css.setProperty('--day', mood.day.toFixed(3));
      css.setProperty('--under', mood.under.toFixed(3));
      css.setProperty('--night', mood.night.toFixed(3));
      css.setProperty('--storm', mood.storm.toFixed(3));
      css.setProperty('--cave', mood.cave.toFixed(3));
      css.setProperty('--sun', mood.sun.visible.toFixed(3));
      stage.classList.toggle('is-sailing', raw > 0.015);

      const wl = waterlineAt(mood.under, narrow) * h;
      const cam = p * WORLD_WIDTHS * w;
      const wrap = (x: number, period: number) => -(x % period);

      if (seaRef.current) seaRef.current.style.transform = `translate3d(0, ${wl}px, 0)`;
      if (frontRef.current) frontRef.current.style.transform = `translate3d(0, ${wl}px, 0)`;
      if (worldRef.current) worldRef.current.style.transform = `translate3d(${-cam}px, ${wl}px, 0)`;
      if (farRef.current) farRef.current.style.transform = `translate3d(${-cam * 0.3}px, ${wl}px, 0)`;
      if (cloudRef.current) cloudRef.current.style.transform = `translate3d(${wrap(cam * 0.12, (w * CLOUD_PERIOD_VW) / 100)}px, 0, 0)`;
      const wavePeriod = (w * WAVE_PERIOD_VW) / 100;
      for (const [el, k] of [
        [waveBackRef.current, 0.8],
        [waveMidRef.current, 1],
        [waveFrontRef.current, 1.25],
      ] as const) {
        if (el) el.style.transform = `translate3d(${wrap(cam * k, wavePeriod)}px, 0, 0)`;
      }

      // The ship rides the waterline along a gently curving course.
      const course = Math.sin(p * Math.PI * 7) * h * 0.012;
      const tilt = Math.cos(p * Math.PI * 7) * 2.2;
      if (shipRef.current) shipRef.current.style.transform = `translate3d(-50%, ${wl + course}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      if (sunRef.current) sunRef.current.style.transform = `translate3d(${mood.sun.x * w}px, ${mood.sun.y * h}px, 0)`;

      // Map ship, compass needle and progress ring.
      const onMap = mapShipAt(p);
      mapShipRef.current?.setAttribute('transform', `translate(${onMap.x.toFixed(1)} ${onMap.y.toFixed(1)})`);
      needleRef.current?.setAttribute('transform', `rotate(${(onMap.angle + 90).toFixed(1)} 30 30)`);
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 - raw * 100);

      // Islands rise out of the fog as the ship nears them.
      for (const el of islands) {
        const d = Math.abs(Number(el.dataset.at) - p);
        // Data attributes, not classes: React re-renders the class list of some of these.
        el.toggleAttribute('data-near', d < 0.06);
        el.toggleAttribute('data-here', d < 0.025);
      }

      const { index } = nearestStop(raw);
      if (index !== lastStop) {
        if (reducedMotion && lastStop !== -1) stage.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
        lastStop = index;
        const stop = STOPS[index];
        if (stop) setCurrent(stop.id);
      }

      // Soundscape follows the scene; thunder rolls once as the storm peaks (no flashes).
      const params: Record<keyof typeof sound, number> = { underwater: mood.under, storm: mood.storm, cave: mood.cave, night: mood.night };
      (Object.keys(params) as (keyof typeof sound)[]).forEach((k) => {
        if (Math.abs(params[k] - sound[k]) > 0.03 || (params[k] === 0 && sound[k] !== 0)) {
          sound[k] = params[k];
          setAmbienceParam(k, params[k]);
        }
      });
      if (mood.storm > 0.7 && !thundered) {
        thundered = true;
        triggerAmbience('thunder');
      }
      if (mood.storm < 0.1) thundered = false;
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
      (Object.keys(sound) as (keyof typeof sound)[]).forEach((k) => setAmbienceParam(k, 0));
    };
  }, [reducedMotion, narrow]);

  // While a map card is open the voyage behind it stays still.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return undefined;
    shell.classList.toggle('is-held', card !== null);
    return () => shell.classList.remove('is-held');
  }, [card]);

  /* ---------- sailing ---------- */

  const sailTo = useCallback(
    (id: StopId): Promise<void> => {
      const shell = shellRef.current;
      const stop = STOPS.find((s) => s.id === id);
      if (!shell || !stop) return Promise.resolve();
      const top = stop.at * (shell.scrollHeight - shell.clientHeight);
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

  const openIsland = async (id: ProjectId) => {
    await sailTo(id);
    if (!reducedMotion) {
      setAnchored(true);
      triggerAmbience('anchor');
      await wait(650);
    }
    setCard(id);
  };

  const closeCard = () => {
    setCard(null);
    setAnchored(false);
  };

  const fireCannon = () => {
    if (rival !== 'idle') return;
    setRival('fired');
    triggerAmbience('cannon');
    window.setTimeout(() => setRival('gone'), 4200);
  };

  const openClam = () => {
    if (clamOpen) return;
    setClamOpen(true);
    findKeepsake('pearl');
    playSfx('sparkle');
  };

  const meta = chapters.pirate;
  const cardProject = card ? projectById[card] : null;
  const style = {
    '--ship-at': layout.ship,
    '--isle-at': layout.isle,
    '--world-widths': WORLD_WIDTHS,
  } as CSSProperties;

  /** World x of something alongside the ship at progress `at` (in screen widths). */
  const worldX = (at: number, offset: number = layout.isle) => at * WORLD_WIDTHS + offset;

  return (
    <div ref={rootRef} className={`voyage ${reducedMotion ? 'voyage--calm' : ''} ${narrow ? 'voyage--narrow' : ''}`} style={style}>
      <div ref={stageRef} className="voyage__stage" aria-label={voyage.stage} role="region">
        {/* sky */}
        <div className="voyage__sky" aria-hidden="true">
          <Stars />
          <div className="voyage__moon" />
          <div ref={sunRef} className="voyage__sun" />
          <div ref={cloudRef} className="voyage__clouds">
            <CloudStrip />
          </div>
          {!narrow && <Gulls />}
        </div>

        {/* horizon */}
        <div ref={farRef} className="voyage__far" aria-hidden="true">
          <FarShore />
        </div>

        {/* the sea: body, back waves, deep light (moves with the waterline) */}
        <div ref={seaRef} className="voyage__sea" aria-hidden="true">
          <div className="voyage__sea-body" />
          <div className="voyage__rays">
            <span />
            <span />
            <span />
            <span />
          </div>
          {!narrow && !reducedMotion && (
            <div className="voyage__bubbles">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} />
              ))}
            </div>
          )}
          <div className="voyage__fogbank" />
          <div className="wave-layer wave-layer--back" ref={waveBackRef}>
            <WaveStrip amplitude={10} className="wave-strip--back" />
          </div>
          <div className="wave-layer wave-layer--mid" ref={waveMidRef}>
            <WaveStrip amplitude={12} className="wave-strip--mid" />
          </div>
        </div>

        {/* the world: everything that passes by, positioned along the voyage */}
        <div ref={worldRef} className="voyage__world">
          <div className="voyage__dock" style={{ '--x': -0.04 } as CSSProperties} aria-hidden="true">
            <HarbourDock />
          </div>

          {ISLAND_STOPS.map((stop) => {
            const project = projectById[stop.id];
            const Art = ISLAND_ART[stop.id];
            const name = voyage.stops[stop.id];
            const sunken = stop.id === 'glaucoma-detection';
            return (
              <div
                key={stop.id}
                className={`isle isle--${stop.id} ${sunken ? 'isle--sunken' : ''}`}
                data-at={stop.at}
                style={{ '--x': worldX(stop.at) } as CSSProperties}
              >
                <button
                  type="button"
                  className="isle__button"
                  aria-label={`${project.name}, ${name}: ${voyage.openIsland}`}
                  onClick={() => void openIsland(stop.id)}
                  onFocus={() => void sailTo(stop.id)}
                >
                  <Art />
                  <span className="isle__sign">
                    <span className="isle__name">{project.name}</span>
                    <span className="isle__anchor">
                      <span aria-hidden="true">⚓</span> {voyage.dropAnchor}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}

          {/* deep-sea life around the sunken ruin */}
          <div className="voyage__deep" aria-hidden="true">
            <div className="jelly" style={{ '--x': worldX(GLAUCOMA_AT, layout.isle - 0.42), '--y': 0.2 } as CSSProperties}>
              <Jellyfish />
            </div>
            <div className="jelly jelly--2" style={{ '--x': worldX(GLAUCOMA_AT, layout.isle + 0.3), '--y': 0.32 } as CSSProperties}>
              <Jellyfish hue="#9fd8f0" />
            </div>
            <div className="jelly jelly--3" style={{ '--x': worldX(GLAUCOMA_AT, layout.isle - 0.12), '--y': 0.12 } as CSSProperties}>
              <Jellyfish hue="#c9b6e4" />
            </div>
          </div>
          <div className="clam" style={{ '--x': worldX(GLAUCOMA_AT, layout.isle - 0.27) } as CSSProperties} data-at={GLAUCOMA_AT}>
            <button type="button" className="clam__button" aria-label={clamOpen ? voyage.clam.open : voyage.clam.closed} onClick={openClam}>
              <Clam open={clamOpen} />
            </button>
          </div>

          {/* the rival ship, once */}
          <div className={`rival rival--${rival}`} style={{ '--x': worldX(RIVAL_AT, layout.isle + 0.08) } as CSSProperties} data-at={RIVAL_AT}>
            <button type="button" className="rival__button" aria-label={voyage.rival.label} onClick={fireCannon} disabled={rival !== 'idle'}>
              <RivalShip />
              <span className="rival__splash" aria-hidden="true" />
            </button>
          </div>

          {/* the treasure cave */}
          <div className="chest" style={{ '--x': worldX(1) } as CSSProperties} data-at={1}>
            <button
              type="button"
              className="chest__button"
              aria-label={voyage.chest.open}
              aria-expanded={chestOpen}
              onClick={() => {
                setChestOpen(true);
                void sailTo('cave');
              }}
            >
              <Chest open={chestOpen} />
            </button>
          </div>
        </div>

        {/* the hero ship, with the fairy on the mast */}
        <div ref={shipRef} className={`voyage__ship ${anchored ? 'is-anchored' : ''} ${rival === 'fired' ? 'is-firing' : ''}`}>
          <div className="voyage__ship-bob">
            <Ship />
            <span className="voyage__smoke" aria-hidden="true" />
            <span className="voyage__anchor" aria-hidden="true">
              ⚓
            </span>
          </div>
        </div>

        {/* front waves and weather */}
        <div ref={frontRef} className="voyage__front" aria-hidden="true">
          <div className="wave-layer wave-layer--front" ref={waveFrontRef}>
            <WaveStrip amplitude={14} className="wave-strip--front" />
          </div>
        </div>
        <div className="voyage__storm" aria-hidden="true">
          <div className="voyage__rain" />
        </div>
        <div className="voyage__cave" aria-hidden="true">
          <div className="voyage__shaft" />
          <CaveFrame />
        </div>
        <div className="voyage__mist" aria-hidden="true" />

        {/* title scroll at the dawn harbour */}
        <header className="voyage__title">
          <div className="title-scroll">
            <p className="title-scroll__kicker">
              {book.chapterDoor.chapterWord} {meta.number}
            </p>
            <h1 className="title-scroll__title" data-chapter-heading tabIndex={-1}>
              {meta.label}
            </h1>
          </div>
          <p className="voyage__hint">
            {voyage.scrollHint}
            <span aria-hidden="true" className="voyage__hint-arrow">
              ↓
            </span>
          </p>
        </header>

        {/* treasure links once the chest is open */}
        <section className={`treasure ${chestOpen && current === 'cave' ? 'is-open' : ''}`} aria-hidden={!(chestOpen && current === 'cave')} inert={!(chestOpen && current === 'cave')}>
          <h2 className="treasure__title">{voyage.chest.title}</h2>
          <p className="treasure__note">{voyage.chest.note}</p>
          <ul className="treasure__links">
            <li>
              <a href={identity.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} />
                {voyage.chest.github}
              </a>
            </li>
            <li>
              <a href={hrefs.chapter('resume')}>
                <Icon name="book" size={18} />
                {voyage.chest.resume}
              </a>
            </li>
            <li>
              <a href={hrefs.chapter('contact')}>
                <Icon name="mail" size={18} />
                {voyage.chest.contact}
              </a>
            </li>
          </ul>
        </section>

        <p className={`voyage__toast ${rival === 'fired' ? 'is-shown' : ''}`} role="status">
          {rival === 'fired' ? voyage.rival.line : ''}
        </p>

        <MiniMap
          current={current}
          open={mapOpen}
          onToggle={() => setMapOpen((o) => !o)}
          onSail={(id) => {
            // On a phone the open map covers the scene: fold it away once a course is set.
            if (narrow) setMapOpen(false);
            void sailTo(id);
          }}
          shipRef={mapShipRef}
        />
        <Helm ringRef={ringRef} needleRef={needleRef} />
      </div>

      <MapCard project={cardProject} isle={card ? voyage.stops[card] : ''} onClose={closeCard} />
    </div>
  );
}
