import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { projects } from '../../../data/content';
import type { Project } from '../../../data/types';
import { Icon } from '../../../components/Icon';
import { ImageWithFallback } from '../../../components/ImageWithFallback/ImageWithFallback';
import { ExternalLink } from '../ExternalLink';
import { Section } from '../Section';
import { SpatialTilt } from '../SpatialTilt';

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

interface BranchItemProps {
  readonly project: Project;
  readonly index: number;
  readonly side: 'left' | 'right';
}

function ProjectBranch({ project, index, side }: BranchItemProps) {
  const ref = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');
  const headingId = `project-${project.id}`;
  const indexLabel = String(index + 1).padStart(2, '0');

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <li
      ref={ref}
      className={`pro-branch pro-branch--${side} ${visible ? 'is-visible' : ''}`}
    >
      {/* Glowing gold node resting on the central vertical spine */}
      <span className="pro-branch__node" aria-hidden="true" />
      {/* Horizontal gold branch line growing outward from spine to card */}
      <span className="pro-branch__stem" aria-hidden="true" />

      <div className="pro-branch__content">
        <SpatialTilt maxTilt={3.2} perspective={1250} scale={1.01}>
          <article className="pro-project" aria-labelledby={headingId}>
            <div className="pro-project__sheen" aria-hidden="true" />
            <span className="pro-project__index" aria-hidden="true">
              {indexLabel}
            </span>

            <div className="pro-project__sheet">
              <div className="pro-project__frame">
                <span className="pro-project__glint" aria-hidden="true" />
                <ProjectImage project={project} />
              </div>

              <div className="pro-project__meta">
                <span className="pro-project__dot" aria-hidden="true" />
                <p className="pro-card__period pro-project__period">
                  {project.period ?? 'Featured Project'}
                </p>
                <span className="pro-project__count" aria-hidden="true">
                  {indexLabel} / {String(projects.length).padStart(2, '0')}
                </span>
              </div>

              <h3 id={headingId} className="pro-card__title pro-project__title">
                {project.name}
              </h3>
              <p className="pro-project__summary">{project.summary}</p>

              {project.metrics.length > 0 && (
                <dl className="pro-metrics">
                  {project.metrics.map((metric, mIdx) => (
                    <div
                      key={metric.label}
                      className="pro-metrics__item"
                      style={{ '--metric-i': mIdx } as CSSProperties}
                    >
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

              <ul className="pro-list pro-list--proj">
                {project.highlights.map((item, hIdx) => (
                  <li key={item} style={{ '--hl-i': hIdx } as CSSProperties}>
                    {item}
                  </li>
                ))}
              </ul>

              <ul className="pro-tags" aria-label="Tech stack">
                {project.tech.map((tech, tIdx) => (
                  <li
                    key={tech}
                    className="pro-tag pro-tag--proj"
                    style={{ '--tag-i': tIdx } as CSSProperties}
                  >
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
                  <ExternalLink className="pro-btn pro-btn--small pro-btn--proj-ghost" href={project.repo.url}>
                    <Icon name="github" size={15} />
                    {project.repo.label}
                  </ExternalLink>
                ) : (
                  <span className="pro-btn pro-btn--small pro-btn--proj-disabled">
                    <Icon name="github" size={15} />
                    {project.repo.note ?? 'Repository coming soon'}
                  </span>
                )}
              </div>
              {project.live?.note && <p className="pro-note pro-note--proj">{project.live.note}</p>}
            </div>
          </article>
        </SpatialTilt>
      </div>
    </li>
  );
}

export function Projects() {
  const treeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tree = treeRef.current;
    if (!tree) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      tree.style.setProperty('--tree-p', '1');
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = tree.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const raw = (triggerY - rect.top) / Math.max(1, rect.height - window.innerHeight * 0.16);
      const progress = Math.max(0, Math.min(1, raw));
      tree.style.setProperty('--tree-p', progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built" theme="burgundy">
      <div ref={treeRef} className="pro-tree">
        <div className="pro-tree__spine" aria-hidden="true">
          <span className="pro-tree__spine-fill" />
        </div>
        <ol className="pro-tree__list">
          {projects.map((project, index) => (
            <ProjectBranch
              key={project.id}
              project={project}
              index={index}
              side={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}
