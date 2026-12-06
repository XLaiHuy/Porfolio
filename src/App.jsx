import { useCallback, useState } from 'react';
import './App.css';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { BackToTop } from './components/fx/BackToTop';
import { PointerGlow } from './components/fx/PointerGlow';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';

function PortfolioShell() {
  const { t } = usePreferences();
  const [projectsMode, setProjectsMode] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'list';
    }
    return 'showroom';
  });

  const handleEnterShowroom = useCallback(() => {
    setProjectsMode('showroom');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  }, []);

  const handleOpenCatalogGrid = useCallback(() => {
    setProjectsMode('list');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  }, []);

  return (
    <>
      <PointerGlow />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero
          onEnterShowroom={handleEnterShowroom}
          onOpenCatalogGrid={handleOpenCatalogGrid}
        />
        <About />
        <Experience />
        <Projects mode={projectsMode} setMode={setProjectsMode} />
        <Skills />
        <Education />
      </main>
      <Contact />
      <BackToTop label={t.nav.backToTop} />
    </>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <PortfolioShell />
    </PreferencesProvider>
  );
}
