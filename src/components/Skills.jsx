import { usePreferences } from '../context/PreferencesContext';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';
import { SkillsHexDecor } from './fx/SectionDecor';

export function Skills() {
  const { t } = usePreferences();

  return (
    <section id="skills" className="section surface-muted skills-section">
      <SkillsHexDecor />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <Reveal>
          <div className="reveal-item scroll-glide" style={{ marginBottom: '2rem' }}>
            <WordHeading text={t.skills.title} />
          </div>

          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(16.5rem, 1fr))' }}>
            {t.skills.groups.map((grp, idx) => (
              <div
                key={grp.title}
                style={{ '--i': idx + 1, padding: '1.35rem', display: 'flex', flexDirection: 'column' }}
                className="reveal-item fx-card spotlight tilt scroll-glide"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.95rem' }}>
                  <span
                    className="fx-icon"
                    style={{
                      width: '2.35rem',
                      height: '2.35rem',
                      borderRadius: '0.68rem',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon name={grp.icon} size={17} />
                  </span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--foreground)' }}>
                    {grp.title}
                  </h3>
                </div>

                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {grp.items.map((sk) => (
                    <li
                      key={sk}
                      style={{
                        padding: '0.28rem 0.65rem',
                        borderRadius: '999px',
                        border: '1px solid var(--border)',
                        background: 'var(--background)',
                        fontSize: '0.78rem',
                        fontWeight: 500,
                        color: 'var(--foreground)',
                      }}
                    >
                      {sk}
                    </li>
                  ))}
                </ul>
                <span aria-hidden="true" className="fx-bar" style={{ marginTop: 'auto', paddingTop: '1.15rem', backgroundClip: 'content-box' }} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
