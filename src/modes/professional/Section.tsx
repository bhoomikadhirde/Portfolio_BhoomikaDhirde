import type { ReactNode } from 'react';
import type { ProSection } from '../../router/routes';
import { Reveal } from './Reveal';

interface SectionProps {
  readonly id: ProSection;
  readonly eyebrow: string;
  readonly title: string;
  readonly children: ReactNode;
  readonly tone?: 'plain' | 'tinted';
}

export function Section({ id, eyebrow, title, children, tone = 'plain' }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} className={`pro-section pro-section--${tone}`} aria-labelledby={headingId}>
      <div className="pro-container">
        <Reveal>
          <p className="pro-eyebrow">{eyebrow}</p>
          {/* tabIndex lets in-page navigation move keyboard focus to the section. */}
          <h2 id={headingId} className="pro-section__title" tabIndex={-1}>
            {title}
          </h2>
        </Reveal>
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}
