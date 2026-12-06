import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS_DATA, SOLUTION_HALLS } from '../data/portfolioData';
import { Icon } from './fx/Icons';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const ShowroomCard = memo(function ShowroomCard({ entry, index, z, lang, setNode }) {
  if (entry.kind === 'hall') return null;
  const { item, group } = entry;
  return (
    <div
      ref={setNode}
      className="sr-item"
      data-active="false"
      data-index={index}
      style={{ '--z': `${z}px`, '--side': entry.side }}
    >
      <div className="sr-card">
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 10',
            background: item.coverBg || '#0a1018',
            padding: item.coverFit === 'contain' ? '0.35rem' : 0,
          }}
        >
          <img
            src={item.cover}
            alt={item.title[lang]}
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: item.coverFit || 'cover',
              objectPosition: item.coverPosition || '50% 0%',
              borderRadius: item.coverFit === 'contain' ? '0.55rem' : 0,
            }}
          />
        </div>
        <div style={{ padding: '0.72rem 0.95rem' }}>
          <p style={{ fontSize: '0.94rem', fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{item.title[lang]}</p>
          <p style={{ fontSize: '0.73rem', color: 'rgba(94, 234, 212, 0.85)', marginTop: '0.18rem' }}>
            {group.title[lang]}
          </p>
        </div>
      </div>
    </div>
  );
});

