import { about } from '../../../data/content';
import { Section } from '../Section';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me" theme="burgundy">
      <div className="pro-about">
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
