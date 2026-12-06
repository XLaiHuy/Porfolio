import { useEffect, useRef } from 'react';

/* Interactive Neural Mesh Canvas — Signature Emerald-Teal & Warm Amber Edition */
export function NetworkCanvas({ density = 0.74, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const effectiveDensity = isMobile ? 0.4 * density : density;

    let w = 0;
    let h = 0;
    let nodes = [];
    let pulses = [];
    let raf = 0;
    let running = false;
    let lastTs = 0;
    let pulseClock = 0;
    const cursor = { x: -9999, y: -9999 };
    const pointer = { x: 0, y: 0, active: false };

    const linkDist = () => Math.min(170, Math.max(100, w / 8));

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width || 1;
      h = rect.height || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(isMobile ? 36 : 96, Math.max(20, (w * h) / 13000)) * effectiveDensity);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: Math.random() < 0.16 ? 2.8 : 1.6,
        phase: Math.random() * Math.PI * 2,
        amber: Math.random() < 0.18,
      }));
      pulses = [];
    };

    const neighborsOf = (idx) => {
      const maxD = linkDist();
      const out = [];
      for (let i = 0; i < nodes.length; i += 1) {
        if (i !== idx && Math.hypot(nodes[idx].x - nodes[i].x, nodes[idx].y - nodes[i].y) < maxD) {
          out.push(i);
        }
      }
      return out;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      const maxD = linkDist();
      const maxD2 = maxD * maxD;
      const hasCursor = cursor.x > -1000;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            const d = Math.sqrt(d2);
            let boost = 0;
            if (hasCursor) {
              const mx = (a.x + b.x) / 2 - cursor.x;
              const my = (a.y + b.y) / 2 - cursor.y;
              boost = Math.max(0, 1 - Math.hypot(mx, my) / 200);
            }
            const alpha = 0.22 * (1 - d / maxD) + 0.45 * boost;
            ctx.strokeStyle = boost > 0.2
              ? `rgba(45, 212, 191, ${alpha})`
              : `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 1 + boost;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (hasCursor) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - cursor.x, n.y - cursor.y);
          if (d < 170) {
            ctx.strokeStyle = `rgba(94, 234, 212, ${0.55 * (1 - d / 170)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cursor.x, cursor.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const osc = 0.65 + 0.35 * Math.sin(now / 700 + n.phase);
        const near = hasCursor && Math.hypot(n.x - cursor.x, n.y - cursor.y) < 150;
        if (n.amber) {
          ctx.fillStyle = near ? 'rgba(253, 230, 138, 1)' : `rgba(251, 191, 36, ${0.48 + 0.48 * osc})`;
        } else {
          ctx.fillStyle = near ? 'rgba(94, 234, 212, 1)' : `rgba(52, 211, 153, ${0.45 + 0.5 * osc})`;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, (near ? n.r + 1.2 : n.r) * (0.85 + 0.3 * osc), 0, Math.PI * 2);
        ctx.fill();
        if (n.r > 2) {
          ctx.fillStyle = n.amber
            ? `rgba(245, 158, 11, ${0.1 + 0.08 * osc})`
            : `rgba(45, 212, 191, ${0.1 + 0.08 * osc})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 * n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const p of pulses) {
        const na = nodes[p.a];
        const nb = nodes[p.b];
        if (!na || !nb) continue;
        const px = na.x + (nb.x - na.x) * p.t;
        const py = na.y + (nb.y - na.y) * p.t;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 12);
        if (p.amber) {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          grad.addColorStop(0.32, 'rgba(253, 230, 138, 0.85)');
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          grad.addColorStop(0.32, 'rgba(94, 234, 212, 0.78)');
          grad.addColorStop(1, 'rgba(45, 212, 191, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      const dt = Math.min(48, now - (lastTs || now)) / 16.67;
      lastTs = now;

      if (pointer.active) {
        const rect = canvas.getBoundingClientRect();
        cursor.x = pointer.x - rect.left;
        cursor.y = pointer.y - rect.top;
      } else {
        cursor.x = cursor.y = -9999;
      }

      for (const n of nodes) {
        const dx = cursor.x - n.x;
        const dy = cursor.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 220 && d > 1) {
          n.vx += (dx / d) * 0.012 * dt;
          n.vy += (dy / d) * 0.012 * dt;
        }
        n.vx = Math.max(-1, Math.min(1, 0.999 * n.vx));
        n.vy = Math.max(-1, Math.min(1, 0.999 * n.vy));
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -20) n.x = w + 20;
        else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        else if (n.y > h + 20) n.y = -20;
      }

      pulseClock += dt;
      if (pulseClock > 9) {
        pulseClock = 0;
        if (!isMobile && pulses.length < 14 && nodes.length > 0) {
          const idx = Math.floor(Math.random() * nodes.length);
          const adj = neighborsOf(idx);
          if (adj.length > 0) {
            pulses.push({
              a: idx,
              b: adj[Math.floor(Math.random() * adj.length)],
              t: 0,
              speed: 0.5 + 0.7 * Math.random(),
              amber: Math.random() < 0.35,
            });
          }
        }
      }

      const nextPulses = [];
      for (const p of pulses) {
        p.t += 0.012 * p.speed * dt;
        if (p.t < 1) {
          nextPulses.push(p);
        } else if (Math.random() < 0.55 && nextPulses.length < 16) {
          const nextHop = neighborsOf(p.b).filter((x) => x !== p.a);
          if (nextHop.length > 0) {
            nextPulses.push({
              a: p.b,
              b: nextHop[Math.floor(Math.random() * nextHop.length)],
              t: 0,
              speed: p.speed,
              amber: p.amber,
            });
          }
        }
      }
      pulses = nextPulses;

      draw(now);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      lastTs = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    setup();
    draw(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
        draw(0);
      }, 150);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const host = canvas.parentElement?.parentElement ?? canvas.parentElement;
    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      cursor.x = cursor.y = -9999;
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    host?.addEventListener('pointermove', onPointerMove, { passive: true });
    host?.addEventListener('pointerleave', onPointerLeave);

    return () => {
      stop();
      observer.disconnect();
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      host?.removeEventListener('pointermove', onPointerMove);
      host?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.72 }}
    />
  );
}
