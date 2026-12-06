import { useMemo, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS_DATA, SOLUTION_HALLS } from '../data/portfolioData';
import { Aurora } from './fx/Aurora';
import { Icon } from './fx/Icons';
import { NetworkCanvas } from './fx/NetworkCanvas';
import { Reveal, WordHeading } from './fx/Reveal';
import { ProjectDrawer } from './ProjectDrawer';
import { Showroom3D } from './Showroom3D';

function normalizeVi(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

export function Projects({ mode, setMode }) {
  const { lang, t } = usePreferences();
  const [filterHall, setFilterHall] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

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
          onSelectProject={(item) => setSelectedProject(item)}
        />
      ) : (
        <>
          {/* Signature Dark Hero Banner */}
          <div className="store-hero bg-hero">
            <div style={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
              <NetworkCanvas density={0.55} />
              <Aurora grid={true} />
            </div>

            <div className="container">
              <Reveal>
                <div
                  className="reveal-item"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '1.5rem',
                  }}
                >
                  <div style={{ maxWidth: '48rem' }}>
                    <WordHeading text={t.projectsSection.title} />
                    <p className="section-subtitle">{t.projectsSection.subtitle}</p>
                    <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
                      {t.projectsSection.pills.map((pill) => (
                        <li
                          key={pill}
                          style={{
                            borderRadius: '999px',
                            border: '1px solid rgba(255,255,255,0.18)',
                            background: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(8px)',
                            padding: '0.34rem 0.85rem',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#fff',
                          }}
                        >
                          {pill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMode('showroom')}
                    className="btn-white-pill magnetic"
                  >
                    <Icon name="box" size={17} />
                    <span>{t.projectsSection.enterShowroom}</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Floating Search & Category Filter Dock overlapping .store-hero */}
          <div className="container filter-dock-wrap">
            <div className="filter-dock">
              <div className="filter-row">
                <label className="search-box">
                  <span className="sr-only">{t.projectsSection.searchLabel}</span>
                  <Icon
                    name="search"
                    size={18}
                    style={{
                      position: 'absolute',
                      left: '1rem',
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
                        right: '0.65rem',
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
                style={{ marginTop: '0.75rem', fontSize: '0.82rem', color: 'var(--muted-foreground)' }}
              >
                {filtered.length > 0
                  ? t.projectsSection.resultsCount
                      .replace('{n}', String(filtered.length))
                      .replace('{total}', String(PROJECTS_DATA.length))
                  : t.projectsSection.noResults}
              </p>
            </div>
          </div>

          {/* 3x2 Product Cards Grid matching /san-pham <article data-card> */}
          <div className="section">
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
                          background: project.coverBg || '#0a1018',
                          padding: project.coverFit === 'contain' ? '0.45rem' : 0,
                        }}
                      >
                        <img
                          src={project.cover}
                          alt={project.title[lang]}
                          loading="lazy"
                          style={{
                            objectFit: project.coverFit || 'cover',
                            objectPosition: project.coverPosition || '50% 0%',
                            borderRadius: project.coverFit === 'contain' ? '0.5rem' : 0,
                          }}
                        />

                        <div
                          style={{
                            position: 'absolute',
                            insetInline: '0.75rem',
                            top: '0.75rem',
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
                              <Icon name="sparkles" size={12} />
                              <span>{t.projectsSection.featuredBadge}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '1.35rem' }}>
                        <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.25 }}>
                          {project.title[lang]}
                        </h3>
                        <p style={{ marginTop: '0.25rem', fontSize: '0.83rem', fontWeight: 600, color: 'var(--link)' }}>
                          {project.tagline[lang]}
                        </p>

                        <p
                          style={{
                            marginTop: '0.75rem',
                            fontSize: '0.88rem',
                            lineHeight: 1.62,
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {project.summary[lang]}
                        </p>

                        {/* 3 Iconized Highlights (exact CyberTech card anatomy) */}
                        <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1 }}>
                          {project.highlights[lang].map((hl) => (
                            <li
                              key={hl.text}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.83rem',
                                fontWeight: 500,
                                color: 'var(--foreground)',
                              }}
                            >
                              <Icon name={hl.icon} size={15} style={{ color: 'var(--link)' }} />
                              <span>{hl.text}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack Pills */}
                        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginTop: '1rem' }}>
                          {project.tech.slice(0, 4).map((tk) => (
                            <li
                              key={tk}
                              style={{
                                borderRadius: '999px',
                                background: 'var(--muted)',
                                border: '1px solid var(--border)',
                                padding: '0.18rem 0.55rem',
                                fontSize: '0.72rem',
                                fontWeight: 600,
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {tk}
                            </li>
                          ))}
                        </ul>

                        {/* Card Footer Actions */}
                        <div
                          style={{
                            marginTop: '1.15rem',
                            paddingTop: '0.9rem',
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
                            onClick={() => setSelectedProject(project)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              color: 'var(--link)',
                            }}
                          >
                            <span>{t.projectsSection.inspectBtn}</span>
                            <Icon name="arrowRight" size={15} />
                          </button>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title[lang]} GitHub`}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  padding: '0.35rem 0.72rem',
                                  borderRadius: '999px',
                                  border: '1px solid var(--border)',
                                  fontSize: '0.78rem',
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
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  padding: '0.35rem 0.78rem',
                                  borderRadius: '999px',
                                  background: 'var(--primary)',
                                  color: '#fff',
                                  fontSize: '0.78rem',
                                  fontWeight: 600,
                                }}
                              >
                                <span>Demo</span>
                                <Icon name="external" size={13} />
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

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
