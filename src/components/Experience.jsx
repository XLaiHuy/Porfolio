import { useEffect, useMemo, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';
import { SegmentedPill } from './fx/SegmentedPill';

function SystemDemoShowcase({ config, onZoom }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const demos = config.demos ?? [];
  const activeDemo = demos[selectedIdx] ?? demos[0];
  const demoItems = useMemo(
    () => (config.demos ?? []).map((d) => ({ id: d.id, label: d.tabLabel })),
    [config.demos]
  );

  if (!activeDemo) return null;

  return (
    <div className="demo-box">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          padding: '0.75rem 1rem',
          borderBottom: '1px solid var(--border)',
          fontSize: '0.85rem',
          fontWeight: 700,
          color: 'var(--foreground)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name="camera" size={16} style={{ color: 'var(--link)' }} />
          <span>{config.title}</span>
        </span>
      </div>

      <div
        style={{
          padding: '0.6rem 0.9rem',
          borderBottom: '1px solid var(--border)',
          background: 'var(--muted)',
        }}
      >
        <SegmentedPill
          items={demoItems}
          activeId={activeDemo.id}
          onChange={(id) => {
            const idx = demos.findIndex((d) => d.id === id);
            if (idx >= 0) setSelectedIdx(idx);
          }}
          ariaLabel={config.title}
          roleMode="tablist"
          size="sm"
        />
      </div>

      <div style={{ padding: '0.9rem 1rem' }}>
        <button
          type="button"
          onClick={() => onZoom(activeDemo)}
          aria-label={activeDemo.alt}
          style={{
            position: 'relative',
            display: 'block',
            width: '100%',
            borderRadius: '0.7rem',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: '#ffffff',
            cursor: 'zoom-in',
          }}
        >
          <img
            src={activeDemo.src}
            alt={activeDemo.alt}
            decoding="async"
            style={{
              width: '100%',
              maxHeight: '24rem',
              objectFit: 'contain',
              background: '#ffffff',
              display: 'block',
            }}
          />
        </button>
        <p style={{ marginTop: '0.65rem', fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--muted-foreground)' }}>
          {activeDemo.caption}
        </p>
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
  const tabItems = useMemo(
    () => t.experience.tabs.map((tb) => ({ id: tb.id, label: tb.label })),
    [t.experience.tabs]
  );

  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="reveal-item exp-layout">
            <div>
              <WordHeading text={t.experience.title} />
              <p
                style={{
                  marginTop: '0.45rem',
                  fontSize: '0.9rem',
                  color: 'var(--link)',
                  fontWeight: 600,
                }}
              >
                {t.experience.roleLine}
              </p>
              <p className="section-subtitle">{t.experience.summary}</p>

              <div style={{ marginTop: '1.45rem' }}>
                <SegmentedPill
                  items={tabItems}
                  activeId={currentTab.id}
                  onChange={(id) => {
                    const idx = t.experience.tabs.findIndex((tb) => tb.id === id);
                    if (idx >= 0) setActiveTab(idx);
                  }}
                  ariaLabel="CyberTech Engineering Tracks"
                  roleMode="tablist"
                />
              </div>

              <div key={currentTab.id} className="exp-tab-panel" style={{ marginTop: '1.35rem' }}>
                <h3 style={{ fontSize: '1.14rem', fontWeight: 700, color: 'var(--foreground)', lineHeight: 1.35 }}>
                  {currentTab.heading}
                </h3>
                <ul style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {currentTab.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: 'flex',
                        gap: '0.6rem',
                        alignItems: 'flex-start',
                        fontSize: '0.93rem',
                        lineHeight: 1.6,
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      <Icon name="check" size={16} style={{ color: 'var(--link)', marginTop: '0.25rem' }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="fx-card spotlight" style={{ padding: '1.15rem' }}>
              {currentTab.id === 'aibox' && (
                <div key="aibox-visual" className="exp-tab-panel">
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '0.9rem' }}>
                    {t.experience.aiboxGalleryTitle}
                  </h3>
                  <ul className="aef-gallery-grid">
                    {(t.experience.aiboxPhotos ?? []).map((photo, idx) => (
                      <li key={photo.caption} className={idx === 0 ? 'aef-gallery-wide' : undefined}>
                        <button
                          type="button"
                          onClick={() => setLightboxPhoto(photo)}
                          className="aef-photo-btn aibox-photo-btn"
                          aria-label={photo.alt}
                        >
                          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                          <span className="aef-photo-cap">{photo.caption}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentTab.id === 'aef' && (
                <div key="aef-visual" className="exp-tab-panel">
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '0.9rem' }}>
                    {t.experience.galleryTitle}
                  </h3>
                  <ul className="aef-gallery-grid">
                    {t.experience.photos.map((photo, idx) => (
                      <li key={photo.caption} className={idx === 0 || idx === 3 ? 'aef-gallery-wide' : undefined}>
                        <button
                          type="button"
                          onClick={() => setLightboxPhoto(photo)}
                          className="aef-photo-btn"
                          aria-label={photo.alt}
                        >
                          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                          <span className="aef-photo-cap">{photo.caption}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentTab.id === 'hud' && (
                <div key="hud-visual" className="exp-tab-panel">
                  <SystemDemoShowcase
                    config={t.experience.camSim}
                    onZoom={(item) => setLightboxPhoto({ src: item.src, alt: item.alt, caption: item.caption })}
                  />
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={lightboxPhoto?.alt || 'Photo preview'}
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
              aria-label={t.projectsSection.showroom.close}
              style={{
                position: 'absolute',
                right: '0.85rem',
                top: '0.85rem',
                width: '2.35rem',
                height: '2.35rem',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.82)',
                color: '#ffffff',
                display: 'grid',
                placeItems: 'center',
                border: '1px solid rgba(255,255,255,0.22)',
              }}
            >
              <Icon name="close" size={17} />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              style={{ maxHeight: '80dvh', width: '100%', objectFit: 'contain', background: '#05051f' }}
            />
            <p style={{ padding: '0.9rem 1.2rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>
              {lightboxPhoto.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
