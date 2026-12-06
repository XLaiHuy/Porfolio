import { useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { TECH_MARQUEE } from '../data/portfolioData';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';

export function Skills() {
  const { t } = usePreferences();
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="section band-tint">
      <div className="container">
        <Reveal>
          <div
            className="reveal-item"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <WordHeading text={t.skills.title} />
              <p className="section-subtitle">{t.skills.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.48rem 0.9rem',
                borderRadius: '999px',
                border: '1px solid var(--border)',
                background: 'var(--card)',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              <Icon name={paused ? 'play' : 'pause'} size={14} />
              <span>{paused ? t.skills.resumeMarquee : t.skills.pauseMarquee}</span>
            </button>
          </div>
        </Reveal>

        <div className="marquee" data-paused={paused ? 'true' : 'false'} style={{ marginBottom: '2.5rem' }}>
          <div className="marquee-track">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                style={{
                  padding: '0.55rem 1.1rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border)',
                  background: 'var(--card)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                  whiteSpace: 'nowrap',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(17.5rem, 1fr))' }}>
            {t.skills.groups.map((grp, idx) => (
              <div
                key={grp.title}
                style={{ '--i': idx + 1, padding: '1.5rem' }}
                className="reveal-item fx-card spotlight"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1rem' }}>
                  <span
                    style={{
                      width: '2.4rem',
                      height: '2.4rem',
                      borderRadius: '0.7rem',
                      background: 'linear-gradient(135deg, var(--color-brand-600), var(--color-glow))',
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon name={grp.icon} size={18} />
                  </span>
                  <h3 style={{ fontSize: '1.04rem', fontWeight: 700, lineHeight: 1.3 }}>{grp.title}</h3>
                </div>

                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {grp.items.map((sk) => (
                    <li
                      key={sk}
                      style={{
                        padding: '0.3rem 0.7rem',
                        borderRadius: '999px',
                        border: '1px solid var(--border)',
                        background: 'var(--muted)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: 'var(--foreground)',
                      }}
                    >
                      {sk}
                    </li>
                  ))}
                </ul>
                <span aria-hidden="true" className="fx-bar" style={{ marginTop: '1.25rem' }} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
