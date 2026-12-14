import { education } from '../../../data/content';
import { Section } from '../Section';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I've studied" tone="tinted">
      <ol className="pro-timeline">
        {education.map((entry) => (
          <li key={entry.id} className="pro-timeline__item">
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
    </Section>
  );
}