/* Reverse-engineered from cybertech.com.vn/san-pham Showroom (module 995654) */
export function Showroom3D({ onSwitchToList, onSelectProject }) {
  const { lang, t } = usePreferences();
  const sLabels = t.projectsSection.showroom;

  const entries = useMemo(() => {
    const out = [];
    SOLUTION_HALLS.forEach((hall, hIdx) => {
      out.push({ kind: 'hall', key: `h-${hall.id}`, group: hall, hallIndex: hIdx });
      const hallItems = PROJECTS_DATA.filter((p) => p.hallId === hall.id);
      hallItems.forEach((item, idx) => {
        out.push({
          kind: 'item',
          key: `i-${hall.id}-${item.id}`,
          item,
          group: hall,
          hallIndex: hIdx,
          side: idx % 2 === 0 ? -1 : 1,
        });
      });
    });
    return out;
  }, []);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const floorRef = useRef(null);
  const cardRefs = useRef([]);
  const opacityCacheRef = useRef([]);
  const metricsRef = useRef(null);
  const camZRef = useRef(0);
  const targetZRef = useRef(0);
  const rafRef = useRef(null);
  const lastTsRef = useRef(0);
  const activeIdxRef = useRef(0);
  const wheelLockRef = useRef(0);

  const [metrics, setMetrics] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const measure = () => {
      const w = stage.clientWidth || 1000;
      const h = stage.clientHeight || 600;
      const small = w < 720;
      const pw = small ? 0.7 * w : clamp(0.27 * w, 300, 410);
      const persp = Math.max(640, 0.85 * Math.min(w, 1500));
      const step = 0.82 * pw;
      const focus = 0.5 * persp;
      const zs = [];
      let acc = 0;
      entries.forEach((ent, i) => {
        if (i > 0) acc += ent.kind === 'hall' ? 1.5 * step : step;
        zs.push(acc);
      });
      const m = {
        w,
        h,
        persp,
        pw,
        ph: pw * (10 / 16) + 54,
        xo: small ? 0.34 * w : clamp(0.31 * w, 330, 600),
        rot: small ? -32 : -52,
        focus,
        lift: 0.34 * focus,
        step,
        y: small ? -(0.12 * h) : -(0.115 * h),
        zs,
        cams: zs.map((z) => z - focus),
      };
      metricsRef.current = m;
      setMetrics(m);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [entries]);

  const paint = useCallback(() => {
    const m = metricsRef.current;
    if (!m || !worldRef.current) return;
    worldRef.current.style.transform = `translate3d(0,0,${camZRef.current}px)`;
    if (floorRef.current) {
      const mod = ((camZRef.current % m.step) + m.step) % m.step;
      floorRef.current.style.transform = `translate3d(0,${0.36 * m.h}px,${-2 * m.persp + 0.6 * m.persp + mod}px) rotateX(90deg)`;
    }
    let bestIdx = 0;
    let bestDist = Infinity;
    m.zs.forEach((z, idx) => {
      const el = cardRefs.current[idx];
      const rel = -z + camZRef.current;
      if (el) {
        const op =
          Math.round(
            50 * Math.min(clamp((rel + 7.5 * m.step) / (3 * m.step), 0, 1), clamp((-rel - 0.25 * m.focus) / (0.5 * m.focus), 0, 1))
          ) / 50;
        if (opacityCacheRef.current[idx] !== op) {
          opacityCacheRef.current[idx] = op;
          el.style.opacity = String(op);
          el.style.visibility = op === 0 ? 'hidden' : 'visible';
        }
      }
      const d = Math.abs(camZRef.current - m.cams[idx]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });

    if (bestIdx !== activeIdxRef.current) {
      cardRefs.current[activeIdxRef.current]?.setAttribute('data-active', 'false');
      activeIdxRef.current = bestIdx;
      cardRefs.current[bestIdx]?.setAttribute('data-active', 'true');
      setActiveIdx(bestIdx);
    }
  }, []);

  const animate = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTsRef.current = performance.now();
    const frame = (now) => {
      rafRef.current = null;
      const dt = Math.min(now - lastTsRef.current, 64);
      lastTsRef.current = now;
      const diff = targetZRef.current - camZRef.current;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(diff) < 0.4) {
        camZRef.current = targetZRef.current;
      } else {
        camZRef.current += diff * (1 - Math.exp(-0.0085 * dt));
      }
      paint();
      if (camZRef.current !== targetZRef.current) {
        rafRef.current = requestAnimationFrame(frame);
      }
    };
    rafRef.current = requestAnimationFrame(frame);
  }, [paint]);

  const jumpTo = useCallback(
    (idx) => {
      const m = metricsRef.current;
      if (!m) return;
      targetZRef.current = m.cams[clamp(idx, 0, m.cams.length - 1)];
      animate();
    },
    [animate]
  );

  const stepBy = useCallback(
    (delta) => {
      const now = performance.now();
      if (now < wheelLockRef.current) return;
      wheelLockRef.current = now + 380;
      jumpTo(activeIdxRef.current + delta);
    },
    [jumpTo]
  );

  useEffect(() => {
    if (!metrics) return;
    const isInit = camZRef.current === 0 && targetZRef.current === 0;
    if (isInit) {
      camZRef.current = metrics.cams[0] - 1.5 * metrics.focus;
      // Land on GIAN 1/3 hall overview with flanking 3D perspective walls visible
      activeIdxRef.current = 0;
      setActiveIdx(0);
    }
    targetZRef.current = metrics.cams[clamp(activeIdxRef.current, 0, metrics.cams.length - 1)];
    if (!isInit) camZRef.current = targetZRef.current;
    animate();
  }, [metrics, animate]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    let lastWheel = 0;
    const isCenteredInViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < 140 && rect.bottom > window.innerHeight * 0.45;
    };

    const onWheel = (e) => {
      if (!isCenteredInViewport()) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if ((dir > 0 && activeIdxRef.current >= entries.length - 1) || (dir < 0 && activeIdxRef.current <= 0)) {
        return;
      }
      e.preventDefault();
      const now = performance.now();
      const fresh = now - lastWheel > 150;
      lastWheel = now;
      if (fresh && Math.abs(e.deltaY) >= 4) stepBy(dir);
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === 'Enter') {
        const cur = entries[activeIdxRef.current];
        if (cur?.kind === 'item') onSelectProject(cur.item);
      }
    };

    let dragStart = null;
    let moved = false;
    const onPointerDown = (e) => {
      if (e.target.closest('button, a')) return;
      dragStart = { x: e.clientX, y: e.clientY };
      moved = false;
    };
    const onPointerUp = (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      dragStart = null;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) stepBy(dx < 0 ? 1 : -1);
      else if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) stepBy(dy < 0 ? 1 : -1);
    };
    const onClick = (e) => {
      if (moved) return;
      const card = e.target.closest('.sr-item[data-index]');
      if (!card) return;
      const idx = Number(card.dataset.index);
      const ent = entries[idx];
      if (!ent || ent.kind !== 'item') return;
      if (idx === activeIdxRef.current) onSelectProject(ent.item);
      else jumpTo(idx);
    };

    const onPointerMove = (e) => {
      if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--px', `${(nx * 4.5).toFixed(2)}%`);
      el.style.setProperty('--py', `${(ny * 3.5).toFixed(2)}%`);
    };
    const onPointerLeave = () => {
      el.style.setProperty('--px', '0%');
      el.style.setProperty('--py', '0%');
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('click', onClick);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('click', onClick);
    };
  }, [entries, stepBy, jumpTo, onSelectProject]);

  useEffect(() => () => rafRef.current && cancelAnimationFrame(rafRef.current), []);

  const current = entries[activeIdx];
  const hallIndices = entries.flatMap((ent, idx) => (ent.kind === 'hall' ? [idx] : []));

  const cssVars = metrics
    ? {
        '--persp': `${metrics.persp}px`,
        '--pw': `${metrics.pw}px`,
        '--ph': `${metrics.ph}px`,
        '--xo': `${metrics.xo}px`,
        '--rot': `${metrics.rot}deg`,
        '--lift': `${metrics.lift}px`,
        '--y': `${metrics.y}px`,
        '--step': `${metrics.step}px`,
      }
    : undefined;

  return (
    <div ref={rootRef} tabIndex={0} aria-label={sLabels.title} className="sr-root" style={cssVars}>
      <div ref={stageRef} className="sr-stage">
        {metrics && (
          <div
            ref={floorRef}
            className="sr-floor"
            style={{
              width: 2 * metrics.w,
              height: 4 * metrics.persp + metrics.step,
              marginLeft: -metrics.w,
              marginTop: -(4 * metrics.persp + metrics.step) / 2,
            }}
          />
        )}
        {metrics && (
          <div ref={worldRef} className="sr-world">
            {entries.map((ent, idx) => (
              <ShowroomCard
                key={ent.key}
                entry={ent}
                index={idx}
                z={-metrics.zs[idx]}
                lang={lang}
                setNode={(node) => {
                  cardRefs.current[idx] = node;
                }}
              />
            ))}
          </div>
        )}
        <div className="sr-fog" />
      </div>

      {/* Top Overlay Toolbar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 1.25rem',
        }}
      >
        <span
          style={{
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            padding: '0.45rem 1rem',
            fontSize: '0.84rem',
            fontWeight: 700,
          }}
        >
          {sLabels.title}
        </span>

        <button
          type="button"
          onClick={onSwitchToList}
          className="btn-on-dark"
          style={{ height: '2.45rem', borderRadius: '999px', paddingInline: '1rem', fontSize: '0.84rem' }}
        >
          <Icon name="list" size={16} />
          <span>{t.projectsSection.backToCatalog}</span>
        </button>
      </div>

      {/* Floating Hall Title when landing on Hall Portal */}
      {current?.kind === 'hall' && (
        <div
          key={current.key}
          className="sr-hall-title"
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            insetInline: 0,
            top: '4.1rem',
            zIndex: 10,
            paddingInline: '1.5rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#5eead4',
            }}
          >
            {sLabels.hallTemplate
              .replace('{i}', String(current.hallIndex + 1))
              .replace('{n}', String(SOLUTION_HALLS.length))}
          </p>
          <h3 style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.85rem)', fontWeight: 800, marginTop: '0.45rem', lineHeight: 1.15 }}>
            {current.group.title[lang]}
          </h3>
          <p style={{ marginTop: '0.45rem', fontSize: '0.95rem', color: 'rgba(237,244,241,0.78)' }}>
            {sLabels.countTemplate.replace(
              '{n}',
              String(PROJECTS_DATA.filter((p) => p.hallId === current.group.id).length)
            )}
          </p>
        </div>
      )}

      {/* Left Hall Dot Navigation Rail */}
      <ol
        aria-label="Solution Halls"
        style={{
          position: 'absolute',
          left: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
        }}
      >
        {hallIndices.map((idx) => {
          const ent = entries[idx];
          const isCurr = current?.hallIndex === ent.hallIndex;
          return (
            <li key={ent.key}>
              <button
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={ent.group.title[lang]}
                title={ent.group.title[lang]}
                style={{
                  display: 'block',
                  width: '0.62rem',
                  height: isCurr ? '1.85rem' : '0.62rem',
                  borderRadius: '999px',
                  background: isCurr ? '#2dd4bf' : 'rgba(255,255,255,0.35)',
                  transition: 'all 0.25s',
                }}
              />
            </li>
          );
        })}
      </ol>

      {/* Bottom Glass HUD Dock */}
      <div
        style={{
          position: 'absolute',
          insetInline: 0,
          bottom: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'center',
          padding: '0.85rem 1rem',
        }}
      >
        <div
          data-hud-dock="true"
          aria-live="polite"
          style={{
            width: '100%',
            maxWidth: '46rem',
            borderRadius: '1.1rem',
            border: '1px solid rgba(255,255,255,0.16)',
            background: 'rgba(6, 9, 15, 0.9)',
            backdropFilter: 'blur(12px)',
            padding: '0.85rem 1.15rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-pop)',
          }}
        >
          {current?.kind === 'item' ? (
            <div>
              <p
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#5eead4',
                }}
              >
                {current.group.title[lang]}
              </p>
              <h3 style={{ fontSize: '1.18rem', fontWeight: 800, marginTop: '0.15rem', lineHeight: 1.25 }}>
                {current.item.title[lang]}
              </h3>
              <p
                style={{
                  fontSize: '0.83rem',
                  color: 'rgba(255,255,255,0.74)',
                  marginTop: '0.2rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '100%',
                }}
              >
                {current.item.tagline[lang]}
              </p>
            </div>
          ) : (
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.76)' }}>{sLabels.hint}</p>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: current?.kind === 'item' ? 'space-between' : 'center',
              gap: '0.65rem',
              marginTop: '0.7rem',
              paddingTop: '0.65rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {current?.kind === 'item' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                <button type="button" onClick={() => onSelectProject(current.item)} className="btn-white-pill" style={{ height: '2.2rem', paddingInline: '1rem', fontSize: '0.82rem' }}>
                  <span>{t.projectsSection.inspectBtn}</span>
                  <Icon name="arrowRight" size={14} />
                </button>
                {current.item.demo && (
                  <a
                    href={current.item.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ height: '2.2rem', borderRadius: '999px', paddingInline: '0.95rem', fontSize: '0.82rem' }}
                  >
                    <span>{t.projectsSection.liveDemoBtn}</span>
                    <Icon name="external" size={13} />
                  </a>
                )}
                {current.item.github && (
                  <a
                    href={current.item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-on-dark"
                    style={{ height: '2.2rem', borderRadius: '999px', paddingInline: '0.9rem', fontSize: '0.82rem' }}
                  >
                    <Icon name="github" size={14} />
                    <span>{t.projectsSection.githubBtn}</span>
                  </a>
                )}
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginInline: current?.kind === 'item' ? undefined : 'auto' }}>
              <button
                type="button"
                onClick={() => stepBy(-1)}
                disabled={activeIdx <= 0}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  height: '2.05rem',
                  paddingInline: '0.75rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  fontSize: '0.8rem',
                  opacity: activeIdx <= 0 ? 0.35 : 1,
                }}
              >
                <Icon name="chevronUp" size={14} />
                <span>{sLabels.prev}</span>
              </button>

              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'rgba(255,255,255,0.65)', minWidth: '3.2rem' }}>
                {activeIdx + 1} / {entries.length}
              </span>

              <button
                type="button"
                onClick={() => stepBy(1)}
                disabled={activeIdx >= entries.length - 1}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  height: '2.05rem',
                  paddingInline: '0.75rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  fontSize: '0.8rem',
                  opacity: activeIdx >= entries.length - 1 ? 0.35 : 1,
                }}
              >
                <span>{sLabels.next}</span>
                <Icon name="chevronDown" size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
