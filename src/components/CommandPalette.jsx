import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META, PROJECTS_DATA } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { runCircularThemeTransition } from '../utils/viewTransition';
import { Icon } from './fx/Icons';

export function CommandPalette({
  open,
  onClose,
  onEnterShowroom,
  onOpenCatalogGrid,
  onSelectProject,
}) {
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const closeAndRun = useCallback((fn) => {
    onClose();
    window.setTimeout(() => fn(), 40);
  }, [onClose]);

  const items = useMemo(() => {
    const cp = t.cmdPalette;
    const base = [
      {
        id: 'act-showroom',
        group: cp.groups.actions,
        label: cp.actions.openShowroom,
        icon: 'box',
        run: () => closeAndRun(onEnterShowroom),
      },
      {
        id: 'act-grid',
        group: cp.groups.actions,
        label: cp.actions.openGrid,
        icon: 'list',
        run: () => closeAndRun(onOpenCatalogGrid),
      },
      {
        id: 'act-cv',
        group: cp.groups.actions,
        label: cp.actions.downloadCv,
        icon: 'download',
        run: () => {
          trackEvent('cv_download', { source: 'cmd_palette' });
          window.open(PROFILE_META.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-email',
        group: cp.groups.actions,
        label: copied ? cp.actions.copiedEmail : `${cp.actions.copyEmail} (${PROFILE_META.email})`,
        icon: copied ? 'check' : 'copy',
        run: () => {
          trackEvent('contact_email_copy', { source: 'cmd_palette' });
          navigator.clipboard
            ?.writeText(PROFILE_META.email)
            .then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            })
            .catch(() => {});
        },
      },
      {
        id: 'act-theme',
        group: cp.groups.actions,
        label: theme === 'dark' ? cp.actions.switchLight : cp.actions.switchDark,
        icon: theme === 'dark' ? 'sun' : 'moon',
        run: (ev) => {
          runCircularThemeTransition(ev, toggleTheme);
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: cp.groups.actions,
        label: lang === 'vi' ? cp.actions.switchEn : cp.actions.switchVi,
        icon: 'globe',
        run: () => {
          setLang(lang === 'vi' ? 'en' : 'vi');
          onClose();
        },
      },
      ...PROJECTS_DATA.map((p) => ({
        id: `proj-${p.id}`,
        group: cp.groups.projects,
        label: p.title[lang],
        sub: p.tagline[lang],
        icon: 'layers',
        run: () =>
          closeAndRun(() => {
            trackEvent('project_inspect', { project: p.id, source: 'cmd_palette' });
            onSelectProject(p);
          }),
      })),
      {
        id: 'sec-exp',
        group: cp.groups.sections,
        label: t.nav.experience,
        icon: 'cpu',
        run: () => closeAndRun(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })),
      },
      {
        id: 'sec-projects',
        group: cp.groups.sections,
        label: t.nav.projects,
        icon: 'box',
        run: () => closeAndRun(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })),
      },
      {
        id: 'sec-skills',
        group: cp.groups.sections,
        label: t.nav.skills,
        icon: 'chart',
        run: () => closeAndRun(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })),
      },
      {
        id: 'sec-edu',
        group: cp.groups.sections,
        label: t.nav.honors,
        icon: 'award',
        run: () => closeAndRun(() => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })),
      },
      {
        id: 'sec-contact',
        group: cp.groups.sections,
        label: t.nav.contact,
        icon: 'mail',
        run: () => closeAndRun(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })),
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [t, lang, theme, copied, query, onClose, closeAndRun, onEnterShowroom, onOpenCatalogGrid, onSelectProject, toggleTheme, setLang]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const safeIdx = Math.min(activeIndex, Math.max(0, items.length - 1));

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[safeIdx]) {
      e.preventDefault();
      e.stopPropagation();
      items[safeIdx].run(e);
    }
  };

  let lastGroup = '';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label={t.cmdPalette.ariaLabel}
      onKeyDown={handleKeyDown}
      onClose={() => {
        setQuery('');
        setActiveIndex(0);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="cmd-dialog"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.8rem 1rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <Icon name="search" size={17} style={{ color: 'var(--muted-foreground)' }} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          placeholder={t.cmdPalette.placeholder}
          aria-label={t.cmdPalette.placeholder}
          style={{
            flex: 1,
            border: 0,
            outline: 'none',
            background: 'transparent',
            fontSize: '0.94rem',
            color: 'var(--foreground)',
          }}
        />
        <button
          type="button"
          onClick={onClose}
          className="kbd-pill"
          aria-label={t.projectsSection.showroom.close}
        >
          ESC
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0.55rem' }}>
        {items.length === 0 ? (
          <p style={{ padding: '1.5rem 0.75rem', textAlign: 'center', fontSize: '0.88rem', color: 'var(--muted-foreground)' }}>
            {t.cmdPalette.empty}
          </p>
        ) : (
          items.map((item, idx) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <div key={item.id}>
                {showGroup && (
                  <p
                    style={{
                      padding: '0.5rem 0.65rem 0.25rem',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--muted-foreground)',
                    }}
                  >
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={(e) => item.run(e)}
                  className={`cmd-item-btn ${idx === safeIdx ? 'selected' : ''}`}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                    <Icon name={item.icon} size={15} />
                    <span style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.label}
                    </span>
                  </span>
                  {item.sub && (
                    <span
                      style={{
                        fontSize: '0.74rem',
                        color: 'var(--muted-foreground)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '13rem',
                      }}
                    >
                      {item.sub}
                    </span>
                  )}
                </button>
              </div>
            );
          })
        )}
      </div>
    </dialog>
  );
}
