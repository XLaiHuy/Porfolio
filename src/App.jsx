import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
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
import { runSoftViewTransition } from './utils/viewTransition';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ProjectDrawer = lazy(() =>
  import('./components/ProjectDrawer').then((m) => ({ default: m.ProjectDrawer }))
);

function PortfolioShell() {
  const { t } = usePreferences();
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectsMode, setProjectsMode] = useState('showroom');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSetMode = useCallback((nextMode) => {
    runSoftViewTransition(() => setProjectsMode(nextMode));
  }, []);

  const handleEnterShowroom = useCallback(() => {
    handleSetMode('showroom');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, [handleSetMode]);

  const handleOpenCatalogGrid = useCallback(() => {
    handleSetMode('list');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, [handleSetMode]);

  return (
    <>
      <PointerGlow />
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <Header onOpenCommand={() => setPaletteOpen(true)} />
      <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
        <Hero onEnterShowroom={handleEnterShowroom} />
        <About />
        <Experience />
        <Projects
          mode={projectsMode}
          setMode={handleSetMode}
          onSelectProject={setSelectedProject}
        />
        <Skills />
        <Education />
      </main>
      <Suspense fallback={null}>
        <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onEnterShowroom={handleEnterShowroom}
            onOpenCatalogGrid={handleOpenCatalogGrid}
            onSelectProject={setSelectedProject}
          />
        )}
      </Suspense>
      <Contact />
      <BackToTop label={t.nav.backToTop} />
    </>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <PortfolioShell />
      <Analytics />
      <SpeedInsights />
    </PreferencesProvider>
  );
}
