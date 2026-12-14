import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { beyondCode, chapters, garden } from '../../data/content';
import type { BeyondCodeItem } from '../../data/types';
import { hrefs } from '../../router/routes';
import { NARROW_QUERY, useMediaQuery, usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx, triggerAmbience } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';
import { fairy } from '../../components/Fairy/fairyController';
import { Icon } from '../../components/Icon';

import { StoneArch } from './art/Arch';
import { Bee, Birdbath, Butterfly, Daisy, GardenGate, Lily } from './art/Flowers';
import { BED_BLOOM, BED_ORDER, fill, flowerText, plantBeds, type BedId } from './beds';
import './garden.css';
import { findKeepsake } from '../../lib/keepsakes';

const FONTS = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=Playfair+Display:ital,wght@1,600;1,700&display=swap';

const BEDS = plantBeds();
const TOTAL = beyondCode.length;
const SILVER = { light: '#F4F6FA', deep: '#9AA6B8' } as const;

/** Falling wisteria and blush petals (not drawn in calm mode). */
const PETALS = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  d: 9 + ((i * 7) % 6),
  t: i * 0.35,
  s: 0.7 + ((i * 13) % 5) / 10,
  c: ['#B9A7E0', '#E8A0B4', '#D6CBF0', '#F6C4D2'][i % 4],
}));

type Part = 'arch' | 'garden' | 'gate';

interface Open {
  readonly id: string;
  readonly pinned: boolean;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function GardenChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery(NARROW_QUERY);

  const rootRef = useRef<HTMLDivElement>(null);
  const perchReady = useRef(false);
  const bloomedRef = useRef(new Set<string>());
  const wateringRef = useRef(new Set<string>());
  const wanted = useRef<Open | null>(null);
  const timers = useRef<number[]>([]);

  const [open, setOpen] = useState<Open | null>(null);
  const [bloomed, setBloomed] = useState<ReadonlySet<string>>(() => new Set());
  const [watering, setWatering] = useState<ReadonlySet<string>>(() => new Set());
  const [active, setActive] = useState<Part>('arch');
  const [lilyFound, setLilyFound] = useState(false);
  const [splash, setSplash] = useState(0);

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

