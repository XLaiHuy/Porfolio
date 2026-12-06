import { useEffect } from 'react';

/* Reverse-engineered from cybertech.com.vn PointerGlow (module 356343) */
export function PointerGlow() {
  useEffect(() => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let raf = 0;
    let lastEvent = null;

    const flush = () => {
      raf = 0;
      const e = lastEvent;
      if (!e || !(e.target instanceof Element)) return;

      const spot = e.target.closest('.spotlight');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      const tilt = e.target.closest('.tilt');
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty('--ry', `${(7 * dx).toFixed(2)}deg`);
        tilt.style.setProperty('--rx', `${(-(7 * dy)).toFixed(2)}deg`);
      }

      const mag = e.target.closest('.magnetic');
      if (mag) {
        const r = mag.getBoundingClientRect();
        const cx = e.clientX - (r.left + r.width / 2);
        const cy = e.clientY - (r.top + r.height / 2);
        mag.style.setProperty('--tx', `${(0.22 * cx).toFixed(1)}px`);
        mag.style.setProperty('--ty', `${(0.28 * cy).toFixed(1)}px`);
      }
    };

    const onMove = (e) => {
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(flush);
    };

    const onOut = (e) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('.tilt, .magnetic');
      if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
