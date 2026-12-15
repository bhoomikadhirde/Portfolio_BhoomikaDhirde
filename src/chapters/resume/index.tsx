import { useEffect, useRef, useState } from 'react';
import { chapters, education, experience, identity, projects, royalScroll, skillGroups, skills } from '../../data/content';
import { hrefs } from '../../router/routes';
import { usePrefersReducedMotion } from '../../lib/useMediaQuery';
import { playSfx } from '../../components/Audio/audioManager';
import { ensureFontCss } from '../../components/Book/fonts';
import { Icon } from '../../components/Icon';
import { fairy } from '../../components/Fairy/fairyController';

import { BdSeal, Books, Candle, GoldenQuill, InkPot, Roller } from './art/Desk';
import './resume.css';
import { findKeepsake } from '../../lib/keepsakes';

const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap';

type Stage = 'sealed' | 'cracking' | 'open';

const copy = royalScroll;
const CRACK_MS = 700;

const SKILL_ROWS = skillGroups
  .map((group) => ({ group, names: skills.filter((s) => s.group === group.id).map((s) => s.name) }))
  .filter((row) => row.names.length > 0);

const linkLabel = (url: string): string => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function DownloadPdf({ where }: { readonly where: 'top' | 'bottom' }) {
  return (
    <a className={`scroll-pdf scroll-pdf--${where}`} href={identity.resumePath} download={identity.resumeFileName}>
      <Icon name="download" size={18} />
      {copy.download}
    </a>
  );
}

