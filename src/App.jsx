import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import './App.css';
import { About } from './components/About';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { BackToTop } from './components/fx/BackToTop';
import { CurtainStage } from './components/fx/CurtainStage';
import { PointerGlow } from './components/fx/PointerGlow';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectDrawer } from './components/ProjectDrawer';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { runSoftViewTransition } from './utils/viewTransition';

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
        Skip to main content
      </a>
      <Header onOpenCommand={() => setPaletteOpen(true)} />
      <main id="main-content" className="curtain-deck">
        <CurtainStage index={1} hasNext surface="hero">
          <Hero onEnterShowroom={handleEnterShowroom} />
        </CurtainStage>

        <div id="experience" className="curtain-anchor" aria-hidden="true" />
        <CurtainStage index={2} hasNext surface="base">
          <About />
          <Experience />
        </CurtainStage>

        <div id="projects" className="curtain-anchor" aria-hidden="true" />
        <CurtainStage index={3} hasNext surface="navy">
          <Projects
            mode={projectsMode}
            setMode={handleSetMode}
            onSelectProject={setSelectedProject}
          />
        </CurtainStage>

        <div id="skills" className="curtain-anchor" aria-hidden="true" />
        <CurtainStage index={4} hasNext surface="muted">
          <Skills />
        </CurtainStage>

        <div id="education" className="curtain-anchor" aria-hidden="true" />
        <CurtainStage index={5} hasNext surface="base">
          <Education />
        </CurtainStage>

        <div id="contact" className="curtain-anchor" aria-hidden="true" />
        <CurtainStage index={6} surface="navy">
          <Contact />
        </CurtainStage>
      </main>
      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onEnterShowroom={handleEnterShowroom}
        onOpenCatalogGrid={handleOpenCatalogGrid}
        onSelectProject={setSelectedProject}
      />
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
