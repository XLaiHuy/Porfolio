import { useEffect, useMemo, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './fx/Icons';
import { WordHeading } from './fx/Reveal';
import { SegmentedPill } from './fx/SegmentedPill';

function SystemDemoShowcase({ config, onZoom }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  const boxRef = useRef(null);
  const demos = config.demos ?? [];
  const activeDemo = demos[selectedIdx] ?? demos[0];
  const demoItems = useMemo(
    () => (config.demos ?? []).map((d) => ({ id: d.id, label: d.tabLabel })),
    [config.demos]
  );

  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry.isIntersecting)),
      { rootMargin: '140px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!activeDemo) return null;

  return (
    <div ref={boxRef} className="demo-box">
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
          {inView ? (
            <img
              src={activeDemo.src}
              alt={activeDemo.alt}
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                maxHeight: '24rem',
                objectFit: 'contain',
                background: '#ffffff',
                display: 'block',
              }}
            />
          ) : (
            <div
              aria-hidden="true"
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                maxHeight: '24rem',
                background: '#ffffff',
              }}
            />
          )}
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
  const chapters = t.experience.tabs ?? [];
  const [activeId, setActiveId] = useState(() => chapters[0]?.id ?? 'aibox');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const dialogRef = useRef(null);
  const chaptersRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (lightboxPhoto && !dlg.open) dlg.showModal();
    else if (!lightboxPhoto && dlg.open) dlg.close();
  }, [lightboxPhoto]);

  // Lightweight IntersectionObserver tracks whichever chapter sits centered during bi-directional scroll
  useEffect(() => {
    const container = chaptersRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return undefined;
    const nodes = container.querySelectorAll('[data-exp-chapter]');
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-exp-chapter');
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0.01 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [chapters.length]);

  const jumpToChapter = (id) => {
    setActiveId(id);
    document.getElementById(`exp-chapter-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="experience" className="section exp-section">
      <div className="container">
        <div className="exp-header scroll-glide-in">
          <WordHeading text={t.experience.sectionTitle} />
        </div>

        <div className="exp-journey">
          <div className="exp-scrolly-grid">
            <aside className="exp-sticky-rail">
              <div className="exp-role-card fx-card spotlight">
                <h3 className="exp-company">{t.experience.company}</h3>
                <p className="exp-role-title">{t.experience.role}</p>
                <p className="exp-role-period tabular-nums">{t.experience.period}</p>
              </div>

              <nav className="exp-rail-nav" aria-label={t.experience.chapterLabel}>
                <div className="exp-progress-track" aria-hidden="true">
                  <div className="exp-progress-fill" />
                </div>
                <ul className="exp-rail-list">
                  {chapters.map((chapter, idx) => {
                    const isActive = activeId === chapter.id;
                    const stepNum = chapter.step || String(idx + 1).padStart(2, '0');
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => jumpToChapter(chapter.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`exp-rail-link ${isActive ? 'is-active' : ''}`}
                        >
                          <span className="exp-rail-step tabular-nums">{stepNum}</span>
                          <span className="exp-rail-label">{chapter.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            <div ref={chaptersRef} className="exp-chapters">
              {chapters.map((chapter, idx) => {
                const stepNum = chapter.step || String(idx + 1).padStart(2, '0');
                return (
                  <article
                    key={chapter.id}
                    id={`exp-chapter-${chapter.id}`}
                    data-exp-chapter={chapter.id}
                    className="exp-chapter-card fx-card spotlight scroll-glide-tall"
                  >
                    <header className="exp-chapter-head">
                      <span className="exp-step-badge tabular-nums">{stepNum}</span>
                      <span className="exp-chapter-tag">{chapter.label}</span>
                    </header>

                    <h3 className="exp-chapter-heading">{chapter.heading}</h3>

                    <ul className="exp-bullets">
                      {chapter.bullets.map((b) => (
                        <li key={b} className="exp-bullet-item">
                          <Icon name="check" size={16} style={{ color: 'var(--link)', marginTop: '0.25rem', flexShrink: 0 }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {chapter.id === 'aibox' && (
                      <div className="exp-chapter-visual">
                        <h4 className="exp-visual-title">{t.experience.aiboxGalleryTitle}</h4>
                        <ul className="aef-gallery-grid">
                          {(t.experience.aiboxPhotos ?? []).map((photo) => (
                            <li key={photo.caption}>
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

                    {chapter.id === 'aef' && (
                      <div className="exp-chapter-visual">
                        <h4 className="exp-visual-title">{t.experience.galleryTitle}</h4>
                        <ul className="aef-gallery-grid">
                          {t.experience.photos.map((photo, pIdx) => (
                            <li key={photo.caption} className={pIdx === 0 || pIdx === 3 ? 'aef-gallery-wide' : undefined}>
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

                    {chapter.id === 'hud' && (
                      <div className="exp-chapter-visual">
                        <SystemDemoShowcase
                          config={t.experience.camSim}
                          onZoom={(item) => setLightboxPhoto({ src: item.src, alt: item.alt, caption: item.caption })}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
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
              style={{ maxHeight: '80dvh', width: '100%', height: 'auto', objectFit: 'contain', background: '#05051f' }}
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
