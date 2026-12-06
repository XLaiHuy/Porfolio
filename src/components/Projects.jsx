import { useMemo, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS_DATA, SOLUTION_HALLS } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';
import { Showroom3D } from './Showroom3D';

function normalizeVi(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

export function Projects({ mode, setMode, onSelectProject }) {
  const { lang, t } = usePreferences();
  const [filterHall, setFilterHall] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = normalizeVi(query.trim());
    return PROJECTS_DATA.filter((p) => {
      if (filterHall === 'featured' && !p.featured) return false;
      if (filterHall !== 'all' && filterHall !== 'featured' && p.hallId !== filterHall) return false;
      if (!q) return true;
      const hay = normalizeVi(
        [
          p.title[lang],
          p.tagline[lang],
          p.summary[lang],
          ...p.platforms,
          ...p.tech,
          ...p.highlights[lang].map((h) => h.text),
        ].join(' ')
      );
      return hay.includes(q);
    });
  }, [filterHall, query, lang]);

  return (
    <section id="projects" style={{ position: 'relative', scrollMarginTop: '4.25rem' }}>
      {mode === 'showroom' ? (
        <Showroom3D
          onSwitchToList={() => setMode('list')}
          onSelectProject={onSelectProject}
        />
      ) : (
        <>
          <div className="catalog-header-band">
            <div className="container">
              <Reveal>
                <div
                  className="reveal-item"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <WordHeading text={t.projectsSection.title} />

                  <button
                    type="button"
                    onClick={() => setMode('showroom')}
                    className="btn-secondary magnetic"
                  >
                    <Icon name="box" size={16} />
                    <span>{t.projectsSection.enterShowroom}</span>
                  </button>
                </div>
              </Reveal>

              <div className="filter-dock">
                <div className="filter-row">
                  <label className="search-box">
                    <span className="sr-only">{t.projectsSection.searchLabel}</span>
                    <Icon
                      name="search"
                      size={17}
                      style={{
                        position: 'absolute',
                        left: '0.95rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--muted-foreground)',
                        pointerEvents: 'none',
                      }}
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t.projectsSection.searchPlaceholder}
                      autoComplete="off"
                      className="search-input"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label={t.projectsSection.clearSearch}
                        style={{
                          position: 'absolute',
                          right: '0.6rem',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '1.75rem',
                          height: '1.75rem',
                          borderRadius: '999px',
                          display: 'grid',
                          placeItems: 'center',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        <Icon name="close" size={14} />
                      </button>
                    )}
                  </label>

                  <div role="group" aria-label="Filter projects by domain" className="filter-pills">
                    <button
                      type="button"
                      aria-pressed={filterHall === 'all'}
                      onClick={() => setFilterHall('all')}
                      className="filter-pill"
                    >
                      {t.projectsSection.allFilter}
                    </button>
                    <button
                      type="button"
                      aria-pressed={filterHall === 'featured'}
                      onClick={() => setFilterHall('featured')}
                      className="filter-pill"
                    >
                      {t.projectsSection.featuredFilter}
                    </button>
                    {SOLUTION_HALLS.map((hall) => (
                      <button
                        key={hall.id}
                        type="button"
                        aria-pressed={filterHall === hall.id}
                        onClick={() => setFilterHall(hall.id)}
                        className="filter-pill"
                      >
                        {hall.title[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  style={{ marginTop: '0.65rem', fontSize: '0.82rem', color: 'var(--muted-foreground)' }}
                >
                  {filtered.length > 0
                    ? t.projectsSection.resultsCount
                        .replace('{n}', String(filtered.length))
                        .replace('{total}', String(PROJECTS_DATA.length))
                    : t.projectsSection.noResults}
                </p>
              </div>
            </div>
          </div>

          <div className="section" style={{ paddingTop: '1.5rem' }}>
            <div className="container">
              <Reveal>
                <div className="product-grid">
                  {filtered.map((project, idx) => (
                    <article
                      key={project.id}
                      style={{ '--i': idx + 1 }}
                      className="reveal-item spotlight tilt product-card"
                    >
                      <div
                        className="card-cover"
                        style={{
                          background: project.coverBg || '#05051f',
                          padding: project.coverFit === 'contain' ? '0.45rem' : 0,
                        }}
                      >
                        <img
                          src={project.cover}
                          alt={project.title[lang]}
                          loading="lazy"
                          decoding="async"
                          style={{
                            objectFit: project.coverFit || 'cover',
                            objectPosition: project.coverPosition || '50% 0%',
                            borderRadius: project.coverFit === 'contain' ? '0.45rem' : 0,
                          }}
                        />

                        <div
                          style={{
                            position: 'absolute',
                            insetInline: '0.7rem',
                            top: '0.7rem',
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: '0.4rem',
                            pointerEvents: 'none',
                          }}
                        >
                          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                            {project.platforms.map((pl) => (
                              <li key={pl} className="platform-pill">
                                {pl}
                              </li>
                            ))}
                          </ul>

                          {project.featured && (
                            <span className="featured-pill">
                              <span>{t.projectsSection.featuredBadge}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '1.25rem' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.28 }}>
                          {project.title[lang]}
                        </h3>
                        <p style={{ marginTop: '0.2rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--link)' }}>
                          {project.tagline[lang]}
                        </p>

                        <p
                          style={{
                            marginTop: '0.7rem',
                            fontSize: '0.87rem',
                            lineHeight: 1.6,
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {project.summary[lang]}
                        </p>

                        <ul style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.42rem', flex: 1 }}>
                          {project.highlights[lang].map((hl) => (
                            <li
                              key={hl.text}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.82rem',
                                fontWeight: 500,
                                color: 'var(--foreground)',
                              }}
                            >
                              <Icon name={hl.icon} size={14} style={{ color: 'var(--link)' }} />
                              <span>{hl.text}</span>
                            </li>
                          ))}
                        </ul>

                        <div
                          style={{
                            marginTop: '1.1rem',
                            paddingTop: '0.85rem',
                            borderTop: '1px solid var(--border)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.5rem',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              trackEvent('project_inspect', { project: project.id, source: 'grid' });
                              onSelectProject(project);
                            }}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.84rem',
                              fontWeight: 700,
                              color: 'var(--link)',
                            }}
                          >
                            <span>{t.projectsSection.inspectBtn}</span>
                            <Icon name="arrowRight" size={14} />
                          </button>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title[lang]} GitHub`}
                                onClick={() => trackEvent('project_github', { project: project.id, source: 'grid' })}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  padding: '0.34rem 0.68rem',
                                  borderRadius: '999px',
                                  border: '1px solid var(--border)',
                                  fontSize: '0.77rem',
                                  fontWeight: 600,
                                }}
                              >
                                <Icon name="github" size={14} />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent('project_live_demo', { project: project.id, source: 'grid' })}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  padding: '0.34rem 0.72rem',
                                  borderRadius: '999px',
                                  background: 'var(--primary)',
                                  color: '#ffffff',
                                  fontSize: '0.77rem',
                                  fontWeight: 600,
                                }}
                              >
                                <span>Demo</span>
                                <Icon name="external" size={12} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
