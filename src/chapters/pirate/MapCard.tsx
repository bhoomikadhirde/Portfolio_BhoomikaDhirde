import { useEffect, useId, useRef } from 'react';
import type { Project } from '../../data/types';
import { voyage } from '../../data/content';
import { playSfx } from '../../components/Audio/audioManager';
import { Icon } from '../../components/Icon';
import { ImageWithFallback } from '../../components/ImageWithFallback/ImageWithFallback';

interface MapCardProps {
  readonly project: Project | null;
  readonly isle: string;
  readonly onClose: () => void;
}

/**
 * A weathered treasure-map card with one project's details. A native modal dialog,
 * so focus is trapped and Escape closes it (without leaving the chapter).
 */
export function MapCard({ project, isle, onClose }: MapCardProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      playSfx('parchment');
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="map-card"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog itself: close.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {project && (
        <article className="map-card__sheet">
          <button type="button" className="map-card__close" aria-label={voyage.card.closeLabel} onClick={() => ref.current?.close()}>
            <Icon name="close" size={20} />
          </button>
          <p className="map-card__kicker">
            {voyage.card.kicker} · {isle}
          </p>
          <h2 className="map-card__title" id={titleId}>
            {project.name}
          </h2>
          {project.period && <p className="map-card__period">{project.period}</p>}

          <figure className="map-card__plate">
            <ImageWithFallback
              src={project.image}
              alt={project.imageAlt}
              width={640}
              height={400}
              fallback={<div className="map-card__missing">{voyage.card.screenshotMissing}</div>}
            />
          </figure>

          <p className="map-card__summary">{project.summary}</p>
          <ul className="map-card__highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          {project.metrics.length > 0 && (
            <section className="map-card__section">
              <h3>{voyage.card.haul}</h3>
              <ul className="map-card__haul">
                {project.metrics.map((m) => (
                  <li key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="map-card__section">
            <h3>{voyage.card.aboard}</h3>
            <ul className="map-card__flags">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <div className="map-card__actions">
            {project.live?.url && (
              <a className="map-card__button map-card__button--primary" href={project.live.url} target="_blank" rel="noopener noreferrer">
                {project.live.label}
                <Icon name="external" size={16} />
              </a>
            )}
            {project.repo.url ? (
              <a className="map-card__button" href={project.repo.url} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={16} />
                {project.repo.label}
              </a>
            ) : (
              <span className="map-card__button map-card__button--soon">{project.repo.note ?? project.repo.label}</span>
            )}
          </div>
          {project.live?.note && <p className="map-card__note">{project.live.note}</p>}

          <button type="button" className="map-card__back" onClick={() => ref.current?.close()}>
            <Icon name="arrow-left" size={16} />
            {voyage.card.close}
          </button>
        </article>
      )}
    </dialog>
  );
}
