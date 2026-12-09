import { usePreferences } from '../context/PreferencesContext';
import { Reveal } from './fx/Reveal';

export function About() {
  const { t } = usePreferences();

  return (
    <section className="section-tight band-navy" aria-label="Highlights">
      <div className="container">
        <Reveal>
          <ul className="stats-grid">
            {t.stats.map((st, idx) => (
              <li key={st.label} style={{ '--i': idx }} className="reveal-item stat-tile fx-card fx-dark spotlight scroll-glide">
                <span className="stat-value tabular-nums">{st.value}</span>
                <span className="stat-label">{st.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
