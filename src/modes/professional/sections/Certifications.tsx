import { beyondCode } from '../../../data/content';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';
import { Reveal } from '../Reveal';
import { Section } from '../Section';
import { SpatialTilt } from '../SpatialTilt';

const certifications = beyondCode.filter(
  (item) => !item.todo && (item.kind === 'certificate' || item.kind === 'achievement'),
);

export function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses & credentials" theme="burgundy">
      <div className="pro-certs">
        {certifications.map((cert, index) => (
          <Reveal key={cert.id} variant="pop" delay={Math.min(index * 70, 280)}>
            <SpatialTilt maxTilt={4} perspective={1100} scale={1.014}>
              <article className="pro-card pro-card--interactive pro-cert">
                <div className="pro-card__sheen" aria-hidden="true" />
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
            </SpatialTilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
