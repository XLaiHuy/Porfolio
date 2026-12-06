import { useEffect, useRef } from 'react';

/* Reverse-engineered from cybertech.com.vn Aurora (module 503345) */
export function Aurora({ grid = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.removeAttribute('data-paused');
        else el.setAttribute('data-paused', '');
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="ambient"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <span
        className="aurora aurora-a"
        style={{
          position: 'absolute',
          left: '-12%',
          top: '-30%',
          width: '34rem',
          height: '34rem',
          borderRadius: '999px',
          background: 'rgba(5, 150, 105, 0.38)',
        }}
      />
      <span
        className="aurora aurora-b"
        style={{
          position: 'absolute',
          right: '-10%',
          top: '10%',
          width: '30rem',
          height: '30rem',
          borderRadius: '999px',
          background: 'rgba(45, 212, 191, 0.2)',
        }}
      />
      <span
        className="aurora aurora-c"
        style={{
          position: 'absolute',
          bottom: '-35%',
          left: '30%',
          width: '36rem',
          height: '36rem',
          borderRadius: '999px',
          background: 'rgba(245, 158, 11, 0.14)',
        }}
      />
      {grid && (
        <span
          className="grid-flow"
          style={{ position: 'absolute', inset: 0, opacity: 0.14 }}
        >
          <span className="grid-flow-inner" style={{ position: 'absolute' }} />
        </span>
      )}
    </div>
  );
}
