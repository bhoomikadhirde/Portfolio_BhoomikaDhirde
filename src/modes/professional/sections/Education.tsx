import { education } from '../../../data/content';
import { Reveal } from '../Reveal';
import { Section } from '../Section';
import { SpatialTilt } from '../SpatialTilt';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I've studied" theme="burgundy">
      <Reveal variant="paper">
        <SpatialTilt maxTilt={2.2} perspective={1400} scale={1.006} className="pro-kraft-wrap">
          <div className="pro-kraft-sheet">
            <div className="pro-project__sheen" aria-hidden="true" />
            <ol className="pro-timeline">
              {education.map((entry, index) => (
                <li
                  key={entry.id}
                  className="pro-timeline__item"
                  style={{ '--stagger': index } as React.CSSProperties}
                >
                  <p className="pro-timeline__period">{entry.period}</p>
                  <div className="pro-timeline__body">
                    <h3 className="pro-card__title">
                      {entry.qualification}
                      {entry.field && <span className="pro-timeline__field">, {entry.field}</span>}
                    </h3>
                    <p className="pro-muted">
                      {entry.institution}, {entry.location}
                    </p>
                    {entry.detail && <p className="pro-pill">{entry.detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </SpatialTilt>
      </Reveal>
    </Section>
  );
}
