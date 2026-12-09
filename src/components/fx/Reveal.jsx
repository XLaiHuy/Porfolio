import { useEffect, useRef, useState } from 'react';

function supportsNativeViewTimeline() {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
  );
}

export function Reveal({ children, className = '', threshold = 0.08, as: Tag = 'div', style, once = false }) {
  const ref = useRef(null);
  const [nativeTimeline] = useState(() => supportsNativeViewTimeline());
  const [visible, setVisible] = useState(() => nativeTimeline || typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (nativeTimeline) return undefined;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px 40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeTimeline, threshold, once]);

  return (
    <Tag ref={ref} style={style} className={`reveal-group ${visible ? 'is-visible' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

export function WordHeading({ text, as: Tag = 'h2', className = 'section-heading' }) {
  const words = String(text || '').trim().split(/\s+/);
  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="word">
            <span style={{ '--w': idx }}>{word}</span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

export function CountUp({ value, duration = 1400, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const raw = String(value);
    const m = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const target = Number.parseFloat(m[1]);
    const decimals = m[1].includes('.') ? m[1].split('.')[1].length : 0;
    const suffix = m[2];
    if (!Number.isFinite(target)) return undefined;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const frame = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) raf = requestAnimationFrame(frame);
          else el.textContent = raw;
        };
        el.textContent = (0).toFixed(decimals) + suffix;
        raf = requestAnimationFrame(frame);
      },
      { threshold: 0.55 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {value}
    </span>
  );
}
