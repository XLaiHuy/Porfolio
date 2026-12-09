import { useEffect, useRef } from 'react';

/* Full-screen sticky curtain wrapper; measures natural height via ResizeObserver (0ms scroll overhead) */
export function CurtainStage({ index, hasNext = false, surface = 'base', children }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const syncHeight = () => {
      el.style.setProperty('--stage-h', `${Math.round(el.offsetHeight)}px`);
    };
    syncHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncHeight, { passive: true });
      return () => window.removeEventListener('resize', syncHeight);
    }

    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      className={`curtain-stage curtain-stage-${index} ${index > 1 ? 'curtain-sheet-stage' : ''}`}
      style={{ zIndex: index }}
    >
      <div className={`curtain-sheet curtain-surface-${surface}`}>
        {children}
        {hasNext && <div className="curtain-scrim" aria-hidden="true" />}
      </div>
    </div>
  );
}
