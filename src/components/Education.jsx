import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';
import { EducationGlowDecor } from './fx/SectionDecor';

export function Education() {
  const { t } = usePreferences();
  const [activePhoto, setActivePhoto] = useState(null);
  const [extraIdx, setExtraIdx] = useState(0);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activePhoto && !dlg.open) dlg.showModal();
    else if (!activePhoto && dlg.open) dlg.close();
  }, [activePhoto]);

  const openPhoto = (item) => {
    setExtraIdx(0);
    setActivePhoto(item);
  };

  const lightboxGallery = activePhoto?.extraPhotos ?? null;
  const activeSrc = lightboxGallery ? lightboxGallery[extraIdx]?.src ?? activePhoto.src : activePhoto?.src;

  return (
    <section data-section-id="education" className="section education-section">
      <EducationGlowDecor />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <Reveal>
          <div className="reveal-item edu-top-grid">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: '1.25rem' }}>
              <div>
                <WordHeading text={t.education.title} />

                <div className="fx-card spotlight scroll-glide" style={{ marginTop: '1.35rem', padding: '1.35rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.3 }}>
                    {t.education.degree}
                  </h3>
                  <p style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--link)', marginTop: '0.3rem' }}>
                    {t.education.faculty}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--muted-foreground)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {t.education.timeline}
                  </p>
                  <span aria-hidden="true" className="fx-bar" style={{ marginTop: '1rem' }} />
                </div>
              </div>

              <div>
                <a
                  href={PROFILE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary magnetic"
                >
                  <span>{t.education.linkedInBtn}</span>
                  <Icon name="external" size={15} />
                </a>
              </div>
            </div>

            <div className="edu-honors-grid">
              {t.education.honors.map((h) => (
                <div
                  key={h.title}
                  className={`fx-card spotlight tilt scroll-glide ${h.featured ? 'edu-honor-featured' : ''}`}
                  style={{ padding: '1.2rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span
                      className="fx-icon"
                      style={{
                        width: '1.95rem',
                        height: '1.95rem',
                        borderRadius: '0.55rem',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon name={h.icon} size={15} />
                    </span>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--foreground)', lineHeight: 1.35 }}>
                      {h.title}
                    </h4>
                  </div>
                  <p style={{ marginTop: '0.45rem', fontSize: '0.84rem', color: 'var(--muted-foreground)', lineHeight: 1.55 }}>
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-item milestones-showcase">
            <h3 className="scroll-glide" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.55rem)', fontWeight: 800, color: 'var(--foreground)', marginBottom: '1.25rem' }}>
              {t.education.milestonesHeading}
            </h3>

            <div className="milestones-grid">
              {t.education.milestones.map((item) => (
                <article key={item.title} className="fx-card spotlight tilt milestone-card scroll-glide">
                  <button
                    type="button"
                    className="milestone-img-wrap"
                    onClick={() => openPhoto(item)}
                    aria-label={item.alt}
                  >
                    <img
                      src={item.bg}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="milestone-bg-static"
                    />
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="milestone-img"
                    />
                    <span className="milestone-expand" aria-hidden="true">
                      <Icon name="expand" size={15} />
                    </span>
                  </button>

                  <div className="milestone-body">
                    <h4>{item.title}</h4>
                    <p>{item.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={activePhoto?.title || t.education.milestonesHeading}
        onClose={() => setActivePhoto(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActivePhoto(null);
        }}
        className="lightbox-dialog"
      >
        {activePhoto && (
          <div style={{ position: 'relative', overscrollBehavior: 'contain' }}>
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label={t.projectsSection.showroom.close}
              style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                zIndex: 5,
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '999px',
                background: 'rgba(9, 9, 13, 0.84)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.22)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="close" size={16} />
            </button>
            <img
              src={activeSrc}
              alt={activePhoto.alt}
              style={{ width: '100%', maxHeight: '72dvh', objectFit: 'contain', background: '#05051f' }}
            />
            <div style={{ padding: '1rem 1.35rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              {lightboxGallery && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
                  {lightboxGallery.map((sub, sIdx) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => setExtraIdx(sIdx)}
                      style={{
                        borderRadius: '999px',
                        padding: '0.3rem 0.75rem',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        border: extraIdx === sIdx ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.2)',
                        background: extraIdx === sIdx ? 'rgba(10, 112, 184, 0.34)' : 'rgba(255,255,255,0.06)',
                        color: extraIdx === sIdx ? '#dff2fe' : 'rgba(244,247,255,0.82)',
                      }}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>{activePhoto.title}</h4>
              <p style={{ marginTop: '0.25rem', fontSize: '0.88rem', color: 'rgba(244, 244, 245, 0.82)' }}>
                {activePhoto.caption}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
