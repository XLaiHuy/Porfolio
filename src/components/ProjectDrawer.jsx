import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { SOLUTION_HALLS } from '../data/portfolioData';
import { Icon } from './fx/Icons';

export function ProjectDrawer({ project, onClose }) {
  const { lang, t } = usePreferences();
  const dialogRef = useRef(null);
  const lightboxRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [visualState, setVisualState] = useState({ projectId: null, idx: 0 });
  const [zoomed, setZoomed] = useState(false);

  const visualIdx = visualState.projectId === project?.id ? visualState.idx : 0;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (project && !dlg.open) {
      dlg.showModal();
      closeBtnRef.current?.focus();
    } else if (!project && dlg.open) {
      dlg.close();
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
            {/* Browser-framed visual showcase header with 100% Authentic Repo Visuals */}
            <div
              style={{
                position: 'relative',
                background: 'linear-gradient(135deg, #090d16, #065f46)',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 1rem',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(6,9,15,0.72)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: '0.6rem', height: '0.6rem', borderRadius: '999px', background: '#ef4444' }} />
                  <span style={{ width: '0.6rem', height: '0.6rem', borderRadius: '999px', background: '#f59e0b' }} />
                  <span style={{ width: '0.6rem', height: '0.6rem', borderRadius: '999px', background: '#22c55e' }} />
                  {hall && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#5eead4',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {hall.title[lang]}
                    </span>
                  )}
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t.projectsSection.showroom.close}
                  style={{
                    width: '2.1rem',
                    height: '2.1rem',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <Icon name="close" size={16} />
                </button>
              </div>

              {activeVisual && (
                <div style={{ position: 'relative', aspectRatio: '16 / 10', background: '#06090f' }}>
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={lang === 'vi' ? 'Phóng to toàn màn hình' : 'Expand full resolution'}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '100%',
                      padding: '0.45rem',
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
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      bottom: '0.75rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.32rem 0.7rem',
                      borderRadius: '999px',
                      background: 'rgba(6, 9, 15, 0.86)',
                      border: '1px solid rgba(45, 212, 191, 0.45)',
                      backdropFilter: 'blur(8px)',
                      color: '#ccfbf1',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                    }}
                  >
                    <Icon name="expand" size={13} />
                    <span>{lang === 'vi' ? 'Phóng to toàn màn hình' : 'Expand full view'}</span>
                  </button>
                </div>
              )}

              {visuals.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    padding: '0.6rem 1rem',
                    background: 'rgba(6,9,15,0.6)',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {visuals.map((v, idx) => (
                    <button
                      key={v.label[lang]}
                      type="button"
                      onClick={() => setVisualState({ projectId: project.id, idx })}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.32rem 0.75rem',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        border: idx === visualIdx ? '1px solid #2dd4bf' : '1px solid rgba(255,255,255,0.18)',
                        background: idx === visualIdx ? 'rgba(45,212,191,0.2)' : 'rgba(255,255,255,0.06)',
                        color: idx === visualIdx ? '#ccfbf1' : 'rgba(255,255,255,0.75)',
                      }}
                    >
                      <span>{v.label[lang]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ padding: '1.5rem' }}>
              <h2
                id="drawer-project-title"
                style={{ fontSize: '1.55rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.2 }}
              >
                {project.title[lang]}
              </h2>
              <p style={{ marginTop: '0.45rem', fontSize: '0.92rem', fontWeight: 600, color: '#5eead4' }}>
                {project.tagline[lang]}
              </p>

              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.9rem' }}>
                {project.platforms.map((p) => (
                  <li
                    key={p}
                    style={{
                      borderRadius: '999px',
                      background: 'rgba(16,185,129,0.16)',
                      border: '1px solid rgba(52,211,153,0.32)',
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: '#a7f3d0',
                    }}
                  >
                    {p}
                  </li>
                ))}
              </ul>

              <p style={{ marginTop: '1rem', fontSize: '0.92rem', lineHeight: 1.68, color: 'rgba(255,255,255,0.82)' }}>
                {project.summary[lang]}
              </p>

              {/* Verified Benchmarks */}
              <div style={{ marginTop: '1.4rem' }}>
                <h3
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.58)',
                    marginBottom: '0.65rem',
                  }}
                >
                  {t.projectsSection.showroom.tabs.metrics}
                </h3>
                <div style={{ display: 'grid', gap: '0.65rem', gridTemplateColumns: 'repeat(2, 1fr)' }}>
                  {project.metrics.map((m) => (
                    <div
                      key={m.label[lang]}
                      style={{
                        borderRadius: '0.75rem',
                        border: '1px solid rgba(255,255,255,0.14)',
                        background: 'rgba(255,255,255,0.05)',
                        padding: '0.7rem 0.85rem',
                      }}
                    >
                      <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)' }}>{m.label[lang]}</p>
                      <p
                        className="tabular-nums"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.98rem',
                          fontWeight: 700,
                          color: '#34d399',
                          marginTop: '0.2rem',
                        }}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Step System Flow */}
              <div style={{ marginTop: '1.5rem' }}>
                <h3
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.58)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {t.projectsSection.showroom.tabs.pipeline}
                </h3>
                <ol style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {project.pipeline[lang].map((step, idx) => (
                    <li
                      key={step.title}
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        borderRadius: '0.8rem',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.04)',
                        padding: '0.75rem 0.85rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          color: '#2dd4bf',
                          flexShrink: 0,
                          paddingTop: '0.1rem',
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{step.title}</p>
                        <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)', marginTop: '0.15rem' }}>
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Stack */}
              <div style={{ marginTop: '1.4rem' }}>
                <h3
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.58)',
                    marginBottom: '0.6rem',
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
                        background: 'rgba(255,255,255,0.1)',
                        padding: '0.24rem 0.65rem',
                        fontSize: '0.75rem',
                        color: 'rgba(255,255,255,0.88)',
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
              gap: '0.65rem',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              background: '#06090f',
              padding: '0.95rem 1.25rem',
            }}
          >
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white-pill"
                style={{ flex: 1 }}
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
                className="btn-primary"
                style={{ flex: 1, borderRadius: '999px', height: '2.85rem' }}
              >
                <Icon name="github" size={16} />
                <span>{t.projectsSection.githubBtn}</span>
              </a>
            )}
            {!project.demo && !project.github && (
              <a
                href="#experience"
                onClick={onClose}
                className="btn-white-pill"
                style={{ flex: 1 }}
              >
                <span>{lang === 'vi' ? 'Xem triển khai thực tế tại CyberTech' : 'Inspect CyberTech Deployment Evidence'}</span>
                <Icon name="arrowRight" size={15} />
              </a>
            )}
          </div>
        </>
      )}

      {/* Full-Resolution Lightbox Modal inside top-layer Drawer */}
      <dialog
        ref={lightboxRef}
        closedby="any"
        aria-label={activeVisual ? `${project?.title?.[lang]} — ${activeVisual.label[lang]}` : 'Full resolution visual'}
        onClose={() => setZoomed(false)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setZoomed(false);
        }}
        className="lightbox-dialog"
      >
        {project && activeVisual && zoomed && (
          <div style={{ position: 'relative', background: '#06090f' }}>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label={t.projectsSection.showroom.close}
              style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                zIndex: 4,
                width: '2.4rem',
                height: '2.4rem',
                borderRadius: '999px',
                background: 'rgba(9, 13, 22, 0.88)',
                border: '1px solid rgba(45, 212, 191, 0.45)',
                color: '#fff',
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
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
                {project.title[lang]}
              </span>
              <span style={{ fontSize: '0.82rem', color: '#5eead4', fontFamily: 'var(--font-mono)' }}>
                {activeVisual.label[lang]}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </dialog>
  );
}
