import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';

/* Adapted directly from cybertech.com.vn CameraSimulator (module 403472) */
function buildAlertEntry(step, events) {
  const camId = (step % 4) + 1;
  const ev = events[(step + 3 * camId) % events.length];
  return {
    id: step,
    cam: camId,
    time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
    text: ev.label,
    tone: ev.tone,
  };
}

function CameraHudSimulator({ config }) {
  const [tick, setTick] = useState(0);
  const [alerts, setAlerts] = useState(() => [
    buildAlertEntry(3, config.events),
    buildAlertEntry(2, config.events),
    buildAlertEntry(1, config.events),
  ]);
  const [focusedCam, setFocusedCam] = useState(null);
  const containerRef = useRef(null);
  const visibleRef = useRef(false);
  const tickRef = useRef(3);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      if (!visibleRef.current || document.hidden) return;
      tickRef.current += 1;
      const next = tickRef.current;
      setTick(next);
      setAlerts((curr) => [buildAlertEntry(next, config.events), ...curr].slice(0, 3));
    }, 1500);
    return () => clearInterval(id);
  }, [config.events]);

  return (
    <div ref={containerRef} className="cam-sim-box">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          padding: '0.75rem 1rem',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          fontSize: '0.82rem',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
          <Icon name="camera" size={16} style={{ color: 'var(--color-glow)' }} />
          <span>{config.title}</span>
        </span>
        <span
          style={{
            borderRadius: '999px',
            background: 'rgba(245, 158, 11, 0.16)',
            color: '#fbbf24',
            padding: '0.18rem 0.6rem',
            fontSize: '0.72rem',
            fontWeight: 700,
          }}
        >
          {config.badge}
        </span>
      </div>

      <div className="cam-sim-grid">
        <div className="cam-tiles">
          {[1, 2, 3, 4].map((cam) => {
            const ev = config.events[(tick + 3 * cam) % config.events.length];
            const x = 8 + ((7 * tick + 29 * cam) % 30);
            const y = 30 + ((3 * tick + 11 * cam) % 24);
            return (
              <button
                key={cam}
                type="button"
                onClick={() => setFocusedCam(focusedCam === cam ? null : cam)}
                aria-pressed={focusedCam === cam}
                className="cam-tile"
                style={{
                  boxShadow: focusedCam === cam ? 'inset 0 0 0 2px #2dd4bf' : 'none',
                }}
              >
                <div className="cam-tile-grid" aria-hidden="true" />
                <span
                  style={{
                    position: 'absolute',
                    left: '0.45rem',
                    top: '0.4rem',
                    borderRadius: '4px',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '0.1rem 0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                  }}
                >
                  CAM 0{cam}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    right: '0.45rem',
                    top: '0.4rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: '#f87171',
                  }}
                >
                  ● {config.live}
                </span>
                <span
                  aria-hidden="true"
                  className={`cam-bbox ${ev.tone === 'alert' ? 'alert' : ''}`}
                  style={{ left: `${x}%`, top: `${y}%`, width: '32%', height: '30%' }}
                >
                  <span className="cam-bbox-lbl">{ev.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="cam-log-panel">
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              fontWeight: 700,
              marginBottom: '0.55rem',
            }}
          >
            <Icon name="shield" size={14} style={{ color: '#fbbf24' }} />
            <span>{config.alertsTitle}</span>
          </p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.72rem' }} aria-live="polite">
            {alerts.map((al) => (
              <li
                key={al.id}
                style={{
                  borderRadius: '0.5rem',
                  border: `1px solid ${al.tone === 'alert' ? 'rgba(239,68,68,0.4)' : 'rgba(34,197,94,0.35)'}`,
                  background: al.tone === 'alert' ? 'rgba(239,68,68,0.12)' : 'rgba(34,197,94,0.1)',
                  padding: '0.4rem 0.58rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.65)', display: 'block', lineHeight: 1.25 }}>
                  {al.time} · CAM 0{al.cam}
                </span>
                <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '0.12rem' }}>
                  {al.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        style={{
          padding: '0.5rem 0.9rem',
          borderTop: '1px solid rgba(255,255,255,0.12)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: '#5eead4',
        }}
      >
        {config.telemetry}
      </div>
    </div>
  );
}

export function Experience() {
  const { t } = usePreferences();
  const [activeTab, setActiveTab] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (lightboxPhoto && !dlg.open) dlg.showModal();
    else if (!lightboxPhoto && dlg.open) dlg.close();
  }, [lightboxPhoto]);

  const currentTab = t.experience.tabs[activeTab] ?? t.experience.tabs[0];

  return (
    <section id="experience" className="section band-navy">
      <div className="container">
        <Reveal>
          <div className="reveal-item exp-layout">
            <div>
              <WordHeading text={t.experience.title} />
              <p
                style={{
                  marginTop: '0.45rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--color-brand-300)',
                  fontWeight: 600,
                }}
              >
                {t.experience.period}
              </p>
              <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
                {t.experience.summary}
              </p>

              <div role="tablist" aria-label="CyberTech Engineering Tracks" className="tab-strip" style={{ marginTop: '1.75rem' }}>
                {t.experience.tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeTab}
                    onClick={() => setActiveTab(idx)}
                    className="tab-btn"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.35 }}>
                  {currentTab.heading}
                </h3>
                <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {currentTab.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: 'flex',
                        gap: '0.65rem',
                        alignItems: 'flex-start',
                        fontSize: '0.94rem',
                        color: 'rgba(244,247,255,0.84)',
                      }}
                    >
                      <Icon name="check" size={16} style={{ color: 'var(--color-glow)', marginTop: '0.25rem' }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {currentTab.id === 'hud' && (
                  <div style={{ marginTop: '1.35rem' }}>
                    <CameraHudSimulator config={t.experience.camSim} />
                  </div>
                )}
              </div>
            </div>

            <div>
              <div
                style={{
                  borderRadius: 'var(--radius-panel)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.04)',
                  padding: '1.25rem',
                }}
              >
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
                  {t.experience.galleryTitle}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.68)', marginTop: '0.25rem', marginBottom: '1rem' }}>
                  {t.experience.galleryHint}
                </p>

                <ul className="aef-gallery-grid">
                  {t.experience.photos.map((photo, idx) => (
                    <li key={photo.caption} className={idx === 0 ? 'aef-gallery-first' : ''}>
                      <button
                        type="button"
                        onClick={() => setLightboxPhoto(photo)}
                        className="aef-photo-btn"
                        aria-label={photo.alt}
                      >
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                        <span className="aef-photo-cap">{photo.caption}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={lightboxPhoto?.alt || 'Field deployment photo'}
        onClose={() => setLightboxPhoto(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxPhoto(null);
        }}
        className="lightbox-dialog"
      >
        {lightboxPhoto && (
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              style={{
                position: 'absolute',
                right: '0.85rem',
                top: '0.85rem',
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '999px',
                background: 'rgba(5,5,31,0.78)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                border: '1px solid rgba(255,255,255,0.25)',
              }}
            >
              <Icon name="close" size={18} />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              style={{ maxHeight: '80dvh', width: '100%', objectFit: 'contain', background: '#05051f' }}
            />
            <p style={{ padding: '0.9rem 1.2rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.88)' }}>
              {lightboxPhoto.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
