import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';

export function Education() {
  const { t } = usePreferences();
  const [activePhoto, setActivePhoto] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activePhoto && !dlg.open) dlg.showModal();
    else if (!activePhoto && dlg.open) dlg.close();
  }, [activePhoto]);

  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="reveal-item edu-top-grid">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.35rem' }}>
              <div>
                <WordHeading text={t.education.title} />
                <p className="section-subtitle">{t.education.subtitle}</p>

                <div className="fx-card spotlight" style={{ marginTop: '1.5rem', padding: '1.45rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--foreground)' }}>
                    {t.education.degree}
                  </h3>
                  <p style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--link)', marginTop: '0.2rem' }}>
                    {t.education.university}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      color: 'var(--muted-foreground)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {t.education.timeline}
                  </p>
                </div>
              </div>

              <div>
                <a
                  href={PROFILE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary magnetic"
                >
                  <span>{t.education.linkedInBtn}</span>
                  <Icon name="external" size={16} />
                </a>
              </div>
            </div>

            <div className="edu-honors-grid">
              {t.education.honors.map((h) => (
                <div key={h.title} className="fx-card spotlight" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--link)' }}>
                    <Icon name={h.icon} size={18} />
                    <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--foreground)' }}>{h.title}</h4>
                  </div>
                  <p style={{ marginTop: '0.5rem', fontSize: '0.84rem', color: 'var(--muted-foreground)', lineHeight: 1.55 }}>
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-item milestones-showcase">
            <div className="milestones-header">
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.75rem)', fontWeight: 800, color: 'var(--foreground)' }}>
                {t.education.milestonesHeading}
              </h3>
              <p style={{ marginTop: '0.3rem', fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>
                {t.education.milestonesHint}
              </p>
            </div>

            <div className="milestones-grid">
              {t.education.milestones.map((item) => (
                <article key={item.badge} className="fx-card spotlight milestone-card">
                  <button
                    type="button"
                    className="milestone-img-wrap"
                    onClick={() => setActivePhoto(item)}
                    aria-label={`${item.title} — ${item.badge}`}
                  >
                    <img src={item.src} alt="" aria-hidden="true" className="milestone-bg-blur" />
                    <img src={item.src} alt={item.alt} loading="lazy" className="milestone-img" />
                    <span className="milestone-badge">{item.badge}</span>
                    <span className="milestone-expand" aria-hidden="true">
                      <Icon name="expand" size={16} />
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
                background: 'rgba(6, 9, 15, 0.78)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.22)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="close" size={16} />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              style={{ width: '100%', maxHeight: '72dvh', objectFit: 'contain', background: '#06090f' }}
            />
            <div style={{ padding: '1rem 1.35rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              <span
                style={{
                  display: 'inline-block',
                  marginBottom: '0.4rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#5eead4',
                }}
              >
                {activePhoto.badge}
              </span>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{activePhoto.title}</h4>
              <p style={{ marginTop: '0.25rem', fontSize: '0.88rem', color: 'rgba(237,244,241,0.82)' }}>
                {activePhoto.caption}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
