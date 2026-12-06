import { useEffect } from 'react';

/* Zero-reflow single-listener rAF PointerGlow driving .spotlight, .tilt & .magnetic */
export function PointerGlow() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastEvent = null;
    let rectCache = new WeakMap();
    let cacheDirty = false;

    const getCachedRect = (el) => {
      if (cacheDirty) {
        rectCache = new WeakMap();
        cacheDirty = false;
      }
      let r = rectCache.get(el);
      if (!r) {
        r = el.getBoundingClientRect();
        rectCache.set(el, r);
      }
      return r;
    };

    const flush = () => {
      raf = 0;
      const e = lastEvent;
      if (!e || !(e.target instanceof Element)) return;

      const spot = e.target.closest('.spotlight');
      if (spot) {
        const r = getCachedRect(spot);
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      if (!reducedMotion) {
        const tilt = e.target.closest('.tilt');
        if (tilt && tilt.clientWidth && tilt.clientHeight) {
          const r = getCachedRect(tilt);
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          tilt.style.setProperty('--ry', `${(6 * dx).toFixed(2)}deg`);
          tilt.style.setProperty('--rx', `${(-6 * dy).toFixed(2)}deg`);
        }

        const mag = e.target.closest('.magnetic');
        if (mag) {
          const r = getCachedRect(mag);
          const cx = e.clientX - (r.left + r.width / 2);
          const cy = e.clientY - (r.top + r.height / 2);
          mag.style.setProperty('--tx', `${(0.2 * cx).toFixed(1)}px`);
          mag.style.setProperty('--ty', `${(0.24 * cy).toFixed(1)}px`);
        }
      }
    };

    const onOver = (e) => {
      if (!(e.target instanceof Element)) return;
      if (cacheDirty) {
        rectCache = new WeakMap();
        cacheDirty = false;
      }
      const el = e.target.closest('.spotlight, .tilt, .magnetic');
      if (el) rectCache.set(el, el.getBoundingClientRect());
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

    const markDirty = () => {
      cacheDirty = true;
    };

    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    window.addEventListener('scroll', markDirty, { passive: true });
    window.addEventListener('resize', markDirty, { passive: true });

    return () => {
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
