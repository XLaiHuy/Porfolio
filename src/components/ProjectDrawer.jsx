import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { SOLUTION_HALLS } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { Icon } from './fx/Icons';

export function ProjectDrawer({ project, onClose }) {
  const { lang, t } = usePreferences();
  const dialogRef = useRef(null);
  const lightboxRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const [visualState, setVisualState] = useState({ projectId: null, idx: 0 });
  const [zoomed, setZoomed] = useState(false);

  const visualIdx = visualState.projectId === project?.id ? visualState.idx : 0;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (project && !dlg.open) {
      lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dlg.showModal();
      window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    } else if (!project && dlg.open) {
      dlg.close();
      lastFocusedRef.current?.focus?.();
      lastFocusedRef.current = null;
    }
  }, [project]);

  useEffect(() => {
    const lb = lightboxRef.current;
    if (!lb) return;
    if (zoomed && !lb.open) {
      lb.showModal();
    } else if (!zoomed && lb.open) {
      lb.close();
    }
  }, [zoomed]);

  const hall = project ? SOLUTION_HALLS.find((h) => h.id === project.hallId) : null;
  const visuals = project
    ? project.visuals && project.visuals.length > 0
      ? project.visuals
      : [{ src: project.cover, label: { en: 'System Preview', vi: 'Giao diện / Sơ đồ' } }]
    : [];

  const activeVisual = visuals[visualIdx] ?? visuals[0];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={project ? 'drawer-project-title' : undefined}
      onClose={() => {
        setZoomed(false);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="sr-drawer-dialog"
    >
      {project && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.8rem 1.25rem',
                borderBottom: '1px solid var(--border)',
                background: 'var(--card)',
              }}
            >
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--link)',
                }}
              >
                {hall ? hall.title[lang] : project.title[lang]}
              </span>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.projectsSection.showroom.close}
                style={{
                  width: '2.1rem',
                  height: '2.1rem',
                  borderRadius: '999px',
                  background: 'var(--muted)',
                  color: 'var(--foreground)',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid var(--border)',
                }}
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            {activeVisual && (
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  background: '#05051f',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label={lang === 'vi' ? 'Phóng to' : 'Expand image'}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    padding: '0.5rem',
                    cursor: 'zoom-in',
                  }}
                >
                  <img
                    src={activeVisual.src}
                    alt={`${project.title[lang]} — ${activeVisual.label[lang]}`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label={lang === 'vi' ? 'Phóng to' : 'Expand'}
                  style={{
                    position: 'absolute',
                    right: '0.7rem',
                    bottom: '0.7rem',
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '999px',
                    background: 'rgba(15, 23, 42, 0.82)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon name="expand" size={14} />
                </button>
              </div>
            )}

            {visuals.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  padding: '0.65rem 1.25rem',
                  background: 'var(--muted)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {visuals.map((v, idx) => (
                  <button
                    key={`${project.id}-${idx}`}
                    type="button"
                    onClick={() => setVisualState({ projectId: project.id, idx })}
                    className="demo-tab-btn"
                    aria-selected={idx === visualIdx}
                  >
                    {v.label[lang]}
                  </button>
                ))}
              </div>
            )}

            <div style={{ padding: '1.4rem 1.35rem' }}>
              <h2
                id="drawer-project-title"
                style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.25 }}
              >
                {project.title[lang]}
              </h2>
              <p style={{ marginTop: '0.3rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--link)' }}>
                {project.tagline[lang]}
              </p>

              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.8rem' }}>
                {project.platforms.map((p) => (
                  <li
                    key={p}
                    style={{
                      borderRadius: '999px',
                      background: 'var(--accent)',
                      border: '1px solid var(--accent-border)',
                      padding: '0.18rem 0.6rem',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--link)',
                    }}
                  >
                    {p}
                  </li>
                ))}
              </ul>

              <p style={{ marginTop: '0.95rem', fontSize: '0.92rem', lineHeight: 1.65, color: 'var(--muted-foreground)' }}>
                {project.summary[lang]}
              </p>

              <div style={{ marginTop: '1.35rem' }}>
                <h3
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--muted-foreground)',
                    marginBottom: '0.6rem',
                  }}
                >
                  {t.projectsSection.showroom.tabs.metrics}
                </h3>
                <div style={{ display: 'grid', gap: '0.6rem', gridTemplateColumns: 'repeat(2, 1fr)' }}>
                  {project.metrics.map((m) => (
                    <div
                      key={m.label[lang]}
                      style={{
                        borderRadius: '0.75rem',
                        border: '1px solid var(--border)',
                        background: 'var(--muted)',
                        padding: '0.68rem 0.85rem',
                      }}
                    >
                      <p style={{ fontSize: '0.74rem', color: 'var(--muted-foreground)' }}>{m.label[lang]}</p>
                      <p
                        className="tabular-nums"
                        style={{
                          fontSize: '0.96rem',
                          fontWeight: 700,
                          color: 'var(--link)',
                          marginTop: '0.18rem',
                        }}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '1.35rem' }}>
                <h3
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--muted-foreground)',
                    marginBottom: '0.65rem',
                  }}
                >
                  {t.projectsSection.showroom.tabs.pipeline}
                </h3>
                <ol style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {project.pipeline[lang].map((step, idx) => (
                    <li
                      key={step.title}
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        borderRadius: '0.75rem',
                        border: '1px solid var(--border)',
                        background: 'var(--background)',
                        padding: '0.72rem 0.85rem',
                      }}
                    >
                      <span
                        className="tabular-nums"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'var(--link)',
                          flexShrink: 0,
                          paddingTop: '0.1rem',
                        }}
                      >
                        {idx + 1}.
                      </span>
                      <div>
                        <p style={{ fontSize: '0.89rem', fontWeight: 700, color: 'var(--foreground)' }}>{step.title}</p>
                        <p style={{ fontSize: '0.82rem', color: 'var(--muted-foreground)', marginTop: '0.15rem', lineHeight: 1.55 }}>
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div style={{ marginTop: '1.35rem' }}>
                <h3
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--muted-foreground)',
                    marginBottom: '0.55rem',
                  }}
                >
                  {t.projectsSection.showroom.stackLabel}
                </h3>
                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.tech.map((tk) => (
                    <li
                      key={tk}
                      style={{
                        borderRadius: '999px',
                        border: '1px solid var(--border)',
                        background: 'var(--muted)',
                        padding: '0.24rem 0.65rem',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: 'var(--foreground)',
                      }}
                    >
                      {tk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.6rem',
              borderTop: '1px solid var(--border)',
              background: 'var(--card)',
              padding: '0.9rem 1.25rem',
            }}
          >
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ flex: 1, borderRadius: '999px' }}
                onClick={() => trackEvent('project_live_demo', { project: project.id, source: 'drawer' })}
              >
                <span>{t.projectsSection.liveDemoBtn}</span>
                <Icon name="external" size={15} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ flex: 1, borderRadius: '999px' }}
                onClick={() => trackEvent('project_github', { project: project.id, source: 'drawer' })}
              >
                <Icon name="github" size={16} />
                <span>{t.projectsSection.githubBtn}</span>
              </a>
            )}
            {!project.demo && !project.github && (
              <a
                href="#experience"
                onClick={onClose}
                className="btn-primary"
                style={{ flex: 1, borderRadius: '999px' }}
              >
                <span>{lang === 'vi' ? 'Xem phần thực tập CyberTech' : 'View CyberTech Experience'}</span>
                <Icon name="arrowRight" size={15} />
              </a>
            )}
          </div>
        </>
      )}

      <dialog
        ref={lightboxRef}
        closedby="any"
        aria-label={activeVisual ? `${project?.title?.[lang]} — ${activeVisual.label[lang]}` : 'Image preview'}
        onClose={() => setZoomed(false)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setZoomed(false);
        }}
        className="lightbox-dialog"
      >
        {project && activeVisual && zoomed && (
          <div style={{ position: 'relative', background: '#05051f' }}>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label={t.projectsSection.showroom.close}
              style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                zIndex: 4,
                width: '2.35rem',
                height: '2.35rem',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.24)',
                color: '#ffffff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="close" size={16} />
            </button>

            <img
              src={activeVisual.src}
              alt={`${project.title[lang]} — ${activeVisual.label[lang]}`}
              style={{
                maxWidth: '94vw',
                maxHeight: '80dvh',
                width: 'auto',
                height: 'auto',
                display: 'block',
                marginInline: 'auto',
                objectFit: 'contain',
              }}
            />

            <div
              style={{
                padding: '0.85rem 1.25rem',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>
                {project.title[lang]}
              </span>
              <span style={{ fontSize: '0.82rem', color: '#7dd3fc' }}>
                {activeVisual.label[lang]}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </dialog>
  );
}
