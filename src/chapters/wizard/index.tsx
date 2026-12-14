import { useCallback, useEffect, useRef, useState, type CSSProperties, type JSX } from 'react';
import { book, chapters, study } from '../../data/content';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, triggerAmbience } from '../../components/Audio/audioManager';
import { fairy } from '../../components/Fairy/fairyController';
import { Icon } from '../../components/Icon';

import { Candle, EmberDragon, ForestStag, GoldenLynx, GothicWindow, OrbStool, SilverOwl } from './art/Hall';
import { PostOwl, PotionBottle, Wand } from './art/Props';
import { CauldronDock, DRAG_TYPE } from './CauldronDock';
import { PotionCard } from './PotionCard';
import { Spellbook } from './Spellbook';
import { ALL_POTIONS, brew, matchesQuest, POTIONS_BY_SCHOOL, SCHOOLS, usedInText, type Potion, type QuestId, type SchoolId } from './study';
import './wizard.css';
import { findKeepsake } from '../../lib/keepsakes';

const CREATURES: Readonly<Record<SchoolId, () => JSX.Element>> = {
  fire: EmberDragon,
  earth: ForestStag,
  sky: SilverOwl,
  gold: GoldenLynx,
};

/** Where the smoke creatures hover in the hall (percent of its width and height). */
const CREATURE_AT: Readonly<Record<'wide' | 'narrow', Readonly<Record<SchoolId, readonly [number, number]>>>> = {
  wide: { fire: [25, 58], earth: [38, 45], sky: [62, 45], gold: [75, 58] },
  narrow: { fire: [25, 45], earth: [75, 45], sky: [25, 63], gold: [75, 63] },
};
/** Top of the crystal orb, where the smoke trails rise from. */
const ORB_TOP = { wide: [50, 66], narrow: [50, 75] } as const;

const QUESTS: readonly QuestId[] = ['all', 'web', 'ai', 'data'];

