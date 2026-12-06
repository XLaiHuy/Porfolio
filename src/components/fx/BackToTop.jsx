import { useEffect, useState } from 'react';
import { Icon } from './Icons';

/* Zero-JS-scroll BackToTop via IntersectionObserver on Hero (#top) and Mobile Showroom (#projects) */
export function BackToTop({ label = 'Back to top' }) {
  const [pastHero, setPastHero] = useState(false);
  const [inProjects, setInProjects] = useState(false);
  const [isSmallViewport, setIsSmallViewport] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 47.99rem)').matches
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
          ([entry]) => setInProjects(entry.intersectionRatio >= 0.45),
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

  const show = pastHero && !(isSmallViewport && inProjects);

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
