import { useRef } from 'react';
import profileImg from '../../assets/images/profile.jpg';
import { Icon } from './Icons';

const CORE_NODES = [
  // Central nucleus
  { id: 'nucleus', cx: 260, cy: 248, r: 24, fill: 'url(#hero-core-sphere)', delay: '0s', glow: true },

  // Inner cortical relay ring (7 nodes)
  { id: 'in-1', cx: 260, cy: 138, r: 15, fill: 'url(#hero-teal-sphere)', delay: '0.15s', glow: true },
  { id: 'in-2', cx: 356, cy: 186, r: 13, fill: 'url(#hero-emerald-sphere)', delay: '0.3s' },
  { id: 'in-3', cx: 368, cy: 294, r: 15, fill: 'url(#hero-amber-sphere)', delay: '0.45s', glow: true },
  { id: 'in-4', cx: 282, cy: 364, r: 13, fill: 'url(#hero-teal-sphere)', delay: '0.6s' },
  { id: 'in-5', cx: 162, cy: 314, r: 15, fill: 'url(#hero-emerald-sphere)', delay: '0.75s', glow: true },
  { id: 'in-6', cx: 154, cy: 194, r: 13, fill: 'url(#hero-amber-sphere)', delay: '0.9s' },

  // Outer asymmetric cortical hubs (12 nodes)
  { id: 'out-1', cx: 190, cy: 64, r: 9.5, fill: 'url(#hero-teal-sphere)', delay: '0.2s' },
  { id: 'out-2', cx: 344, cy: 70, r: 11, fill: 'url(#hero-amber-sphere)', delay: '0.4s', glow: true },
  { id: 'out-3', cx: 450, cy: 146, r: 10.5, fill: 'url(#hero-teal-sphere)', delay: '0.55s' },
  { id: 'out-4', cx: 468, cy: 256, r: 12.5, fill: 'url(#hero-emerald-sphere)', delay: '0.7s', glow: true },
  { id: 'out-5', cx: 432, cy: 372, r: 9.5, fill: 'url(#hero-amber-sphere)', delay: '0.85s' },
  { id: 'out-6', cx: 336, cy: 432, r: 11, fill: 'url(#hero-emerald-sphere)', delay: '1.0s' },
  { id: 'out-7', cx: 204, cy: 434, r: 10, fill: 'url(#hero-teal-sphere)', delay: '0.35s' },
  { id: 'out-8', cx: 92, cy: 382, r: 12, fill: 'url(#hero-amber-sphere)', delay: '0.5s', glow: true },
  { id: 'out-9', cx: 52, cy: 266, r: 10.5, fill: 'url(#hero-teal-sphere)', delay: '0.65s' },
  { id: 'out-10', cx: 78, cy: 122, r: 11.5, fill: 'url(#hero-emerald-sphere)', delay: '0.8s', glow: true },
  { id: 'out-11', cx: 416, cy: 206, r: 7.5, fill: 'url(#hero-teal-sphere)', delay: '0.95s' },
  { id: 'out-12', cx: 108, cy: 242, r: 7.5, fill: 'url(#hero-amber-sphere)', delay: '1.1s' },

  // Ambient micro-sparks
  { id: 'spark-1', cx: 274, cy: 42, r: 3.5, fill: '#5eead4', delay: '0.2s', drift: true },
  { id: 'spark-2', cx: 486, cy: 196, r: 3.2, fill: '#fbbf24', delay: '0.9s', drift: true },
  { id: 'spark-3', cx: 42, cy: 192, r: 3.6, fill: '#34d399', delay: '1.4s', drift: true },
  { id: 'spark-4', cx: 266, cy: 456, r: 3.2, fill: '#fbbf24', delay: '1.8s', drift: true },
];

const CORE_EDGES = [
  // Radial axons from nucleus
  { d: 'M260 248 L260 138', stroke: '#34d399', opacity: 0.48, width: 2 },
  { d: 'M260 248 L356 186', stroke: '#2dd4bf', opacity: 0.44, width: 1.8 },
  { d: 'M260 248 L368 294', stroke: '#fbbf24', opacity: 0.42, width: 1.8 },
  { d: 'M260 248 L282 364', stroke: '#2dd4bf', opacity: 0.46, width: 2 },
  { d: 'M260 248 L162 314', stroke: '#34d399', opacity: 0.46, width: 2 },
  { d: 'M260 248 L154 194', stroke: '#fbbf24', opacity: 0.4, width: 1.8 },

  // Inner cortical hexagon
  { d: 'M260 138 L356 186 L368 294 L282 364 L162 314 L154 194 Z', stroke: '#2dd4bf', opacity: 0.34, width: 1.4 },

  // Cross-synapses
  { d: 'M154 194 L356 186', stroke: '#5eead4', opacity: 0.22, width: 1.1 },
  { d: 'M162 314 L368 294', stroke: '#fbbf24', opacity: 0.2, width: 1.1 },
  { d: 'M260 138 L162 314', stroke: '#34d399', opacity: 0.2, width: 1.1 },
  { d: 'M260 138 L368 294', stroke: '#2dd4bf', opacity: 0.2, width: 1.1 },

  // Outer cortical arcs & links
  { d: 'M190 64 L260 138 L344 70 L356 186 L450 146', stroke: '#2dd4bf', opacity: 0.36, width: 1.3 },
  { d: 'M356 186 L416 206 L468 256 L368 294', stroke: '#34d399', opacity: 0.38, width: 1.4 },
  { d: 'M368 294 L432 372 L336 432 L282 364', stroke: '#fbbf24', opacity: 0.34, width: 1.3 },
  { d: 'M282 364 L204 434 L162 314 L92 382', stroke: '#2dd4bf', opacity: 0.34, width: 1.3 },
  { d: 'M162 314 L52 266 L108 242 L154 194 L78 122 L190 64', stroke: '#34d399', opacity: 0.36, width: 1.4 },
  { d: 'M78 122 Q260 32 450 146', stroke: '#2dd4bf', opacity: 0.22, width: 1.1 },
  { d: 'M92 382 Q260 470 432 372', stroke: '#fbbf24', opacity: 0.22, width: 1.1 },
];

