import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './fx/Icons';
import { CountUp, Reveal, WordHeading } from './fx/Reveal';

export function About() {
  const { t } = usePreferences();

  return (
    <>
      <section className="section-tight band-navy">
        <div className="container">
          <Reveal>
            <ul className="stats-grid">
              {t.stats.map((st, idx) => (
                <li
                  key={st.label}
                  style={{ '--i': idx }}
                  className="reveal-item fx-card fx-dark spotlight stat-tile"
                >
                  <span className="stat-label">{st.label}</span>
                  <span className="stat-value gradient-text">
                    <CountUp value={st.value} />
                    <span>{st.suffix}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <Reveal>
            <div className="reveal-item" style={{ maxWidth: '48rem', marginBottom: '2.5rem' }}>
              <WordHeading text={t.about.title} />
              <p className="section-subtitle">{t.about.subtitle}</p>
            </div>

            <ol className="steps-grid">
              {t.about.steps.map((step, idx) => (
                <li
                  key={step.num}
                  style={{ '--i': idx + 1 }}
                  className="reveal-item fx-card spotlight step-card"
                >
                  <span
                    aria-hidden="true"
                    className="fx-index"
                    style={{
                      position: 'absolute',
                      right: '1.15rem',
                      top: '0.85rem',
                      fontSize: '3.25rem',
                    }}
                  >
                    {step.num}
                  </span>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.65rem',
                      color: 'var(--link)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <Icon name={['brain', 'shield', 'cpu', 'sparkles'][idx]} size={15} />
                    <span>{step.stepLabel}</span>
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, paddingRight: '3.2rem', lineHeight: 1.3 }}>
                    {step.title}
                  </h3>
                  <p style={{ marginTop: '0.65rem', flex: 1, fontSize: '0.92rem', color: 'var(--muted-foreground)' }}>
                    {step.desc}
                  </p>
                  <span aria-hidden="true" className="fx-bar" style={{ marginTop: '1.35rem' }} />
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
