import { about, identity } from '../../../data/content';
import { ImageWithFallback } from '../../../components/ImageWithFallback/ImageWithFallback';
import { Section } from '../Section';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="pro-about">
        <figure className="pro-about__portrait">
          <ImageWithFallback
            src={identity.portraitPath}
            alt={identity.portraitAlt}
            width={320}
            height={400}
            className="pro-about__img"
            fallback={
              // Placeholder until /public/img/portrait.webp is added (see ASSETS_TODO.md).
              <div className="pro-about__img pro-about__img--placeholder" role="img" aria-label={identity.portraitAlt}>
                <span aria-hidden="true">BD</span>
              </div>
            }
          />
        </figure>
        <div className="pro-about__text">
          {about.bio.map((paragraph) => (
            <p key={paragraph.text}>{paragraph.text}</p>
          ))}
          <p className="pro-about__looking">{about.lookingFor.text}</p>
        </div>
      </div>
    </Section>
  );
}
