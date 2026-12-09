import { usePreferences } from '../context/PreferencesContext';

export function About() {
  const { t } = usePreferences();

  return (
    <section className="section-tight band-navy" aria-label={t.about.ariaLabel}>
      <div className="container">
        <div className="reveal-group is-visible">
          <ul className="stats-grid">
            {t.stats.map((st, idx) => (
              <li key={st.label} style={{ '--i': idx }} className="reveal-item stat-tile fx-card fx-dark spotlight scroll-glide">
                <span className="stat-value tabular-nums">{st.value}</span>
                <span className="stat-label">{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
