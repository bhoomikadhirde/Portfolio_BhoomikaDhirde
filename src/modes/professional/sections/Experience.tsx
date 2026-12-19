import { experience } from '../../../data/content';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';
import { Reveal } from '../Reveal';
import { Section } from '../Section';
import { SpatialTilt } from '../SpatialTilt';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" theme="burgundy">
      <div className="pro-stack">
        {experience.map((job, index) => (
          <Reveal key={job.id} variant="pop" delay={index * 90}>
            <SpatialTilt maxTilt={3.4} perspective={1150} scale={1.01}>
              <article className="pro-card pro-card--interactive">
                <div className="pro-card__sheen" aria-hidden="true" />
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
            </SpatialTilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