/** The resume itself: calm, structured HTML on plain parchment. Nothing here moves. */
function Resume({ headingRef }: { readonly headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <article className="cv" aria-labelledby="cv-name">
      <header className="cv__head">
        <h2 id="cv-name" ref={headingRef} className="cv__name" tabIndex={-1}>
          {identity.fullName}
        </h2>
        <p className="cv__role">
          {identity.role} · {identity.location}
        </p>
        <ul className="cv__links">
          <li>
            <a href={`mailto:${identity.email}`}>
              <Icon name="mail" size={16} />
              {identity.email}
            </a>
          </li>
          <li>
            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={16} />
              {linkLabel(identity.linkedin)}
            </a>
          </li>
          <li>
            <a href={identity.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={16} />
              {linkLabel(identity.github)}
            </a>
          </li>
        </ul>
        <DownloadPdf where="top" />
      </header>

      <section className="cv__section" aria-labelledby="cv-education">
        <h3 id="cv-education" className="cv__title">
          {copy.sections.education}
        </h3>
        {education.map((e) => (
          <div key={e.id} className="cv__entry">
            <div className="cv__row">
              <h4 className="cv__what">
                {e.qualification}
                {e.field ? `, ${e.field}` : ''}
              </h4>
              <p className="cv__when">{e.period}</p>
            </div>
            <p className="cv__where">
              {e.institution}, {e.location}
              {e.detail ? <span className="cv__detail"> · {e.detail}</span> : null}
            </p>
          </div>
        ))}
      </section>

      <section className="cv__section" aria-labelledby="cv-experience">
        <h3 id="cv-experience" className="cv__title">
          {copy.sections.experience}
        </h3>
        {experience.map((x) => (
          <div key={x.id} className="cv__entry">
            <div className="cv__row">
              <h4 className="cv__what">{x.role}</h4>
              <p className="cv__when">{x.period}</p>
            </div>
            <p className="cv__where">
              {x.organization}, {x.location}
            </p>
            <ul className="cv__points">
              {x.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {x.link?.url ? (
              <a className="cv__ext" href={x.link.url} target="_blank" rel="noopener noreferrer">
                {x.link.label}
                <Icon name="external" size={14} />
              </a>
            ) : null}
          </div>
        ))}
      </section>

      <section className="cv__section" aria-labelledby="cv-projects">
        <h3 id="cv-projects" className="cv__title">
          {copy.sections.projects}
        </h3>
        {projects.map((p) => (
          <div key={p.id} className="cv__entry">
            <div className="cv__row">
              <h4 className="cv__what">{p.name}</h4>
              {p.period ? <p className="cv__when">{p.period}</p> : null}
            </div>
            <p className="cv__summary">{p.summary}</p>
            <ul className="cv__points">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {p.metrics.length > 0 ? (
              <ul className="cv__metrics">
                {p.metrics.map((m) => (
                  <li key={m.label}>
                    <strong>{m.value}</strong> {m.label}
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="cv__tech">{p.tech.join(' · ')}</p>
            <p className="cv__actions">
              {p.live?.url ? (
                <a className="cv__ext" href={p.live.url} target="_blank" rel="noopener noreferrer">
                  {p.live.label}
                  <Icon name="external" size={14} />
                </a>
              ) : null}
              {p.repo.url ? (
                <a className="cv__ext" href={p.repo.url} target="_blank" rel="noopener noreferrer">
                  {p.repo.label}
                  <Icon name="external" size={14} />
                </a>
              ) : p.repo.note ? (
                <span className="cv__note">{p.repo.note}</span>
              ) : null}
            </p>
          </div>
        ))}
      </section>

      <section className="cv__section" aria-labelledby="cv-skills">
        <h3 id="cv-skills" className="cv__title">
          {copy.sections.skills}
        </h3>
        <dl className="cv__skills">
          {SKILL_ROWS.map(({ group, names }) => (
            <div key={group.id} className="cv__skill-row">
              <dt>{group.label}</dt>
              <dd>{names.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="cv__foot">
        <DownloadPdf where="bottom" />
      </footer>
    </article>
  );
}

export default function ResumeChapter() {
  const reducedMotion = usePrefersReducedMotion();
  const nameRef = useRef<HTMLHeadingElement>(null);
  const timers = useRef<number[]>([]);

  const [stage, setStage] = useState<Stage>('sealed');
  const [quillFound, setQuillFound] = useState(false);

  useEffect(() => {
    void ensureFontCss(FONTS);
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const openScroll = () => {
    if (stage !== 'sealed') return;
    playSfx('sealCrack');
    const unroll = () => {
      setStage('open');
      playSfx('parchment');
      later(reducedMotion ? 40 : 450, () => {
        const head = nameRef.current;
        head?.closest('.scroll')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        head?.focus({ preventScroll: true });
        // While the resume is read, the fairy waits in the desk margin beside it, never over the text.
        later(reducedMotion ? 0 : 700, () => void fairy.perch('[data-resume-perch="reading"]', 'top'));
      });
    };
    if (reducedMotion) {
      unroll();
      return;
    }
    setStage('cracking');
    later(CRACK_MS, unroll);
  };

  const findQuill = () => {
    if (quillFound) return;
    setQuillFound(true);
    findKeepsake('quill');
    playSfx('collect');
  };

  const meta = chapters.resume;
  const open = stage === 'open';

  return (
    <div className={`royal ${reducedMotion ? 'royal--calm' : ''}`}>
      <section className="scholar" aria-labelledby="resume-title">
        <div className="scholar__glow" aria-hidden="true" />

        <header className="plaque">
          <p className="plaque__kicker">{`Chapter ${meta.number}`}</p>
          <h1 id="resume-title" className="plaque__title" data-chapter-heading tabIndex={-1}>
            {meta.label}
          </h1>
        </header>

        <div className="scholar__props scholar__props--left">
          <div className="books" aria-hidden="true">
            <Books />
          </div>
          <div className={`golden-quill ${quillFound ? 'is-found' : ''}`}>
            <button type="button" className="golden-quill__button" aria-label={copy.quill.label} aria-pressed={quillFound} onClick={findQuill}>
              <GoldenQuill />
            </button>
            <p className="golden-quill__note" role="status">
              {quillFound ? copy.quill.found : ''}
            </p>
          </div>
          <div className="desk-candle" aria-hidden="true">
            <Candle />
          </div>
        </div>

        <div className="scholar__props scholar__props--right" aria-hidden="true">
          <div className="inkpot">
            <InkPot />
            <span className="inkpot__perch" data-fairy-perch="chapter" data-fairy-placement="top" />
          </div>
        </div>

        <div className={`scroll scroll--${stage}`}>
          <span className="scroll__rail" aria-hidden="true">
            <span className="scroll__perch" data-resume-perch="reading" />
          </span>
          <div className="scroll__top">
            <Roller side="top" />
            {!open ? (
              <>
                <span className="scroll__ribbon" aria-hidden="true" />
                <button type="button" className="scroll__seal" aria-label={copy.sealLabel} onClick={openScroll} disabled={stage !== 'sealed'}>
                  <BdSeal />
                </button>
              </>
            ) : null}
          </div>

          <div className="scroll__body">
            <div className="scroll__sheet" inert={!open}>
              <Resume headingRef={nameRef} />
            </div>
          </div>

          <div className="scroll__bottom">
            <Roller side="bottom" />
          </div>

          {!open ? (
            <div className="scroll__invite">
              <p className="scroll__intro">{copy.intro}</p>
              <button type="button" className="scroll__cta" onClick={openScroll} disabled={stage !== 'sealed'}>
                {copy.breakSeal}
              </button>
              <a className="scroll__skip" href={identity.resumePath} download={identity.resumeFileName}>
                <Icon name="download" size={15} />
                {copy.download}
              </a>
            </div>
          ) : null}
        </div>

        <nav className={`scholar__next ${open ? 'is-shown' : ''}`} aria-labelledby="resume-next">
          <h2 id="resume-next" className="scholar__next-title">
            {copy.next.title}
          </h2>
          <a className="scholar__next-link" href={hrefs.chapter('contact')}>
            {copy.next.contact}
            <span aria-hidden="true"> →</span>
          </a>
          <a className="scholar__next-link scholar__next-link--soft" href={hrefs.magic}>
            {copy.next.contents}
          </a>
        </nav>
      </section>
    </div>
  );
}
