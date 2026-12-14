import { identity, ui } from '../../../data/content';
import { hrefs } from '../../../router/routes';
import { Icon } from '../../../components/Icon';
import { setBookOpen } from '../../../components/Book/handoff';

/** The Magical book opens straight onto the intro video page (the cover has already opened it). */
const openAtIntro = () => setBookOpen(true);

export function Footer() {
  return (
    <footer className="pro-footer">
      <div className="pro-container pro-footer__inner">
        <p>
          © {new Date().getFullYear()} {identity.fullName}
        </p>
        <nav className="pro-footer__links" aria-label="Other views">
          <a href={hrefs.cover}>
            <Icon name="arrow-left" size={14} />
            {ui.backToCover}
          </a>
          <a href={hrefs.magic} onClick={openAtIntro}>
            <Icon name="sparkle" size={14} />
            {ui.tryMagical}
          </a>
        </nav>
      </div>
    </footer>
  );
}
