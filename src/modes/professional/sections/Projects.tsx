import { projects } from '../../../data/content';
import type { Project } from '../../../data/types';
import { Icon } from '../../../components/Icon';
import { ImageWithFallback } from '../../../components/ImageWithFallback/ImageWithFallback';
import { ExternalLink } from '../ExternalLink';
import { Section } from '../Section';

function ProjectImage({ project }: { readonly project: Project }) {
  return (
    <ImageWithFallback
      src={project.image}
      alt={project.imageAlt}
      width={640}
      height={320}
      className="pro-project__img"
      fallback={
        // Placeholder until a screenshot is added (see ASSETS_TODO.md).
        <div className={`pro-project__img pro-project__img--placeholder pro-project__img--${project.id}`} aria-hidden="true">
          <span>{project.name}</span>
        </div>
      }
    />
  );
}

function ProjectCard({ project }: { readonly project: Project }) {
  const headingId = `project-${project.id}`;
  return (
    <article className="pro-card pro-project" aria-labelledby={headingId}>
      <ProjectImage project={project} />
      <div className="pro-project__body">
        {project.period && <p className="pro-card__period">{project.period}</p>}
        <h3 id={headingId} className="pro-card__title">
          {project.name}
        </h3>
        <p className="pro-project__summary">{project.summary}</p>

        {project.metrics.length > 0 && (
          <dl className="pro-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="pro-metrics__item">
                <dt className="visually-hidden">{metric.label}</dt>
                <dd>
                  <span className="pro-metrics__value">{metric.value}</span>
                  <span className="pro-metrics__label" aria-hidden="true">
                    {metric.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="pro-list">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="pro-tags" aria-label="Tech stack">
          {project.tech.map((tech) => (
            <li key={tech} className="pro-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="pro-project__actions">
          {project.live?.url && (
            <ExternalLink className="pro-btn pro-btn--small pro-btn--primary" href={project.live.url}>
              <Icon name="external" size={15} />
              {project.live.label}
            </ExternalLink>
          )}
          {project.repo.url ? (
            <ExternalLink className="pro-btn pro-btn--small" href={project.repo.url}>
              <Icon name="github" size={15} />
              {project.repo.label}
            </ExternalLink>
          ) : (
            <span className="pro-btn pro-btn--small pro-btn--disabled">
              <Icon name="github" size={15} />
              {project.repo.note ?? 'Repository coming soon'}
            </span>
          )}
        </div>
        {project.live?.note && <p className="pro-note">{project.live.note}</p>}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built" tone="tinted">
      <div className="pro-projects">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
