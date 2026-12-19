import { useEffect, useState } from 'react';
import { identity, ui } from '../../../data/content';
import { hrefs, proSections, type ProSection } from '../../../router/routes';
import { Icon } from '../../../components/Icon';
import { setBookOpen } from '../../../components/Book/handoff';
import { scrollToSection } from '../scrollToSection';

/** The Magical book opens straight onto the intro video page (the cover has already opened it). */
const openAtIntro = () => setBookOpen(true);

const navLabels: Record<ProSection, string> = {
  about: 'About',
  education: 'Education',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certifications',
  contact: 'Contact',
};

interface HeaderProps {
  readonly currentSection: ProSection | null;
}

export function Header({ currentSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="pro-header">
      <div className="pro-header__progress" aria-hidden="true" />
      <div className="pro-container pro-header__inner">
        <a
          className="pro-header__brand"
          href={hrefs.pro}
          onClick={() => {
            setMenuOpen(false);
            if (currentSection === null) scrollToSection(null, { focus: false });
          }}
        >
          <span className="pro-header__monogram" aria-hidden="true">
            BD
          </span>
          <span>{identity.shortName}</span>
        </a>

        <button
          type="button"
          className="pro-header__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="pro-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>

        <nav id="pro-nav" className={`pro-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Sections">
          <ul className="pro-nav__list">
            {proSections.map((section) => (
              <li key={section}>
                <a
                  href={hrefs.proSection(section)}
                  aria-current={currentSection === section ? 'location' : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    // Same hash twice does not fire hashchange, so scroll explicitly.
                    if (currentSection === section) scrollToSection(section, { focus: true });
                  }}
                >
                  {navLabels[section]}
                </a>
              </li>
            ))}
          </ul>
          <a className="pro-header__magic" href={hrefs.magic} onClick={openAtIntro}>
            <Icon name="sparkle" size={16} />
            {ui.tryMagical}
          </a>
        </nav>
      </div>
    </header>
  );
}
