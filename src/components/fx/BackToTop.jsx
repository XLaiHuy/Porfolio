import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

const RING_CIRC = 125.66; // 2 * Math.PI * 20

/* BackToTop with SVG scroll-progress ring driven natively via CSS scroll() + IntersectionObserver */
export function BackToTop({ label = 'Back to top' }) {
  const btnRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  const [inProjects, setInProjects] = useState(false);
  const [isSmallViewport, setIsSmallViewport] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 47.99rem)').matches
  );
  const [supportsScrollTimeline] = useState(() =>
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()')
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 47.99rem)');
    const onMq = () => setIsSmallViewport(mq.matches);
    onMq();
    mq.addEventListener('change', onMq);

    const heroEl = document.getElementById('top');
    const projectsEl = document.getElementById('projects');
    if (typeof IntersectionObserver === 'undefined') {
      return () => mq.removeEventListener('change', onMq);
    }

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => setPastHero(!entry.isIntersecting),
          { threshold: 0 }
        )
      : null;
    heroObserver?.observe(heroEl);

    const projectsObserver = projectsEl
      ? new IntersectionObserver(
          ([entry]) => {
            const isShowroomActive = Boolean(projectsEl.querySelector('.sr-stage'));
            setInProjects(isShowroomActive && entry.intersectionRatio >= 0.45);
          },
          { threshold: [0, 0.45] }
        )
      : null;
    projectsObserver?.observe(projectsEl);

    return () => {
      mq.removeEventListener('change', onMq);
      heroObserver?.disconnect();
      projectsObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (supportsScrollTimeline) return undefined;
    let raf = 0;
    const updateRing = () => {
      raf = 0;
      if (!btnRef.current) return;
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      btnRef.current.style.setProperty('--btt-progress', String(ratio));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateRing);
    };
    updateRing();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [supportsScrollTimeline]);

  const show = pastHero && !(isSmallViewport && inProjects);

  return (
    <button
      ref={btnRef}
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
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="back-to-top-svg">
        <defs>
          <linearGradient id="btt-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a70b8" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="20" className="back-to-top-track" />
        <circle
          cx="24"
          cy="24"
          r="20"
          strokeDasharray={RING_CIRC}
          className={`back-to-top-progress ${supportsScrollTimeline ? 'native-timeline' : ''}`}
        />
      </svg>
      <Icon name="arrowUp" size={18} style={{ color: 'var(--link)', position: 'relative' }} />
    </button>
  );
}
