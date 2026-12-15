import { beyondCode } from '../../../data/content';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';
import { Section } from '../Section';

const certifications = beyondCode.filter(
  (item) => !item.todo && (item.kind === 'certificate' || item.kind === 'achievement'),
);

export function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses & credentials" tone="tinted">
      <div className="pro-certs">
        {certifications.map((cert) => (
          <article key={cert.id} className="pro-card pro-cert">
            <header className="pro-cert__head">
              <span className="pro-tag">{cert.kind === 'achievement' ? 'Achievement' : 'Certification'}</span>
              {cert.date && <p className="pro-card__period">{cert.date}</p>}
            </header>
            <h3 className="pro-card__title">{cert.title}</h3>
            <p className="pro-cert__detail">{cert.detail}</p>
            {cert.link?.url && (
              <ExternalLink className="pro-link" href={cert.link.url}>
                {cert.link.label}
                <Icon name="external" size={14} />
              </ExternalLink>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
