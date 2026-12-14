import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { chapters, collectibles, finale as copy, identity, lanternNight } from '../../data/content';
import { KEEPSAKE_COUNT, resetKeepsakes, useKeepsakes } from '../../lib/keepsakes';
import { usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { hrefs } from '../../router/routes';
import { playSfx } from '../../components/Audio/audioManager';
import { fairy } from '../../components/Fairy/fairyController';
import { Icon, type IconName } from '../../components/Icon';
import { KeepsakeSeal } from '../../modes/magical/KeepsakeSeal';
import './finale.css';

type Stage = 'closed' | 'lifting' | 'open';

const LIFT_MS = 1100;

const fill = (text: string, values: Record<string, string | number>): string => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

interface SealLink {
  readonly key: string;
  readonly icon: IconName;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly download?: string;
}

/** The same four ways to reach Bhoomika as the lantern night, pressed into wax. */
const LINKS: readonly SealLink[] = [
  { key: 'email', icon: 'mail', label: lanternNight.links.email.label, href: `mailto:${identity.email}` },
  { key: 'linkedin', icon: 'linkedin', label: lanternNight.links.linkedin.label, href: identity.linkedin, external: true },
  { key: 'github', icon: 'github', label: lanternNight.links.github.label, href: identity.github, external: true },
  { key: 'resume', icon: 'download', label: lanternNight.links.resume.label, href: identity.resumePath, download: identity.resumeFileName },
];

/** Floating golden motes: fixed positions so every visit looks the same. */
const MOTES = [8, 17, 26, 34, 43, 51, 59, 66, 74, 82, 89, 95].map((x, i) => ({ x, delay: (i * 1.7) % 9, dur: 11 + (i % 4) * 2.5 }));

/** A tiny ink fairy, doodled under the signature. */
function FairyDoodle() {
  return (
    <svg className="finale-doodle" viewBox="0 0 60 44" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#5b1a22" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M27 20c-7-10-17-9-17-3s9 8 17 4" />
        <path d="M27 22c-6 4-12 10-8 12s8-6 8-11" />
        <path d="M33 20c7-10 17-9 17-3s-9 8-17 4" />
        <path d="M33 22c6 4 12 10 8 12s-8-6-8-11" />
        <circle cx="30" cy="12" r="3.6" />
        <path d="M30 16v8l-3.5 9h7L30 24" />
        <path d="M44 6l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#c9a24b" stroke="none" />
      </g>
    </svg>
  );
}

/** Before all seven are found: the endpaper stays shut under a wax seal. */
function Sealed({ found }: { readonly found: readonly string[] }) {
  return (
    <section className="finale-sealed" aria-labelledby="finale-sealed-title">
      <div className="finale-endpaper finale-endpaper--shut" aria-hidden="true">
        <span className="finale-endpaper__lock">
          <Icon name="sparkle" size={30} />
        </span>
      </div>
      <h2 id="finale-sealed-title" className="finale-sealed__title">
        {copy.sealed.title}
      </h2>
      <p className="finale-sealed__text">{copy.sealed.text}</p>
      <p className="finale-sealed__progress">{fill(copy.sealed.progress, { n: found.length, total: KEEPSAKE_COUNT })}</p>
      <ul className="finale-sealed__seals">
        {collectibles.map((c) => {
          const has = found.includes(c.id);
          return (
            <li key={c.id} title={has ? c.name : '?'}>
              <KeepsakeSeal id={c.id} found={has} />
              <span className="visually-hidden">{has ? c.name : '?'}</span>
            </li>
          );
        })}
      </ul>
      <a className="finale-btn finale-btn--gold" href={hrefs.magic}>
        {copy.sealed.back}
      </a>
    </section>
  );
}

/** Chapter 8, the secret last page: a thank-you letter under a lifting endpaper, with all seven keepsakes around it. */
export default function Finale() {
  const found = useKeepsakes();
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>(reducedMotion ? 'open' : 'closed');
  const [confirming, setConfirming] = useState(false);
  const letterRef = useRef<HTMLElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const lifted = useRef(false);
  const complete = found.length === KEEPSAKE_COUNT;
  const meta = chapters.finale;

  // The flap finishes lifting: the fairy lands on the letter and lets out a burst of sparkles.
  useEffect(() => {
    if (stage !== 'lifting') return undefined;
    const timer = window.setTimeout(() => {
      setStage('open');
      playSfx('chime');
      void fairy.perch('[data-finale-perch="letter"]', 'top-right').then(() => fairy.burst());
    }, LIFT_MS);
    return () => window.clearTimeout(timer);
  }, [stage]);

  // In calm mode the letter is simply there; the fairy still comes to sit on it.
  useEffect(() => {
    if (!reducedMotion || !complete) return undefined;
    const timer = window.setTimeout(() => void fairy.perch('[data-finale-perch="letter"]', 'top-right'), 600);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, complete]);

  useEffect(() => {
    if (confirming) noRef.current?.focus();
  }, [confirming]);

  // Once the letter is uncovered (and no longer inert), move focus onto it so it is read next.
  useEffect(() => {
    if (stage === 'open' && lifted.current) letterRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const lift = () => {
    if (stage !== 'closed') return;
    lifted.current = true;
    playSfx('parchment');
    setStage('lifting');
  };

  const cancel = () => {
    setConfirming(false);
    // Wait for the button to come back before focusing it.
    window.setTimeout(() => againRef.current?.focus(), 0);
  };

  const onConfirmKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    cancel();
  };

  const startAgain = () => {
    resetKeepsakes();
    playSfx('pageTurn');
    window.location.hash = hrefs.magic;
  };

  const open = stage === 'open';

  return (
    <div className={`finale ${reducedMotion ? 'finale--calm' : ''}`}>
      <div className="finale__motes" aria-hidden="true">
        {MOTES.map((m) => (
          <span key={m.x} style={{ left: `${m.x}%`, animationDelay: `-${m.delay}s`, animationDuration: `${m.dur}s` }} />
        ))}
      </div>

      <header className="finale__head">
        <p className="finale__kicker">{meta.title}</p>
        <h1 id="finale-title" className="finale__title" data-chapter-heading tabIndex={-1}>
          <span className="finale__perch" data-fairy-perch="chapter" data-fairy-placement="top-right" aria-hidden="true" />
          {meta.label}
        </h1>
      </header>

      {!complete ? (
        <Sealed found={found} />
      ) : (
        <>
          <section className={`finale-spread finale-spread--${stage}`} aria-label={copy.keepsakesLabel}>
            <ul className="finale-collage" aria-label={copy.keepsakesLabel}>
              {collectibles.map((c, i) => (
                <li key={c.id} className={`finale-keepsake finale-keepsake--${i}`} style={{ '--i': i } as CSSProperties}>
                  <KeepsakeSeal id={c.id} found className="finale-keepsake__seal" />
                  <span className="finale-keepsake__name">{c.name}</span>
                </li>
              ))}
            </ul>

            <div className="finale-letter-wrap">
              <article ref={letterRef} className="finale-letter" tabIndex={-1} inert={!open} aria-labelledby="finale-greeting">
                <span className="finale-letter__perch" data-finale-perch="letter" aria-hidden="true" />
                <p id="finale-greeting" className="finale-letter__greeting">
                  {copy.letter.greeting}
                </p>
                {copy.letter.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="finale-letter__para">
                    {p}
                  </p>
                ))}
                <p className="finale-letter__signoff">{copy.letter.signOff}</p>
                <p className="finale-letter__signature">{copy.letter.signature}</p>
                <FairyDoodle />
              </article>

              {stage !== 'open' && (
                <button type="button" className="finale-endpaper" onClick={lift} aria-label={copy.lift} disabled={stage === 'lifting'}>
                  <span className="finale-endpaper__lock" aria-hidden="true">
                    <Icon name="sparkle" size={30} />
                  </span>
                  <span className="finale-endpaper__hint">{copy.lift}</span>
                </button>
              )}
            </div>
          </section>

          <nav className={`finale-links ${open ? 'is-shown' : ''}`} aria-label={copy.links} inert={!open}>
            <p className="finale-links__label">{copy.links}</p>
            <ul>
              {LINKS.map((l) => (
                <li key={l.key}>
                  <a
                    className="finale-seal-link"
                    href={l.href}
                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(l.download ? { download: l.download } : {})}
                  >
                    <span className="finale-seal-link__wax" aria-hidden="true">
                      <Icon name={l.icon} size={24} />
                    </span>
                    <span className="finale-seal-link__label">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`finale-again ${open ? 'is-shown' : ''}`} inert={!open}>
            {confirming ? (
              <div className="finale-again__confirm" role="group" aria-labelledby="finale-again-q" onKeyDown={onConfirmKey}>
                <p id="finale-again-q">{copy.again.confirm}</p>
                <div className="finale-again__buttons">
                  <button type="button" className="finale-btn finale-btn--gold" onClick={startAgain}>
                    {copy.again.yes}
                  </button>
                  <button ref={noRef} type="button" className="finale-btn" onClick={cancel}>
                    {copy.again.no}
                  </button>
                </div>
              </div>
            ) : (
              <button ref={againRef} type="button" className="finale-ribbon" onClick={() => setConfirming(true)}>
                {copy.again.button}
              </button>
            )}
          </div>
        </>
      )}

      {complete && (
        <footer className="finale__foot">
          <a className="finale-btn" href={hrefs.magic}>
            {copy.contents}
          </a>
          <a className="finale-btn" href={hrefs.pro}>
            {copy.professional}
          </a>
        </footer>
      )}
    </div>
  );
}
