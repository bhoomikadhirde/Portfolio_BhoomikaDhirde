import type { ReactNode } from 'react';
import type { ProSection } from '../../router/routes';
import { Reveal } from './Reveal';

export type SectionTheme = 'cotton' | 'cotton-floral' | 'kraft' | 'kraft-alt' | 'burgundy' | 'floral';

interface SectionProps {
  readonly id: ProSection;
  readonly eyebrow: string;
  readonly title: string;
  readonly children: ReactNode;
  readonly tone?: 'plain' | 'tinted';
  readonly theme?: SectionTheme;
}

export function Section({ id, eyebrow, title, children, tone = 'plain', theme }: SectionProps) {
  const headingId = `${id}-heading`;
  const themeClass = theme ? `pro-section--${theme}` : `pro-section--${tone}`;
  return (
    <section id={id} className={`pro-section ${themeClass}`} aria-labelledby={headingId}>
      <div className="pro-container">
        <Reveal variant="heading">
          <p className="pro-eyebrow">{eyebrow}</p>
          {/* tabIndex lets in-page navigation move keyboard focus to the section. */}
          <h2 id={headingId} className="pro-section__title" tabIndex={-1}>
            {title}
          </h2>
        </Reveal>
        <Reveal variant="fade" delay={90}>{children}</Reveal>
      </div>
    </section>
  );
}
