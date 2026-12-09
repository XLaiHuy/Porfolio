import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS_DATA, SOLUTION_HALLS } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { Icon } from './fx/Icons';
import { Reveal, WordHeading } from './fx/Reveal';
import { SegmentedPill } from './fx/SegmentedPill';

const Showroom3D = lazy(() =>
  import('./Showroom3D').then((m) => ({ default: m.Showroom3D }))
);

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
  const [expandedSummaryIds, setExpandedSummaryIds] = useState(() => new Set());

  const toggleSummary = useCallback((id) => {
    setExpandedSummaryIds((prev) => {
      const next = new Set(prev);
      const willOpen = !next.has(id);
      if (willOpen) next.add(id);
      else next.delete(id);
      trackEvent('project_ai_tldr', { project: id, open: willOpen });
      return next;
    });
  }, []);

  const filterItems = useMemo(
    () => [
      { id: 'all', label: t.projectsSection.allFilter },
      { id: 'featured', label: t.projectsSection.featuredFilter },
      ...SOLUTION_HALLS.map((hall) => ({ id: hall.id, label: hall.title[lang] })),
    ],
    [t.projectsSection.allFilter, t.projectsSection.featuredFilter, lang]
  );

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
        <Suspense fallback={<div style={{ minHeight: '70vh' }} />}>
          <Showroom3D
            onSwitchToList={() => setMode('list')}
            onSelectProject={onSelectProject}
          />
        </Suspense>
      ) : (
        <>
          <div className="catalog-header-band">
            <div className="container">
              <Reveal>
                <div
                  className="reveal-item scroll-glide-in"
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

                  <SegmentedPill
                    items={filterItems}
                    activeId={filterHall}
                    onChange={setFilterHall}
                    ariaLabel={t.projectsSection.domainFilterAria}
                    roleMode="group"
                    size="sm"
                    className="filter-pill-group"
                  />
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
                  {filtered.map((project, idx) => {
                    const isSummaryOpen = expandedSummaryIds.has(project.id);
                    return (
                      <article
                        key={project.id}
                        style={{ '--i': idx + 1 }}
                        className={`reveal-item spotlight tilt product-card scroll-glide ${isSummaryOpen ? 'is-tldr-open' : ''}`}
                      >
                        {!isSummaryOpen ? (
                          <>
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

                            <div className="product-card-body">
                              <h3 className="product-card-title">{project.title[lang]}</h3>
                              <p className="product-card-tagline">{project.tagline[lang]}</p>

                              <p className="product-card-summary">{project.summary[lang]}</p>

                              <ul className="product-card-highlights">
                                {project.highlights[lang].map((hl) => (
                                  <li key={hl.text} className="product-card-hl-item">
                                    <Icon name={hl.icon} size={14} style={{ color: 'var(--link)' }} />
                                    <span>{hl.text}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </>
                        ) : (
                          <div
                            className="product-card-body"
                            role="region"
                            aria-label={`${project.title[lang]} ${t.projectsSection.aiSummaryBtn}`}
                          >
                            <h3 className="product-card-title">{project.title[lang]}</h3>
                            <p className="product-card-tagline">{project.tagline[lang]}</p>

                            <div className="card-ai-summary">
                              <p className="ai-summary-label">{t.projectsSection.aiSummaryMetricsLabel}</p>
                              <div className="ai-summary-metrics">
                                {project.metrics.map((m) => (
                                  <div key={m.label[lang]} className="ai-summary-metric">
                                    <span className="ai-metric-val tabular-nums">{m.value}</span>
                                    <span className="ai-metric-lbl">{m.label[lang]}</span>
                                  </div>
                                ))}
                              </div>

                              <p className="ai-summary-label" style={{ marginTop: '0.75rem' }}>
                                {t.projectsSection.aiSummaryFlowLabel}
                              </p>
                              <ol className="ai-summary-steps">
                                {project.pipeline[lang].map((step, sIdx) => (
                                  <li key={step.title} className="ai-summary-step">
                                    <span className="ai-step-num tabular-nums">{sIdx + 1}</span>
                                    <div>
                                      <strong>{step.title}:</strong> {step.desc}
                                    </div>
                                  </li>
                                ))}
                              </ol>

                              <ul className="ai-summary-tech">
                                {project.tech.map((tech) => (
                                  <li key={tech} className="ai-tech-chip">
                                    {tech}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}

                        <div className="product-card-footer">
                          <div className="product-card-primary-actions">
                            <button
                              type="button"
                              aria-expanded={isSummaryOpen}
                              onClick={() => toggleSummary(project.id)}
                              className="ai-tldr-btn"
                            >
                              <Icon name="sparkles" size={13} />
                              <span>{isSummaryOpen ? t.projectsSection.aiSummaryClose : t.projectsSection.aiSummaryBtn}</span>
                              <Icon name="chevronDown" size={13} className="ai-tldr-chevron" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                trackEvent('project_inspect', { project: project.id, source: 'grid' });
                                onSelectProject(project);
                              }}
                              className="inspect-link-btn"
                            >
                              <span>{t.projectsSection.inspectBtn}</span>
                              <Icon name="arrowRight" size={14} />
                            </button>
                          </div>

                          <div className="product-card-ext-links">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title[lang]} GitHub`}
                                onClick={() => trackEvent('project_github', { project: project.id, source: 'grid' })}
                                className="ext-pill-link"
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
                                className="ext-pill-demo"
                              >
                                <span>Demo</span>
                                <Icon name="external" size={12} />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
