import { experience } from '../../../data/content';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';
import { Section } from '../Section';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="pro-stack">
        {experience.map((job) => (
          <article key={job.id} className="pro-card">
            <header className="pro-card__head">
              <div>
                <h3 className="pro-card__title">{job.role}</h3>
                <p className="pro-muted">
                  {job.organization} · {job.location}
                </p>
              </div>
              <p className="pro-card__period">{job.period}</p>
            </header>
            <ul className="pro-list">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {job.link?.url && (
              <ExternalLink className="pro-link" href={job.link.url}>
                {job.link.label}
                <Icon name="external" size={14} />
              </ExternalLink>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
