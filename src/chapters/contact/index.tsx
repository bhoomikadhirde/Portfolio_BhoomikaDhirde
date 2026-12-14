import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { chapters, identity, lanternNight, ui } from '../../data/content';
import { hrefs } from '../../router/routes';
import { usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';

import { Moon, ShootingStar, SkyLantern } from './art/Night';
import { LanternForm } from './LanternForm';
import { LanternSky } from './lanternSky';
import './contact.css';
import { findKeepsake } from '../../lib/keepsakes';

const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap';

/** The shooting star crosses once; if it is missed it rests by the moon, still catchable. */
type StarState = 'waiting' | 'flying' | 'resting' | 'caught';
const STAR_DELAY_MS = 5000;

const copy = lanternNight;

interface LinkLantern {
  readonly id: 'email' | 'linkedin' | 'github' | 'resume';
  readonly icon: 'mail' | 'linkedin' | 'github' | 'resume';
  readonly href: string;
  readonly external: boolean;
  readonly download?: string;
}

const LINKS: readonly LinkLantern[] = [
  { id: 'email', icon: 'mail', href: `mailto:${identity.email}`, external: false },
  { id: 'linkedin', icon: 'linkedin', href: identity.linkedin, external: true },
  { id: 'github', icon: 'github', href: identity.github, external: true },
  { id: 'resume', icon: 'resume', href: identity.resumePath, external: false, download: identity.resumeFileName },
];

export default function ContactChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skyRef = useRef<LanternSky | null>(null);
  const formRef = useRef<HTMLElement>(null);

  const [star, setStar] = useState<StarState>(reducedMotion ? 'resting' : 'waiting');
  const [lit, setLit] = useState<string | null>(null);

  useEffect(() => {
    void ensureFontCss(FONTS);
  }, []);

  /* ---------- the canvas sky: runs only while it is on screen ---------- */

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const sky = new LanternSky(canvas, reducedMotion);
    skyRef.current = sky;
    sky.resize();
    let visible = true;
    const sync = () => (visible && !document.hidden ? sky.start() : sky.stop());
    const resize = new ResizeObserver(() => sky.resize());
    resize.observe(canvas);
    const seen = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      sync();
    });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      sky.stop();
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', sync);
      skyRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (star !== 'waiting') return undefined;
    const timer = window.setTimeout(() => setStar('flying'), STAR_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [star]);

  const onSkyDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (skyRef.current?.tap(e.clientX, e.clientY)) playSfx('chime');
  };

  const onSkyMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.cursor = skyRef.current?.isOverLantern(e.clientX, e.clientY) ? 'pointer' : '';
  };

  const catchStar = () => {
    if (star === 'caught') return;
    setStar('caught');
    findKeepsake('star');
    playSfx('collect');
  };

  const lightUp = (id: string) => {
    setLit(id);
    playSfx('chime');
    window.setTimeout(() => setLit((current) => (current === id ? null : current)), 1600);
  };

  const toForm = () => {
    const target = formRef.current;
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => target.querySelector<HTMLElement>('input')?.focus({ preventScroll: true }), reducedMotion ? 40 : 700);
  };

  const meta = chapters.contact;

  return (
    <div className={`lantern-night ${reducedMotion ? 'lantern-night--calm' : ''}`}>
      {/* ---------- the night sky over the river ---------- */}
      <section className="night" aria-labelledby="contact-title">
        <div className="night__sky" aria-hidden="true" />
        <div className="night__moon" aria-hidden="true">
          <Moon />
        </div>
        <canvas ref={canvasRef} className="night__canvas" aria-hidden="true" onPointerDown={onSkyDown} onPointerMove={onSkyMove} />
        <div className="night__river" aria-hidden="true">
          <span className="night__shimmer" />
        </div>

        <header className="night__head">
          <p className="night__kicker">{`Chapter ${meta.number}`}</p>
          <h1 id="contact-title" className="night__title" data-chapter-heading tabIndex={-1}>
            {meta.label}
            <span className="night__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" />
          </h1>
          <p className="night__intro">{ui.contactIntro}</p>
        </header>

        {star === 'flying' || star === 'resting' ? (
          <button
            type="button"
            className={`shooting-star shooting-star--${star}`}
            aria-label={star === 'flying' ? copy.star.label : copy.star.restingLabel}
            onClick={catchStar}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget && star === 'flying') setStar('resting');
            }}
          >
            <ShootingStar />
          </button>
        ) : null}
        <p className={`star-note ${star === 'caught' ? 'is-shown' : ''}`} role="status">
          {star === 'caught' ? copy.star.found : ''}
        </p>

        <ul className="night__links">
          {LINKS.map((link, i) => {
            const text = copy.links[link.id];
            return (
              <li key={link.id} className="night__link" style={{ '--i': i } as CSSProperties}>
                <a
                  className={`sky-lantern ${lit === link.id ? 'is-lit' : ''}`}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(link.download ? { download: link.download } : {})}
                  onClick={() => lightUp(link.id)}
                >
                  <SkyLantern icon={link.icon} />
                  <span className="sky-lantern__tag">
                    <span className="sky-lantern__label">{text.label}</span>
                    <span className="sky-lantern__hint">{text.hint}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="night__hint" aria-hidden="true">
          {copy.skyHint}
        </p>
        <button type="button" className="night__to-form" onClick={toForm}>
          {copy.toForm}
          <span aria-hidden="true"> ↓</span>
        </button>
      </section>

      {/* ---------- the paper lantern form ---------- */}
      <section ref={formRef} id="lantern-form" className="lantern-letter" aria-label={copy.form.title}>
        <LanternForm calm={reducedMotion} />
      </section>

      {/* ---------- the last page ---------- */}
      <footer className="the-end">
        <h2 className="the-end__title">{copy.end.title}</h2>
        <p className="the-end__text">{copy.end.text}</p>
        <nav className="the-end__links" aria-label={copy.end.title}>
          <a className="lantern-btn" href={hrefs.magic}>
            {copy.end.contents}
          </a>
          <a className="lantern-btn lantern-btn--soft" href={hrefs.pro}>
            {copy.end.professional}
          </a>
        </nav>
      </footer>
    </div>
  );
}
