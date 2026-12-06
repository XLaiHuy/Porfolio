import { useEffect, useState } from 'react';
import { Icon } from './Icons';

/* Zero-JS-scroll BackToTop via IntersectionObserver on Hero (#top) */
export function BackToTop({ label = 'Back to top' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    if (!heroEl || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="back-to-top"
      style={{
        opacity: show ? 1 : 0,
        pointerEvents: show ? 'auto' : 'none',
        transform: show ? 'translateY(0)' : 'translateY(1rem)',
      }}
    >
      <span aria-hidden="true" className="back-to-top-ring" />
      <Icon name="arrowUp" size={18} style={{ color: 'var(--link)', position: 'relative' }} />
    </button>
  );
}