const PULSE_PATHS = [
  { path: 'M78 122 L154 194 L260 248 L368 294 L432 372', dur: '4.6s', begin: '0s', color: '#5eead4' },
  { path: 'M450 146 L356 186 L260 248 L162 314 L92 382', dur: '5.1s', begin: '0.8s', color: '#34d399' },
  { path: 'M190 64 L260 138 L356 186 L468 256', dur: '4.2s', begin: '1.5s', color: '#fbbf24' },
  { path: 'M344 70 L260 138 L154 194 L52 266', dur: '4.9s', begin: '2.1s', color: '#5eead4' },
  { path: 'M204 434 L282 364 L260 248 L260 138 L190 64', dur: '5.4s', begin: '0.4s', color: '#fbbf24' },
  { path: 'M336 432 L282 364 L368 294 L468 256', dur: '4.0s', begin: '1.2s', color: '#34d399' },
  { path: 'M108 242 L154 194 L260 138 L344 70', dur: '4.4s', begin: '2.6s', color: '#5eead4' },
];

export function HeroNeuralCore({ lang }) {
  const stageRef = useRef(null);

  const handlePointerMove = (e) => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-ny * 11).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(nx * 12).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={stageRef}
      className="core-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '6% 8% 14%',
          borderRadius: '999px',
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.3), rgba(45, 212, 191, 0.14) 45%, rgba(245, 158, 11, 0.08) 66%, transparent 78%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
        }}
      />

      <div className="core-tilt-layer">
        <svg
          viewBox="-60 -60 640 620"
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'visible',
          }}
        >
          <defs>
            <radialGradient id="hero-core-sphere" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="32%" stopColor="#34d399" />
              <stop offset="72%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </radialGradient>
            <radialGradient id="hero-emerald-sphere" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="38%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#065f46" />
            </radialGradient>
            <radialGradient id="hero-teal-sphere" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ccfbf1" />
              <stop offset="38%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#0f766e" />
            </radialGradient>
            <radialGradient id="hero-amber-sphere" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="40%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
            <filter id="hero-node-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dual-shell tilted orbital rings */}
          <g className="core-ring">
            <ellipse
              cx="260"
              cy="248"
              rx="248"
              ry="108"
              transform="rotate(-24 260 248)"
              fill="none"
              stroke="#2dd4bf"
              strokeOpacity="0.24"
              strokeWidth="1.35"
              strokeDasharray="6 10"
            />
          </g>
          <g className="core-ring core-ring-rev">
            <ellipse
              cx="260"
              cy="248"
              rx="236"
              ry="96"
              transform="rotate(28 260 248)"
              fill="none"
              stroke="#fbbf24"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="3 9"
            />
          </g>

          {/* Outer atmospheric halo */}
          <circle
            cx="260"
            cy="248"
            r="196"
            fill="none"
            stroke="#10b981"
            strokeOpacity="0.12"
            strokeWidth="1"
          />

          <g className="core-float">
            {/* Synaptic links */}
            {CORE_EDGES.map((edge, idx) => (
              <path
                key={edge.d}
                d={edge.d}
                pathLength="1"
                fill="none"
                stroke={edge.stroke}
                strokeOpacity={edge.opacity}
                strokeWidth={edge.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="core-link"
                style={{ animationDelay: `${(idx * 0.045).toFixed(2)}s` }}
              />
            ))}

            {/* Animated energy signal pulses */}
            {PULSE_PATHS.map((pulse) => (
              <g key={pulse.path} className="hero-pulse-dot" filter="url(#hero-node-glow)">
                <circle r="3.6" fill={pulse.color}>
                  <animateMotion dur={pulse.dur} begin={pulse.begin} repeatCount="indefinite" path={pulse.path} />
                </circle>
              </g>
            ))}

            {/* 3D shaded vector spheres */}
            {CORE_NODES.map((node) => (
              <circle
                key={node.id}
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.fill}
                filter={node.glow ? 'url(#hero-node-glow)' : undefined}
                className={node.drift ? 'core-drift' : 'core-node'}
                style={{ animationDelay: node.delay }}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="hero-core-chip">
        <img
          src={profileImg}
          alt={lang === 'vi' ? 'Chân dung kỹ sư AI Phan Cao Huy' : 'Portrait of AI Engineer Phan Cao Huy'}
          className="hero-core-img"
        />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem' }}>
            <p style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, whiteSpace: 'nowrap' }}>
              Phan Cao Huy
            </p>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.18)',
                border: '1px solid rgba(52, 211, 153, 0.4)',
                padding: '0.16rem 0.5rem',
                fontSize: '0.68rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                color: '#6ee7b7',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <Icon name="award" size={11} />
              2026 TOP GPA
            </span>
          </div>
          <p className="hero-core-sub">
            {lang === 'vi' ? 'HCMOU K23 KHMT · Thực tập AI CyberTech' : 'HCMOU K23 CS · CyberTech AI Intern'}
          </p>
        </div>
      </div>
    </div>
  );
}
