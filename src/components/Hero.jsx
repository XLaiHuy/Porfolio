import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { Aurora } from './fx/Aurora';
import { HeroNeuralCore } from './fx/HeroNeuralCore';
import { Icon } from './fx/Icons';
import { NetworkCanvas } from './fx/NetworkCanvas';

export function Hero({ onEnterShowroom, onOpenCatalogGrid }) {
  const { lang, t } = usePreferences();

  return (
    <section id="top" className="hero-section bg-hero">
      <div style={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <NetworkCanvas density={0.74} />
        <Aurora grid={true} />
        <div
          style={{
            position: 'absolute',
            insetInline: 0,
            bottom: 0,
            height: '4.5rem',
            background: 'linear-gradient(to top, var(--hero-bg), transparent)',
          }}
        />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <span className="hero-live-dot" aria-hidden="true" />
            <span>{t.hero.status}</span>
          </div>

          <h1 className="hero-h1 hero-in">
            <span>{t.hero.titlePrimary}</span>
            <br />
            <span
              className="gradient-text"
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)',
                display: 'inline-block',
                marginTop: '0.28rem',
              }}
            >
              {t.hero.titleGradient}
            </span>
          </h1>

          <p className="hero-lead">{t.hero.lead}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.85rem' }}>
            <button type="button" onClick={onEnterShowroom} className="btn-primary magnetic">
              <Icon name="box" size={16} />
              <span>{t.hero.ctaShowroom}</span>
            </button>
            <button type="button" onClick={onOpenCatalogGrid} className="btn-on-dark magnetic">
              <Icon name="list" size={16} />
              <span>{t.hero.ctaProjects}</span>
            </button>
            <a
              href={PROFILE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark magnetic"
            >
              <Icon name="download" size={16} />
              <span>{t.hero.ctaResume}</span>
            </a>
          </div>

          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1.75rem' }}>
            {t.hero.chips.map((chip) => (
              <li
                key={chip}
                style={{
                  borderRadius: '999px',
                  border: '1px solid rgba(45, 212, 191, 0.22)',
                  background: 'rgba(16, 185, 129, 0.08)',
                  padding: '0.32rem 0.8rem',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  color: 'rgba(237, 244, 241, 0.9)',
                }}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <HeroNeuralCore lang={lang} />
        </div>
      </div>
    </section>
  );
}
