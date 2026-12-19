import { identity, ui } from '../../../data/content';
import { Icon } from '../../../components/Icon';
import { ExternalLink } from '../ExternalLink';
import { Section } from '../Section';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk" theme="burgundy">
      <div className="pro-contact">
        <div className="pro-contact__info">
          <p>{ui.contactIntro}</p>
          {/* Phone number is intentionally never shown. */}
          <ul className="pro-contact__links">
            <li>
              <a href={`mailto:${identity.email}`}>
                <Icon name="mail" />
                {identity.email}
              </a>
            </li>
            <li>
              <ExternalLink href={identity.linkedin}>
                <Icon name="linkedin" />
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={identity.github}>
                <Icon name="github" />
                GitHub
              </ExternalLink>
            </li>
            <li>
              <a href={identity.resumePath} download={identity.resumeFileName}>
                <Icon name="download" />
                {ui.downloadResume}
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