  /* ---------- which part of the garden is in view ---------- */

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
        if (part === 'arch' || part === 'garden' || part === 'gate') setActive(part);
      },
      { root: shell, threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.8] },
    );
    parts.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  // By the arch the fairy sits on the sign; in the garden she rests on the birdbath; then by the gate.
  useEffect(() => {
    if (!perchReady.current) return;
    if (active === 'arch') void fairy.perch('[data-fairy-perch="chapter"]', 'top-right');
    else void fairy.perch(`[data-garden-perch="${active}"]`, 'top-right');
  }, [active]);

  /* ---------- blooming ---------- */

  const markBloomed = useCallback((id: string) => {
    bloomedRef.current.add(id);
    setBloomed(new Set(bloomedRef.current));
  }, []);

  /** The first time a flower opens, the fairy flies over and waters it, then it blooms with a soft bell. */
  const bloom = useCallback(
    async (id: string, el: HTMLElement | null) => {
      if (bloomedRef.current.has(id) || wateringRef.current.has(id)) return;
      if (reducedMotion || !el) {
        markBloomed(id);
        triggerAmbience('bloom');
        return;
      }
      wateringRef.current.add(id);
      setWatering(new Set(wateringRef.current));
      await Promise.race([fairy.flyTo(el, { placement: 'top-left', silent: true }), wait(1200)]);
      await wait(650);
      wateringRef.current.delete(id);
      setWatering(new Set(wateringRef.current));
      markBloomed(id);
      triggerAmbience('bloom');
      // Watering done, she moves off the flower so the label is free to read:
      // back to the birdbath if it is on screen, otherwise beside the flower's stem.
      const bath = rootRef.current?.querySelector('[data-garden-perch="garden"]')?.getBoundingClientRect();
      if (bath && bath.top > 60 && bath.bottom < window.innerHeight - 40) void fairy.perch('[data-garden-perch="garden"]', 'top-right');
      else void fairy.perch(el, 'right');
    },
    [markBloomed, reducedMotion],
  );

  const request = useCallback(
    async (id: string, pinned: boolean, el: HTMLElement | null) => {
      wanted.current = { id, pinned };
      if (!bloomedRef.current.has(id)) await bloom(id, el);
      const want = wanted.current;
      if (want?.id === id) setOpen(want);
    },
    [bloom],
  );

  const close = useCallback(() => {
    wanted.current = null;
    setOpen(null);
  }, []);

  const release = (id: string) => {
    if (wanted.current?.id === id && !wanted.current.pinned) wanted.current = null;
    setOpen((o) => (o && o.id === id && !o.pinned ? null : o));
  };

  const onFlowerClick = (id: string, el: HTMLElement) => {
    if (open?.id === id && open.pinned) close();
    else void request(id, true, el);
  };

  const onFlowerEnter = (e: PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.pointerType !== 'mouse') return;
    if (open?.pinned && open.id !== id) {
      void bloom(id, e.currentTarget);
      return;
    }
    void request(id, false, e.currentTarget);
  };

  const onFlowerLeave = (e: PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.pointerType === 'mouse') release(id);
  };

  const onFlowerKey = (e: KeyboardEvent<HTMLLIElement>, id: string) => {
    if (e.key !== 'Escape' || open?.id !== id) return;
    // Close the label without leaving the chapter.
    e.preventDefault();
    close();
    e.currentTarget.querySelector<HTMLButtonElement>('.flower__button')?.focus();
  };

  // A pinned label closes when the visitor taps elsewhere.
  useEffect(() => {
    if (!open?.pinned) return undefined;
    const onDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest(`[data-flower="${open.id}"]`)) close();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, close]);

  // Keep an open label on screen: nudge it sideways if it would spill past an edge.
  useLayoutEffect(() => {
    if (!open) return;
    const li = rootRef.current?.querySelector<HTMLElement>(`[data-flower="${open.id}"]`);
    const label = li?.querySelector<HTMLElement>('.flower__label');
    if (!li || !label) return;
    const box = li.getBoundingClientRect();
    const width = label.offsetWidth;
    const centre = box.left + box.width / 2;
    const margin = 10;
    let nudge = 0;
    if (centre - width / 2 < margin) nudge = margin - (centre - width / 2);
    else if (centre + width / 2 > window.innerWidth - margin) nudge = window.innerWidth - margin - (centre + width / 2);
    label.style.setProperty('--nudge', `${Math.round(nudge)}px`);
  }, [open]);

  const bloomAll = () => {
    const waiting = beyondCode.filter((item) => !bloomedRef.current.has(item.id));
    if (waiting.length === 0) return;
    triggerAmbience('bloom');
    fairy.burst();
    waiting.forEach((item, i) => {
      timers.current.push(window.setTimeout(() => markBloomed(item.id), reducedMotion ? 0 : 200 + i * 160));
    });
  };

  const splashBath = () => {
    setSplash((n) => n + 1);
    playSfx('sparkle');
  };

  const findLily = () => {
    if (lilyFound) return;
    setLilyFound(true);
    findKeepsake('lily');
    playSfx('collect');
  };

  const enterGarden = () => {
    const target = rootRef.current?.querySelector<HTMLElement>('#garden-beds');
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }), reducedMotion ? 50 : 700);
  };

  const meta = chapters.garden;
  const count = bloomed.size;

  const renderFlower = (item: BeyondCodeItem, bed: BedId, index: number) => {
    const text = flowerText(item);
    const isOpen = open?.id === item.id;
    const labelId = `flower-${item.id}`;
    const daisy = bed === 'hobbies';
    const classes = [
      'flower',
      daisy ? 'flower--daisy' : 'flower--lily',
      bloomed.has(item.id) ? 'is-bloomed' : '',
      watering.has(item.id) ? 'is-watering' : '',
      isOpen ? 'is-open' : '',
      text.budding ? 'is-budding' : '',
    ].join(' ');
    return (
      <li key={item.id} className={classes} data-flower={item.id} style={{ '--i': index } as CSSProperties} onKeyDown={(e) => onFlowerKey(e, item.id)}>
        <button
          type="button"
          className="flower__button"
          aria-expanded={isOpen}
          aria-controls={labelId}
          aria-label={fill(garden.flowerLabel, { kind: garden.kinds[item.kind], title: text.title })}
          onClick={(e) => onFlowerClick(item.id, e.currentTarget)}
          onPointerEnter={(e) => onFlowerEnter(e, item.id)}
          onPointerLeave={(e) => onFlowerLeave(e, item.id)}
        >
          {daisy ? <Daisy bloom={BED_BLOOM[bed]} /> : <Lily bloom={BED_BLOOM[bed]} />}
        </button>
        <span className="flower__drops" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((d) => (
            <i key={d} style={{ '--d': d } as CSSProperties} />
          ))}
        </span>
        <div className="flower__label" id={labelId}>
          <p className="flower__kicker">{text.kicker}</p>
          <p className="flower__title">{text.title}</p>
          <p className="flower__detail">{text.detail}</p>
          {item.link?.url ? (
            <a className="flower__link" href={item.link.url} target="_blank" rel="noopener noreferrer">
              {item.link.label}
              <Icon name="external" size={14} />
            </a>
          ) : null}
        </div>
      </li>
    );
  };

  return (
    <div ref={rootRef} className={`garden ${reducedMotion ? 'garden--calm' : ''} ${narrow ? 'garden--narrow' : ''}`}>
      {/* ---------- the wisteria arch ---------- */}
      <section className="arch-scene" data-part="arch" aria-labelledby="garden-title">
        <div className="arch-scene__beyond" aria-hidden="true">
          <span className="arch-scene__sun" />
          <span className="arch-scene__bloom arch-scene__bloom--a" />
          <span className="arch-scene__bloom arch-scene__bloom--b" />
          <span className="arch-scene__bloom arch-scene__bloom--c" />
          <span className="arch-scene__lawn" />
        </div>
        <div className="sunbeams" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="arch-scene__hedge arch-scene__hedge--left" aria-hidden="true" />
        <div className="arch-scene__hedge arch-scene__hedge--right" aria-hidden="true" />

        <div className="arch-scene__arch">
          <header className="arch-sign">
            <p className="arch-sign__kicker">{`Chapter ${meta.number}`}</p>
            <h1 id="garden-title" className="arch-sign__title" data-chapter-heading tabIndex={-1}>
              {meta.label}
            </h1>
            <span className="arch-sign__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" />
          </header>
          <div className={`silver-lily ${lilyFound ? 'is-found' : ''}`}>
            <button type="button" className="silver-lily__button" aria-label={garden.silverLily.label} aria-pressed={lilyFound} onClick={findLily}>
              <Lily bloom={SILVER} className="is-open-static" />
            </button>
            <p className="silver-lily__note" role="status">
              {lilyFound ? garden.silverLily.found : ''}
            </p>
          </div>
          <StoneArch />
        </div>

        <div className="arch-scene__ground" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((s) => (
            <span key={s} className="stepping-stone" style={{ '--s': s } as CSSProperties} />
          ))}
          <span className="arch-scene__clump arch-scene__clump--left">
            <Lily bloom={BED_BLOOM.awards} className="is-open-static" />
            <Daisy bloom={BED_BLOOM.hobbies} className="is-open-static" />
          </span>
          <span className="arch-scene__clump arch-scene__clump--right">
            <Daisy bloom={BED_BLOOM.hobbies} className="is-open-static" />
            <Lily bloom={BED_BLOOM.hackathons} className="is-open-static" />
          </span>
        </div>

        <button type="button" className="arch-scene__enter" onClick={enterGarden}>
          {garden.enter}
          <span className="arch-scene__enter-arrow" aria-hidden="true">
            ↓
          </span>
        </button>
      </section>

      {/* ---------- the flowerbeds around the birdbath ---------- */}
      <section id="garden-beds" className="beds" data-part="garden" aria-labelledby="beds-title">
        <div className="sunbeams sunbeams--soft" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="leaf-shadows" aria-hidden="true" />
        <header className="beds__head">
          <h2 id="beds-title" className="beds__title" tabIndex={-1}>
            {garden.bedsTitle}
          </h2>
          <p className="beds__intro">{garden.intro}</p>
        </header>

        <div className="beds__ring">
          <svg className="beds__path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <ellipse cx="50" cy="50" rx="36" ry="40" />
            <ellipse className="beds__pebbles" cx="50" cy="50" rx="36" ry="40" />
          </svg>

          <div className="beds__bath">
            <button type="button" className={`beds__splash ${splash % 2 ? 'is-splash-b' : splash > 0 ? 'is-splash-a' : ''}`} aria-label={garden.birdbath.splash} onClick={splashBath}>
              <Birdbath />
            </button>
            <span className="beds__perch" data-garden-perch="garden" />
            <p className="beds__count" aria-live="polite">
              {count === TOTAL ? garden.birdbath.all : fill(garden.birdbath.count, { n: count, total: TOTAL })}
            </p>
            {count < TOTAL ? (
              <button type="button" className="beds__all" onClick={bloomAll}>
                <Icon name="sparkle" size={16} />
                {garden.birdbath.bloomAll}
              </button>
            ) : null}
          </div>

          {BED_ORDER.map((bed) => {
            const items = BEDS[bed];
            return (
              <section key={bed} className={`bed bed--${bed}`} aria-labelledby={`bed-${bed}`}>
                <h3 id={`bed-${bed}`} className="bed__sign">
                  {garden.beds[bed]}
                </h3>
                <div className="bed__soil">
                  {items.length > 0 ? (
                    <ul className="bed__flowers">{items.map((item, i) => renderFlower(item, bed, i))}</ul>
                  ) : (
                    <p className="bed__empty">{garden.emptyBed}</p>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        <div className="flutter flutter--a" aria-hidden="true">
          <Butterfly wing="#E8A0B4" edge="#A8496A" />
        </div>
        <div className="flutter flutter--b" aria-hidden="true">
          <Butterfly wing="#B9A7E0" edge="#6F5BA7" />
        </div>
        <div className="flutter flutter--c" aria-hidden="true">
          <Butterfly wing="#F2C879" edge="#B5823A" />
        </div>
        <div className="buzz" aria-hidden="true">
          <Bee />
        </div>
      </section>

      {/* ---------- the garden gate ---------- */}
      <section className="garden-gate" data-part="gate" aria-labelledby="gate-title">
        <GardenGate />
        <h2 id="gate-title" className="garden-gate__title">
          {garden.gate.title}
          <span className="garden-gate__perch" data-garden-perch="gate" />
        </h2>
        <p className="garden-gate__text">{garden.gate.text}</p>
        <p className="garden-gate__links">
          <a href={hrefs.chapter('resume')}>
            {garden.gate.next}
            <Icon name="arrow-right" size={16} />
          </a>
          <a href={hrefs.chapter('contact')}>
            <Icon name="mail" size={16} />
            {garden.gate.contact}
          </a>
        </p>
      </section>

      {!reducedMotion && (
        <div className="garden__petals" aria-hidden="true">
          {PETALS.map((p, i) => (
            <i key={i} style={{ '--x': `${p.x}%`, '--d': `${p.d}s`, '--t': `${p.t}s`, '--s': p.s, '--c': p.c } as CSSProperties} />
          ))}
        </div>
      )}
    </div>
  );
}
