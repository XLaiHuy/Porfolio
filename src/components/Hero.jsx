import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { Aurora } from './fx/Aurora';
import { HeroExoplanet } from './fx/HeroExoplanet';
import { Icon } from './fx/Icons';
import { NetworkCanvas } from './fx/NetworkCanvas';

export function Hero({ onEnterShowroom }) {
  const { t } = usePreferences();

  return (
    <section id="top" className="hero-section bg-hero">
      <div style={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <NetworkCanvas variant="hero" density={0.95} showGrid />
        <Aurora />
        <div
          style={{
            position: 'absolute',
            insetInline: 0,
            bottom: 0,
            height: '4rem',
            background: 'linear-gradient(to top, var(--hero-bg), transparent)',
          }}
        />
      </div>

      <div className="container hero-grid">
        <div>
          <h1 className="hero-h1 hero-in">{t.hero.titlePrimary}</h1>
          <p className="hero-role">
            <span>{t.hero.role}</span>
            {t.hero.roleAside && <span className="hero-role-aside"> {t.hero.roleAside}</span>}
          </p>

          <p className="hero-lead">{t.hero.lead}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.75rem' }}>
            <button type="button" onClick={onEnterShowroom} className="btn-primary magnetic">
              <Icon name="box" size={16} />
              <span>{t.hero.ctaShowroom}</span>
            </button>
            <a
              href={PROFILE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark magnetic"
              onClick={() => trackEvent('cv_download', { source: 'hero' })}
            >
              <Icon name="download" size={16} />
              <span>{t.hero.ctaResume}</span>
            </a>
          </div>
        </div>

        <div>
          <HeroExoplanet />
        </div>
      </div>
    </section>
  );
}