/** Floating candles in the hall: they ignite left to right as the chapter opens. */
const CANDLES = Array.from({ length: 16 }, (_, i) => ({
  x: 4 + i * 6.1 + ((i * 37) % 5),
  y: 4 + ((i * 53) % 22),
  s: 0.75 + ((i * 29) % 6) / 10,
}));

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function WizardChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);
  const layout = narrow ? 'narrow' : 'wide';

  const rootRef = useRef<HTMLDivElement>(null);
  const perchReady = useRef(false);

  const [quest, setQuest] = useState<QuestId>('all');
  const [card, setCard] = useState<Potion | null>(null);
  const [ingredients, setIngredients] = useState<readonly Potion[]>([]);
  const [cauldronOpen, setCauldronOpen] = useState(false);
  const [active, setActive] = useState<SchoolId | 'hall' | 'owl'>('hall');
  const [lit, setLit] = useState<ReadonlySet<SchoolId>>(() => new Set());
  const [wandFound, setWandFound] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  // A shelf's candle lights the first time the visitor reaches it (adjusted during render).
  if (active !== 'hall' && active !== 'owl' && !lit.has(active)) setLit(new Set([...lit, active]));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      perchReady.current = true;
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  /* ---------- which part of the study is in view ---------- */

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const shell = root.closest<HTMLElement>('.chapter-shell');
    const parts = [...root.querySelectorAll<HTMLElement>('[data-part]')];
    const seen = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
        let best: HTMLElement | null = null;
        let ratio = 0;
        for (const el of parts) {
          const r = seen.get(el) ?? 0;
          if (r > ratio) {
            ratio = r;
            best = el;
          }
        }
        const part = best?.dataset.part;
        if (part === 'hall' || part === 'owl' || part === 'fire' || part === 'earth' || part === 'sky' || part === 'gold') setActive(part);
      },
      { root: shell, threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.8] },
    );
    parts.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  // The fairy flies to light each shelf's candle; back in the hall she sits by the title.
  useEffect(() => {
    if (!perchReady.current) return;
    if (active === 'hall') void fairy.perch('[data-fairy-perch="chapter"]', 'top-right');
    else void fairy.perch(`[data-study-perch="${active}"]`, 'top-right');
  }, [active]);

  useEffect(() => {
    if (lit.size > 0) triggerAmbience('chime');
  }, [lit]);

  /* ---------- actions ---------- */

  const goToShelf = useCallback(
    (id: SchoolId) => {
      const target = rootRef.current?.querySelector<HTMLElement>(`#shelf-${id}`);
      if (!target) return;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      window.setTimeout(() => target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }), reducedMotion ? 50 : 700);
    },
    [reducedMotion],
  );

  const pour = (potion: Potion) => {
    setIngredients((list) => {
      if (list.some((p) => p.skill.name === potion.skill.name)) return list;
      const next = list.length >= 2 ? [potion] : [...list, potion];
      const [a, b] = next;
      if (a && b && brew(a.skill.name, b.skill.name).length > 0) window.setTimeout(() => playSfx('sparkle'), 500);
      return next;
    });
    triggerAmbience('bubble');
    setCauldronOpen(true);
  };

  const pourFromCard = async (potion: Potion) => {
    setCard(null);
    if (!reducedMotion) await wait(180);
    pour(potion);
  };

  const findWand = () => {
    if (wandFound) return;
    setWandFound(true);
    findKeepsake('wand');
    playSfx('collect');
  };

  const meta = chapters.wizard;
  const [orbX, orbY] = ORB_TOP[layout];
  const inCauldron = (p: Potion) => ingredients.some((i) => i.skill.name === p.skill.name);

  const wand = (
    <div className={`wand ${wandFound ? 'is-found' : ''}`}>
      <button type="button" className="wand__button" aria-label={study.wand.label} aria-pressed={wandFound} onClick={findWand}>
        <Wand />
      </button>
      <p className="wand__note" role="status">
        {wandFound ? study.wand.found : ''}
      </p>
    </div>
  );

  return (
    <div ref={rootRef} className={`study ${reducedMotion ? 'study--calm' : ''} ${narrow ? 'study--narrow' : ''}`}>
      {/* ---------- the great hall ---------- */}
      <section className="hall" data-part="hall" aria-labelledby="study-title">
        <div className="hall__wall" aria-hidden="true" />
        <div className="hall__window hall__window--left" aria-hidden="true">
          <GothicWindow motif="tag" />
        </div>
        <div className="hall__window hall__window--right" aria-hidden="true">
          <GothicWindow motif="braces" />
        </div>
        <div className="hall__candles" aria-hidden="true">
          {CANDLES.slice(0, narrow ? 9 : 16).map((c, i) => (
            <span
              key={i}
              className="candle"
              style={{ '--x': `${narrow ? 6 + i * 10.6 : c.x}%`, '--y': `${c.y}%`, '--s': c.s, '--i': i } as CSSProperties}
            >
              <Candle />
            </span>
          ))}
        </div>

        <header className="hall__head">
          <p className="brass-plate">{study.plate}</p>
          <p className="hall__kicker">
            {book.chapterDoor.chapterWord} {meta.number}
          </p>
          <h1 id="study-title" className="hall__title" data-chapter-heading tabIndex={-1}>
            {meta.label}
          </h1>
          <span className="hall__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" />
        </header>

        {/* smoke rising from the orb into four creatures */}
        <svg className="hall__trails" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {SCHOOLS.map((s, i) => {
            const [x, y] = CREATURE_AT[layout][s.id];

            return (
              <path
                key={s.id}
                className={`trail trail--${s.id}`}
                pathLength={100}
                style={{ '--i': i } as CSSProperties}
                d={`M${orbX} ${orbY + 2} C${orbX + (x - orbX) * 0.1} ${orbY - 16} ${x + (orbX - x) * 0.35} ${y + 2} ${x} ${y - 2}`}
                stroke={s.glow}
              />
            );
          })}
        </svg>
        <div className="hall__orb" aria-hidden="true">
          <OrbStool />
        </div>

        <ul className="hall__creatures" aria-label={study.creatureHint}>
          {SCHOOLS.map((s) => {
            const Creature = CREATURES[s.id];
            const [x, y] = CREATURE_AT[layout][s.id];
            const school = study.schools[s.id];
            return (
              <li key={s.id} style={{ '--cx': `${x}%`, '--cy': `${y}%`, color: s.glow } as CSSProperties}>
                <button type="button" className="creature" aria-label={`${school.creature}, ${school.name}: ${school.covers}. ${study.goToShelf}`} onClick={() => goToShelf(s.id)}>
                  <Creature />
                  <span className="creature__name">{school.creature}</span>
                  <span className="creature__school">{school.covers}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="hall__hint">
          {study.scrollHint}
          <span aria-hidden="true" className="hall__hint-arrow">
            ↓
          </span>
        </p>
      </section>

      {/* ---------- the shelves ---------- */}
      <div className="library">
        <div className="quest" role="group" aria-labelledby="quest-title">
          <h2 id="quest-title" className="quest__title">
            {study.quest.title}
          </h2>
          <div className="quest__options">
            {QUESTS.map((q) => (
              <button key={q} type="button" className="quest__option" aria-pressed={quest === q} onClick={() => setQuest(q)}>
                {study.quest[q]}
              </button>
            ))}
          </div>
          <p className="quest__note">{study.quest.note}</p>
        </div>

        {SCHOOLS.map((s) => {
          const school = study.schools[s.id];
          const Creature = CREATURES[s.id];
          return (
            <section key={s.id} id={`shelf-${s.id}`} data-part={s.id} className={`shelf shelf--${s.id}`} aria-labelledby={`shelf-title-${s.id}`} style={{ '--glow': s.glow } as CSSProperties}>
              <header className="shelf__head">
                <span className={`shelf__candle candle ${lit.has(s.id) ? 'is-lit' : ''}`} aria-hidden="true">
                  <Candle />
                  <span className="shelf__perch" data-study-perch={s.id} />
                </span>
                <span className="shelf__emblem" aria-hidden="true" style={{ color: s.glow }}>
                  <Creature />
                </span>
                <div>
                  <h2 className="shelf__title" id={`shelf-title-${s.id}`} tabIndex={-1}>
                    {school.name}
                  </h2>
                  <p className="shelf__covers">
                    {school.creature} · {school.covers}
                  </p>
                </div>
              </header>
              <div className={`shelf__body ${s.id === 'fire' ? 'shelf__body--book' : ''}`}>
                <ul className="shelf__potions">
                  {POTIONS_BY_SCHOOL[s.id].map((p) => {
                    const glows = quest !== 'all' && matchesQuest(p, quest);
                    const dim = quest !== 'all' && !glows;
                    const count = p.skill.usedIn.length;
                    return (
                      <li key={p.skill.name} className={`potion ${glows ? 'is-glowing' : ''} ${dim ? 'is-dim' : ''} ${inCauldron(p) ? 'is-poured' : ''}`}>
                        <button
                          type="button"
                          className="potion__button"
                          draggable
                          aria-label={`${p.label}: ${p.skill.name}. ${usedInText(count)}.${glows ? ` ${study.quest[quest]}.` : ''}`}
                          onClick={() => setCard(p)}
                          onDragStart={(e) => {
                            e.dataTransfer.setData(DRAG_TYPE, p.skill.name);
                            e.dataTransfer.effectAllowed = 'copy';
                            setCauldronOpen(true);
                          }}
                        >
                          <span className="potion__bottle">
                            <PotionBottle shape={p.shape} hue={p.hue} />
                          </span>
                          <span className="potion__plank" aria-hidden="true" />
                          <span className="potion__tag" aria-hidden="true">
                            <span className="potion__name">{p.label}</span>
                            <span className="potion__skill">{p.skill.name}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {s.id === 'fire' && <Spellbook wand={wand} />}
              </div>
            </section>
          );
        })}
      </div>

      {/* ---------- owl post ---------- */}
      <section className="owl-post" data-part="owl" aria-labelledby="owl-post-title">
        <h2 id="owl-post-title" className="owl-post__title">
          {study.owl.title}
          <span className="owl-post__perch" data-study-perch="owl" />
        </h2>
        <div className="owl-post__scene">
          <div className="owl-post__window" aria-hidden="true">
            <span className="owl-post__moon" />
          </div>
          <button type="button" className="owl-post__owl" aria-expanded={letterOpen} aria-controls="owl-letter" aria-label={study.owl.label} onClick={() => {
            setLetterOpen((o) => !o);
            if (!letterOpen) playSfx('parchment');
          }}>
            <PostOwl />
            <span className="owl-post__cue" aria-hidden="true">
              {study.owl.cue}
            </span>
          </button>
          <div id="owl-letter" className={`letter ${letterOpen ? 'is-open' : ''}`} inert={!letterOpen}>
            <p className="letter__greeting">{study.owl.greeting}</p>
            <p>{study.owl.body}</p>
            <p className="letter__links">
              <a href={hrefs.chapter('resume')}>
                <Icon name="book" size={16} />
                {study.owl.resume}
              </a>
              <a href={hrefs.chapter('contact')}>
                <Icon name="mail" size={16} />
                {study.owl.contact}
              </a>
            </p>
            <p className="letter__sign">{study.owl.sign}</p>
          </div>
        </div>
      </section>

      {/* ink sparkles and a quick flutter of pages as the study opens */}
      {!reducedMotion && (
        <div className="study__flip" aria-hidden="true">
          <span />
          <span />
          <span />
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ '--a': `${i * 30}deg`, '--d': `${(i % 4) * 0.05}s` } as CSSProperties} />
          ))}
        </div>
      )}

      <CauldronDock
        ingredients={ingredients}
        open={cauldronOpen}
        onToggle={setCauldronOpen}
        onDropSkill={(name) => {
          const p = ALL_POTIONS.find((x) => x.skill.name === name);
          if (p) pour(p);
        }}
        onClear={() => setIngredients([])}
      />
      <PotionCard potion={card} inCauldron={card ? inCauldron(card) : false} onPour={(p) => void pourFromCard(p)} onClose={() => setCard(null)} />
    </div>
  );
}
