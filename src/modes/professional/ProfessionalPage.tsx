import { useEffect, useRef } from 'react';
import { site } from '../../data/content';
import type { ProSection } from '../../router/routes';
import { scrollToSection } from './scrollToSection';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { AmbientAtmosphere } from './AmbientAtmosphere';
import './professional.css';

interface ProfessionalPageProps {
  readonly section: ProSection | null;
}

export function ProfessionalPage({ section }: ProfessionalPageProps) {
  const isFirstRender = useRef(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = site.title;
  }, []);

  // Hash routes (#/pro/<section>) replace in-page anchors, so scrolling is done here.
  useEffect(() => {
    const first = isFirstRender.current;
    isFirstRender.current = false;
    if (first && !section) return;
    scrollToSection(section, { focus: !first });
  }, [section]);

  return (
    <div ref={rootRef} className="pro">
      <AmbientAtmosphere containerRef={rootRef} />
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main')?.focus();
      }}>
        Skip to content
      </a>
      <Header currentSection={section} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
