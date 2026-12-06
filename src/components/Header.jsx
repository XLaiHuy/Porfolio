import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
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

export function Header() {
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);
  const [supportsScrollTimeline] = useState(() =>
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()')
  );

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        if (!supportsScrollTimeline && progressRef.current) {
          const doc = document.documentElement;
          const total = doc.scrollHeight - doc.clientHeight;
          const ratio = total > 0 ? Math.min(1, window.scrollY / total) : 0;
          progressRef.current.style.setProperty('--progress', String(ratio));
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [supportsScrollTimeline]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#experience', label: t.nav.experience },
    { href: '#projects', label: t.nav.projects },
    { href: '#skills', label: t.nav.skills },
    { href: '#education', label: t.nav.honors },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <header className={`glass site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-icon" aria-hidden="true">
              <Icon name="cpu" size={18} />
            </span>
            <span>Phan Cao Huy</span>
          </a>

          <nav aria-label="Primary" className="header-nav">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language switcher">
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
              onClick={toggleTheme}
              aria-label={t.nav.switchTheme}
              title={t.nav.switchTheme}
              className="icon-pill-btn"
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
            </button>

            <a
              href={PROFILE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-cv-btn magnetic"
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
        <div className="mobile-menu-panel" role="dialog" aria-label="Mobile navigation">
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
          <a
            href={PROFILE_META.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ marginTop: '1rem', justifyContent: 'center' }}
            onClick={() => setMobileOpen(false)}
          >
            <Icon name="download" size={16} />
            <span>{t.nav.resume}</span>
          </a>
        </div>
      )}
    </>
  );
}
