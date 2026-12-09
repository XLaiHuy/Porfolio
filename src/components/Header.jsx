import { useEffect, useMemo, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { runCircularThemeTransition } from '../utils/viewTransition';
import { Icon } from './fx/Icons';

function FlagIcon({ code }) {
  if (code === 'vi') {
    return (
      <svg viewBox="0 0 30 20" width="16" height="11" aria-hidden="true" style={{ borderRadius: '2px' }}>
        <rect width="30" height="20" fill="#da251d" />
        <path fill="#ffff00" d="M15 4.2l1.76 5.42h5.7l-4.61 3.35 1.76 5.42L15 15.04l-4.61 3.35 1.76-5.42-4.61-3.35h5.7z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 40" width="16" height="11" aria-hidden="true" style={{ borderRadius: '2px' }}>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" strokeWidth="4" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="8" />
    </svg>
  );
}

const SECTION_IDS = ['experience', 'projects', 'skills', 'education', 'contact'];

export function Header({ onOpenCommand }) {
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const sentinelRef = useRef(null);
  const mobileOpenRef = useRef(mobileOpen);
  const [supportsScrollTimeline] = useState(() =>
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()')
  );

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
    if (mobileOpen) {
      headerRef.current?.classList.remove('header-hidden');
    }
  }, [mobileOpen]);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return undefined;

    let prevY = window.scrollY;
    let dirAnchorY = prevY;
    let lastDir = 0;
    let isHidden = false;
    let raf = 0;

    const setHidden = (next) => {
      if (isHidden === next) return;
      isHidden = next;
      headerEl.classList.toggle('header-hidden', next);
    };

    const syncScrollDir = () => {
      raf = 0;
      const y = window.scrollY;
      if (mobileOpenRef.current || y <= 96) {
        dirAnchorY = y;
        lastDir = 0;
        setHidden(false);
        prevY = y;
        return;
      }

      const delta = y - prevY;
      if (Math.abs(delta) < 1) return;

      const dir = delta > 0 ? 1 : -1;
      if (dir !== lastDir) {
        dirAnchorY = prevY;
        lastDir = dir;
      }

      if (dir === 1 && y > 120 && y - dirAnchorY > 18) {
        if (!headerEl.contains(document.activeElement)) {
          setHidden(true);
        }
      } else if (dir === -1 && dirAnchorY - y > 10) {
        setHidden(false);
      }

      prevY = y;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncScrollDir);
    };
    const onFocusIn = () => setHidden(false);

    window.addEventListener('scroll', onScroll, { passive: true });
    headerEl.addEventListener('focusin', onFocusIn);
    return () => {
      window.removeEventListener('scroll', onScroll);
      headerEl.removeEventListener('focusin', onFocusIn);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        headerRef.current?.classList.toggle('scrolled', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (supportsScrollTimeline) return undefined;
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      if (!progressRef.current) return;
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      progressRef.current.style.setProperty('--progress', String(ratio));
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [supportsScrollTimeline]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = '';
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const r = ratios.get(id) || 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestRatio > 0) setActiveSection((prev) => (prev === bestId ? prev : bestId));
        else if (window.scrollY < 320) setActiveSection((prev) => (prev === '' ? prev : ''));
      },
      { threshold: [0.1, 0.25, 0.5], rootMargin: '-15% 0px -40% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = useMemo(
    () => [
      { id: 'experience', href: '#experience', label: t.nav.experience },
      { id: 'projects', href: '#projects', label: t.nav.projects },
      { id: 'skills', href: '#skills', label: t.nav.skills },
      { id: 'education', href: '#education', label: t.nav.honors },
      { id: 'contact', href: '#contact', label: t.nav.contact },
    ],
    [t]
  );

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '8px', pointerEvents: 'none' }}
      />
      <header ref={headerRef} className="glass site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-badge" aria-hidden="true">
              CH
            </span>
            <span>Phan Cao Huy</span>
          </a>

          <nav aria-label={t.nav.primaryNav} className="header-nav">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label={`${t.cmdPalette.triggerHint} (Ctrl+K)`}
              className="cmd-trigger-btn"
            >
              <Icon name="search" size={14} />
              <span>{t.cmdPalette.triggerHint}</span>
              <kbd className="kbd-pill">Ctrl+K</kbd>
            </button>

            <div className="lang-switch" role="group" aria-label={t.nav.langSwitch}>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                <FlagIcon code="en" />
                <span>EN</span>
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'vi' ? 'active' : ''}`}
                aria-pressed={lang === 'vi'}
                onClick={() => setLang('vi')}
              >
                <FlagIcon code="vi" />
                <span>VI</span>
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => runCircularThemeTransition(e, toggleTheme)}
              aria-label={t.nav.switchTheme}
              title={t.nav.switchTheme}
              className="icon-pill-btn"
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
            </button>

            <a
              href={PROFILE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-cv-btn"
              onClick={() => trackEvent('cv_download', { source: 'header' })}
            >
              <Icon name="download" size={14} />
              <span>{t.nav.resume}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>

        <div
          ref={progressRef}
          aria-hidden="true"
          className={`scroll-progress ${supportsScrollTimeline ? 'native-timeline' : ''}`}
        />
      </header>

      {mobileOpen && (
        <div className="mobile-menu-panel" role="dialog" aria-label={t.nav.mobileNav}>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: '0.85rem 0.75rem',
                borderBottom: '1px solid var(--border)',
                fontWeight: 600,
                fontSize: '1.05rem',
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-secondary"
            style={{ marginTop: '0.9rem', justifyContent: 'center' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenCommand();
            }}
          >
            <Icon name="search" size={16} />
            <span>{t.cmdPalette.triggerHint}</span>
          </button>
          <a
            href={PROFILE_META.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ marginTop: '1rem', justifyContent: 'center' }}
            onClick={() => {
              trackEvent('cv_download', { source: 'mobile_menu' });
              setMobileOpen(false);
            }}
          >
            <Icon name="download" size={16} />
            <span>{t.nav.resume}</span>
          </a>
        </div>
      )}
    </>
  );
}
