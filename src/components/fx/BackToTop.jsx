import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

/* Reverse-engineered from cybertech.com.vn BackToTop (module 461404) */
export function BackToTop({ label = 'Back to top' }) {
  const [show, setShow] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const ratio = total > 0 ? Math.min(1, window.scrollY / total) : 0;
      if (ringRef.current) {
        ringRef.current.style.setProperty('--deg', `${Math.round(360 * ratio)}deg`);
      }
      setShow(window.scrollY > 620);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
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
      <span ref={ringRef} aria-hidden="true" className="back-to-top-ring" />
      <Icon name="arrowUp" size={18} style={{ color: 'var(--link)', position: 'relative' }} />
    </button>
  );
}
