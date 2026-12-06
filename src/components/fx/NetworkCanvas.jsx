import { useEffect, useRef } from 'react';

function createCometSprite(size, indigo) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const c = size * 0.5;
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  if (indigo) {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    grad.addColorStop(0.28, 'rgba(165, 180, 252, 0.85)');
    grad.addColorStop(0.65, 'rgba(129, 140, 248, 0.25)');
    grad.addColorStop(1, 'rgba(5, 5, 31, 0)');
  } else {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    grad.addColorStop(0.28, 'rgba(125, 211, 252, 0.88)');
    grad.addColorStop(0.65, 'rgba(56, 189, 248, 0.26)');
    grad.addColorStop(1, 'rgba(5, 5, 31, 0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function createHaloSprite(size, indigo) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const c = size * 0.5;
  const grad = ctx.createRadialGradient(c, c, size * 0.06, c, c, c);
  grad.addColorStop(0, indigo ? 'rgba(129, 140, 248, 0.42)' : 'rgba(56, 189, 248, 0.46)');
  grad.addColorStop(0.5, indigo ? 'rgba(99, 102, 241, 0.14)' : 'rgba(14, 165, 233, 0.14)');
  grad.addColorStop(1, 'rgba(5, 5, 31, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function createCursorAuraSprite(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const c = size * 0.5;
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
  grad.addColorStop(0.5, 'rgba(10, 112, 184, 0.07)');
  grad.addColorStop(1, 'rgba(5, 5, 31, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function bakeHeroBackdrop(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Tier 1: Radial-masked 44px Spatial Grid + Precision Crosshairs
  const gridLayer = document.createElement('canvas');
  gridLayer.width = canvas.width;
  gridLayer.height = canvas.height;
  const gCtx = gridLayer.getContext('2d');
  if (gCtx) {
    gCtx.strokeStyle = 'rgba(125, 211, 252, 0.085)';
    gCtx.lineWidth = 1;
    gCtx.beginPath();
    for (let gx = 0.5; gx < width; gx += 44) {
      gCtx.moveTo(gx, 0);
      gCtx.lineTo(gx, height);
    }
    for (let gy = 0.5; gy < height; gy += 44) {
      gCtx.moveTo(0, gy);
      gCtx.lineTo(width, gy);
    }
    gCtx.stroke();

    // Crosshairs at every 4th intersection (176px stride)
    gCtx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
    gCtx.lineWidth = 1;
    gCtx.beginPath();
    for (let gx = 0.5; gx < width; gx += 176) {
      for (let gy = 0.5; gy < height; gy += 176) {
        gCtx.moveTo(gx - 4, gy);
        gCtx.lineTo(gx + 4, gy);
        gCtx.moveTo(gx, gy - 4);
        gCtx.lineTo(gx, gy + 4);
      }
    }
    gCtx.stroke();

    gCtx.globalCompositeOperation = 'destination-in';
    const mask = gCtx.createRadialGradient(
      width * 0.52,
      height * 0.45,
      width * 0.14,
      width * 0.52,
      height * 0.45,
      Math.max(width, height) * 0.64
    );
    mask.addColorStop(0, 'rgba(0, 0, 0, 1)');
    mask.addColorStop(1, 'rgba(0, 0, 0, 0)');
    gCtx.fillStyle = mask;
    gCtx.fillRect(0, 0, gridLayer.width, gridLayer.height);
    ctx.drawImage(gridLayer, 0, 0);
  }

  // Tier 2: Subtle 3D Perspective Horizon Floor along lower Hero
  const perspLayer = document.createElement('canvas');
  perspLayer.width = canvas.width;
  perspLayer.height = canvas.height;
  const pCtx = perspLayer.getContext('2d');
  if (pCtx) {
    const vpX = width * 0.52;
    const vpY = height * 0.48;
    const floorTop = height * 0.68;

    pCtx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    pCtx.lineWidth = 1;
    pCtx.beginPath();

    // 11 converging perspective rays toward vanishing point
    for (let i = -5; i <= 5; i += 1) {
      const bottomX = vpX + i * (width * 0.18);
      const t = (floorTop - vpY) / (height - vpY);
      const topX = vpX + (bottomX - vpX) * t;
      pCtx.moveTo(topX, floorTop);
      pCtx.lineTo(bottomX, height);
    }

    // 4 exponentially spaced horizontal perspective depth lines
    [0.7, 0.77, 0.85, 0.94].forEach((frac) => {
      const y = height * frac;
      pCtx.moveTo(0, y);
      pCtx.lineTo(width, y);
    });
    pCtx.stroke();

    pCtx.globalCompositeOperation = 'destination-in';
    const vFade = pCtx.createLinearGradient(0, floorTop, 0, height);
    vFade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vFade.addColorStop(0.45, 'rgba(0, 0, 0, 0.72)');
    vFade.addColorStop(1, 'rgba(0, 0, 0, 0.95)');
    pCtx.fillStyle = vFade;
    pCtx.fillRect(0, floorTop, width, height - floorTop);
    ctx.drawImage(perspLayer, 0, 0);
  }

  return canvas;
}

/* Rich 60fps Interactive Hover Neuron Constellation (Hero & Footer) */
export function NetworkCanvas({
  density = 0.92,
  showGrid = false,
  className = '',
}) {
  const gridCanvasRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speedScale = reducedMotion ? 0.25 : 1;
    const isMobile = window.innerWidth < 768;
    const effectiveDensity = isMobile ? 0.42 * density : density;

    const cometCyan = createCometSprite(26, false);
    const cometIndigo = createCometSprite(26, true);
    const haloCyan = createHaloSprite(32, false);
    const haloIndigo = createHaloSprite(32, true);
    const cursorAura = createCursorAuraSprite(260);

    let w = 0;
    let h = 0;
    const dpr = 1;
    let nodes = [];
    let pulses = [];
    let nextPulses = [];
    const closeEdges = [];
    const boostedEdges = [];
    const hotCursorNodes = [];
    const nearIndices = [];
    const neighborScratch = [];
    let raf = 0;
    let running = false;
    let isVisible = true;
    let lastTs = 0;
    let lastDrawTs = 0;
    let pulseClock = 0;
    let spawnCooldown = 0;
    let canvasRect = null;
    let rectDirty = true;

    const cursor = { x: -9999, y: -9999 };
    const pointer = { x: 0, y: 0, lastX: 0, lastY: 0, active: false };

    const linkDist = () => Math.min(176, Math.max(115, w / 8.2));
    const cursorReach = 195;
    const cursorReach2 = cursorReach * cursorReach;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      canvasRect = rect;
      rectDirty = false;
      w = Math.max(1, Math.round(rect.width || 1));
      h = Math.max(1, Math.round(rect.height || 1));
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxCount = isMobile ? 22 : showGrid ? 58 : 38;
      const count = Math.round(Math.min(maxCount, Math.max(20, (w * h) / 11500)) * effectiveDensity);

      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.62 * speedScale,
        vy: (Math.random() - 0.5) * 0.62 * speedScale,
        r: Math.random() < 0.2 ? 2.65 : 1.55,
        phase: Math.random() * Math.PI * 2,
        indigo: idx % 4 === 1,
      }));
      pulses = [];
      nextPulses = [];

      const gridEl = gridCanvasRef.current;
      if (showGrid && gridEl) {
        const baked = bakeHeroBackdrop(w, h);
        gridEl.width = w;
        gridEl.height = h;
        const gCtx = gridEl.getContext('2d', { alpha: true });
        if (gCtx) {
          gCtx.clearRect(0, 0, w, h);
          gCtx.drawImage(baked, 0, 0, w, h);
        }
      }
    };

    const pickNeighbor = (idx, excludeIdx = -1) => {
      const maxD = linkDist();
      const maxD2 = maxD * maxD;
      neighborScratch.length = 0;
      for (let i = 0; i < nodes.length; i += 1) {
        if (i === idx || i === excludeIdx) continue;
        const dx = nodes[idx].x - nodes[i].x;
        const dy = nodes[idx].y - nodes[i].y;
        if (dx * dx + dy * dy < maxD2) neighborScratch.push(i);
      }
      if (neighborScratch.length === 0) return -1;
      return neighborScratch[Math.floor(Math.random() * neighborScratch.length)];
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);

      const hasCursor = cursor.x > -1000;
      if (hasCursor) {
        ctx.drawImage(cursorAura, cursor.x - 130, cursor.y - 130, 260, 260);
      }

      const maxD = linkDist();
      const maxD2 = maxD * maxD;
      const nearD2 = maxD2 * 0.32;

      closeEdges.length = 0;
      boostedEdges.length = 0;

      // Pass 1: Distant ambient synaptic edges (batched)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.11)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            if (hasCursor) {
              const mx = (a.x + b.x) * 0.5 - cursor.x;
              const my = (a.y + b.y) * 0.5 - cursor.y;
              if (mx * mx + my * my < cursorReach2) {
                boostedEdges.push(a, b);
                continue;
              }
            }
            if (d2 < nearD2) {
              closeEdges.push(a, b);
              continue;
            }
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.stroke();

      // Pass 2: Close crisp ambient edges
      if (closeEdges.length > 0) {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.24)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let k = 0; k < closeEdges.length; k += 2) {
          ctx.moveTo(closeEdges[k].x, closeEdges[k].y);
          ctx.lineTo(closeEdges[k + 1].x, closeEdges[k + 1].y);
        }
        ctx.stroke();
      }

      // Pass 3: Cursor-boosted glowing edges
      if (boostedEdges.length > 0) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.56)';
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        for (let k = 0; k < boostedEdges.length; k += 2) {
          ctx.moveTo(boostedEdges[k].x, boostedEdges[k].y);
          ctx.lineTo(boostedEdges[k + 1].x, boostedEdges[k + 1].y);
        }
        ctx.stroke();
      }

      // Pass 4 & 5: Cursor-to-node Spider-Web Rays (Outer soft + Inner hot)
      hotCursorNodes.length = 0;
      if (hasCursor) {
        const innerR2 = (cursorReach * 0.54) ** 2;
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const dx = n.x - cursor.x;
          const dy = n.y - cursor.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < cursorReach2) {
            if (d2 < innerR2) {
              hotCursorNodes.push(n);
            } else {
              ctx.moveTo(cursor.x, cursor.y);
              ctx.lineTo(n.x, n.y);
            }
          }
        }
        ctx.stroke();

        if (hotCursorNodes.length > 0) {
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.64)';
          ctx.lineWidth = 1.55;
          ctx.beginPath();
          for (let i = 0; i < hotCursorNodes.length; i += 1) {
            ctx.moveTo(cursor.x, cursor.y);
            ctx.lineTo(hotCursorNodes[i].x, hotCursorNodes[i].y);
          }
          ctx.stroke();
        }
      }

      // Node halos for hubs & cursor-proximate neurons
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        let isNear = false;
        if (hasCursor) {
          const dx = n.x - cursor.x;
          const dy = n.y - cursor.y;
          isNear = dx * dx + dy * dy < cursorReach2 * 0.72;
        }
        if (n.r > 2 || isNear) {
          const hr = (isNear ? 13 : 10) * (0.9 + 0.14 * Math.sin(now / 650 + n.phase));
          ctx.drawImage(n.indigo ? haloIndigo : haloCyan, n.x - hr, n.y - hr, hr * 2, hr * 2);
        }
      }

      // Batched node cores: Cyan group
      ctx.fillStyle = 'rgba(186, 230, 253, 0.78)';
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.indigo) continue;
        let nr = n.r;
        if (hasCursor) {
          const dx = n.x - cursor.x;
          const dy = n.y - cursor.y;
          if (dx * dx + dy * dy < cursorReach2 * 0.72) nr *= 1.42;
        }
        ctx.moveTo(n.x + nr, n.y);
        ctx.arc(n.x, n.y, nr, 0, Math.PI * 2);
      }
      ctx.fill();

      // Batched node cores: Soft Indigo group
      ctx.fillStyle = 'rgba(165, 180, 252, 0.85)';
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!n.indigo) continue;
        let nr = n.r;
        if (hasCursor) {
          const dx = n.x - cursor.x;
          const dy = n.y - cursor.y;
          if (dx * dx + dy * dy < cursorReach2 * 0.72) nr *= 1.42;
        }
        ctx.moveTo(n.x + nr, n.y);
        ctx.arc(n.x, n.y, nr, 0, Math.PI * 2);
      }
      ctx.fill();

      // Glowing multi-hop signal comet sprites (default source-over avoids D3D11 pipeline flushes)
      for (let i = 0; i < pulses.length; i += 1) {
        const p = pulses[i];
        const na = nodes[p.a];
        const nb = nodes[p.b];
        if (!na || !nb) continue;
        const px = na.x + (nb.x - na.x) * p.t;
        const py = na.y + (nb.y - na.y) * p.t;
        ctx.drawImage(p.indigo ? cometIndigo : cometCyan, px - 10, py - 10, 20, 20);
      }
    };

    const spawnCursorComet = () => {
      if (pulses.length >= 14 || nodes.length < 4) return;
      nearIndices.length = 0;
      for (let i = 0; i < nodes.length; i += 1) {
        const dx = nodes[i].x - cursor.x;
        const dy = nodes[i].y - cursor.y;
        if (dx * dx + dy * dy < cursorReach2) nearIndices.push(i);
      }
      if (nearIndices.length === 0) return;
      const startIdx = nearIndices[Math.floor(Math.random() * nearIndices.length)];
      const nextIdx = pickNeighbor(startIdx);
      if (nextIdx >= 0) {
        pulses.push({
          a: startIdx,
          b: nextIdx,
          t: 0,
          hops: 2,
          indigo: Math.random() < 0.35,
        });
      }
    };

    const tick = (now) => {
      raf = 0;
      if (!running || !isVisible || document.hidden) {
        running = false;
        return;
      }

      if (lastDrawTs && now - lastDrawTs < 15.5) {
        if (running) raf = requestAnimationFrame(tick);
        return;
      }
      lastDrawTs = now;

      const dt = Math.min(40, now - (lastTs || now)) / 16.67;
      lastTs = now;
      if (spawnCooldown > 0) spawnCooldown -= dt;

      if (pointer.active) {
        cursor.x += (pointer.x - cursor.x) * 0.25;
        cursor.y += (pointer.y - cursor.y) * 0.25;
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -10 || n.x > w + 10) {
          n.vx *= -1;
          n.x = Math.max(-10, Math.min(w + 10, n.x));
        }
        if (n.y < -10 || n.y > h + 10) {
          n.vy *= -1;
          n.y = Math.max(-10, Math.min(h + 10, n.y));
        }
        if (cursor.x > -1000) {
          const dx = cursor.x - n.x;
          const dy = cursor.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > 25 && d2 < cursorReach2) {
            const d = Math.sqrt(d2);
            const pull = 0.015 * (1 - d / cursorReach) * dt;
            n.x += (dx / d) * pull * 10;
            n.y += (dy / d) * pull * 10;
          }
        }
      }

      pulseClock += dt;
      if (pulseClock > 12 && pulses.length < 14 && nodes.length > 4) {
        pulseClock = 0;
        const idx = Math.floor(Math.random() * nodes.length);
        const nextIdx = pickNeighbor(idx);
        if (nextIdx >= 0) {
          pulses.push({
            a: idx,
            b: nextIdx,
            t: 0,
            hops: 2,
            indigo: idx % 3 === 0,
          });
        }
      }

      nextPulses.length = 0;
      for (let i = 0; i < pulses.length; i += 1) {
        const p = pulses[i];
        p.t += 0.024 * dt * speedScale;
        if (p.t < 1) {
          nextPulses.push(p);
        } else if (p.hops > 0) {
          const nextIdx = pickNeighbor(p.b, p.a);
          if (nextIdx >= 0) {
            p.a = p.b;
            p.b = nextIdx;
            p.t = 0;
            p.hops -= 1;
            nextPulses.push(p);
          }
        }
      }
      const swap = pulses;
      pulses = nextPulses;
      nextPulses = swap;

      draw(now);
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !isVisible || document.hidden) return;
      running = true;
      lastTs = 0;
      lastDrawTs = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    setup();
    start();

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setup();
        draw(performance.now());
      }, 160);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry.isIntersecting);
        if (isVisible) start();
        else stop();
      },
      { rootMargin: '0px' }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const pointerHost = canvas.closest('section, footer') || canvas;
    const onScrollMark = () => {
      rectDirty = true;
    };

    const onPointerMove = (e) => {
      if (rectDirty || !canvasRect) {
        canvasRect = canvas.getBoundingClientRect();
        rectDirty = false;
      }
      const px = e.clientX - canvasRect.left;
      const py = e.clientY - canvasRect.top;
      pointer.x = px;
      pointer.y = py;
      pointer.active = true;

      const moveD2 = (px - pointer.lastX) ** 2 + (py - pointer.lastY) ** 2;
      if (moveD2 > 22 && spawnCooldown <= 0) {
        pointer.lastX = px;
        pointer.lastY = py;
        spawnCooldown = 14;
        if (cursor.x < -1000) {
          cursor.x = px;
          cursor.y = py;
        }
        spawnCursorComet();
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      cursor.x = -9999;
      cursor.y = -9999;
    };

    window.addEventListener('scroll', onScrollMark, { passive: true });
    if (!window.matchMedia('(hover: none)').matches) {
      pointerHost.addEventListener('pointermove', onPointerMove, { passive: true });
      pointerHost.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      stop();
      observer.disconnect();
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScrollMark);
      pointerHost.removeEventListener('pointermove', onPointerMove);
      pointerHost.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [density, showGrid]);

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.9,
      }}
    >
      {showGrid && (
        <canvas
          ref={gridCanvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}
