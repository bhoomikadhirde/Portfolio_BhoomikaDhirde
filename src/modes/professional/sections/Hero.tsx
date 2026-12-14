import { identity, ui } from '../../../data/content';
import { hrefs } from '../../../router/routes';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';

export function Hero() {
  return (
    <section className="pro-hero" aria-labelledby="hero-name">
      <div className="pro-container pro-hero__inner">
        <h1 id="hero-name" className="pro-hero__name">
          {identity.fullName}
        </h1>
        <div className="pro-ornament" aria-hidden="true">
          <span />
          <Icon name="sparkle" size={14} />
          <span />
        </div>
        <p className="pro-hero__tagline">{identity.tagline}</p>
        <p className="pro-hero__location">{identity.location}</p>
        <div className="pro-hero__actions">
          <a className="pro-btn pro-btn--primary" href={identity.resumePath} download={identity.resumeFileName}>
            <Icon name="download" />
            {ui.downloadResume}
          </a>
          <ExternalLink className="pro-btn" href={identity.github}>
            <Icon name="github" />
            GitHub
          </ExternalLink>
          <ExternalLink className="pro-btn" href={identity.linkedin}>
            <Icon name="linkedin" />
            LinkedIn
          </ExternalLink>
          <a className="pro-btn" href={hrefs.proSection('contact')}>
            <Icon name="mail" />
            {ui.contactMe}
          </a>
        </div>
      </div>
    </section>
  );
}
