import { useEffect, useRef } from 'react';

const CX = 260;
const CY = 240;

const polar = (r, deg) => {
  const rad = (deg * Math.PI) / 180;
  return [+(CX + r * Math.cos(rad)).toFixed(1), +(CY + r * Math.sin(rad)).toFixed(1)];
};

// 1 center hub + 6 inner hexagon nodes + 12 outer hex-lattice nodes = 19 nodes
const NODES = [
  { id: 0, x: CX, y: CY, r: 15, tier: 'hub' },
  // Inner hexagon (1..6)
  ...Array.from({ length: 6 }, (_, i) => {
    const [x, y] = polar(84, i * 60 - 90);
    return { id: i + 1, x, y, r: i % 2 === 0 ? 9.5 : 8.5, tier: i % 2 === 0 ? 'cyan' : 'indigo' };
  }),
  // Outer 12-node hexagonal lattice (7..18): alternating main vertices (r=172) & edge mid-nodes (r=144)
  ...Array.from({ length: 12 }, (_, i) => {
    const isVertex = i % 2 === 0;
    const [x, y] = polar(isVertex ? 172 : 144, i * 30 - 90);
    return {
      id: i + 7,
      x,
      y,
      r: isVertex ? 7.5 : 5.5,
      tier: i % 4 === 0 ? 'cyan' : isVertex ? 'indigo' : 'soft',
    };
  }),
];

const EDGES = (() => {
  const pairs = [];
  // Hub -> inner hex
  for (let i = 1; i <= 6; i += 1) {
    pairs.push([0, i, 'strong']);
  }
  // Inner hex ring
  for (let i = 0; i < 6; i += 1) {
    pairs.push([i + 1, ((i + 1) % 6) + 1, 'strong']);
  }
  // Inner hex -> outer lattice (each inner node connects to its outer vertex + two adjacent mid-nodes)
  for (let i = 0; i < 6; i += 1) {
    const inner = i + 1;
    const outerVertex = 7 + i * 2;
    const prevMid = 7 + ((i * 2 + 11) % 12);
    const nextMid = 7 + ((i * 2 + 1) % 12);
    pairs.push([inner, outerVertex, 'mid']);
    pairs.push([inner, prevMid, 'soft']);
    pairs.push([inner, nextMid, 'soft']);
  }
  // Outer 12-node perimeter
  for (let i = 0; i < 12; i += 1) {
    pairs.push([7 + i, 7 + ((i + 1) % 12), i % 2 === 0 ? 'mid' : 'soft']);
  }
  // Cross-chords between outer hex vertices for crisp crystalline symmetry
  for (let i = 0; i < 6; i += 1) {
    const a = 7 + i * 2;
    const b = 7 + (((i + 1) % 6) * 2);
    pairs.push([a, b, 'faint']);
  }
  return pairs;
})();

// Static glowing synapse accent dots placed along lattice diagonals (zero SMIL CPU repaints)
const SYNAPSE_ACCENTS = [
  { x: 260, y: 198, fill: '#38bdf8' },
  { x: 296.4, y: 219, fill: '#818cf8' },
  { x: 223.6, y: 261, fill: '#7dd3fc' },
  { x: 296.4, y: 261, fill: '#a5b4fc' },
];

export function HeroNeuralCore() {
  const stageRef = useRef(null);
  const rectRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const measure = () => {
      rectRef.current = el.getBoundingClientRect();
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    if (!rectRef.current) rectRef.current = el.getBoundingClientRect();
    const r = rectRef.current;
    if (!r || !r.width || !r.height) return;

    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    el.style.setProperty('--rx', `${(-clampedY * 7).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(clampedX * 8).toFixed(2)}deg`);
  };

  const handlePointerEnter = () => {
    const el = stageRef.current;
    if (el) rectRef.current = el.getBoundingClientRect();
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
      aria-hidden="true"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ '--rx': '0deg', '--ry': '0deg' }}
    >
      <div className="core-tilt-layer">
        <svg
          viewBox="0 0 520 480"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <radialGradient id="hex-aura-outer" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
              <stop offset="48%" stopColor="#6366f1" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0a70b8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="hex-aura-hub" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="hex-node-hub" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="35%" stopColor="#38bdf8" />
              <stop offset="78%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#4f46e5" />
            </radialGradient>

            <radialGradient id="hex-node-cyan" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="42%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </radialGradient>

            <radialGradient id="hex-node-indigo" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="45%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4338ca" />
            </radialGradient>

            <radialGradient id="hex-node-soft" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="52%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </radialGradient>

            <linearGradient id="hex-edge-strong" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.52" />
            </linearGradient>
          </defs>

          {/* Soft transparent radial aura (no SVG gaussian blur filter) */}
          <circle cx={CX} cy={CY} r="218" fill="url(#hex-aura-outer)" />
          <circle cx={CX} cy={CY} r="76" fill="url(#hex-aura-hub)" />

          {/* Structural hexagonal boundary rings */}
          <circle
            cx={CX}
            cy={CY}
            r="172"
            stroke="rgba(56, 189, 248, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx={CX} cy={CY} r="84" stroke="rgba(129, 140, 248, 0.16)" strokeWidth="1" />

          {/* Static angled dashed orbital ellipses */}
          <ellipse
            cx={CX}
            cy={CY}
            rx="208"
            ry="118"
            transform={`rotate(-24 ${CX} ${CY})`}
            stroke="rgba(56, 189, 248, 0.34)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="204"
            ry="114"
            transform={`rotate(26 ${CX} ${CY})`}
            stroke="rgba(129, 140, 248, 0.28)"
            strokeWidth="1.15"
            strokeDasharray="4 9"
          />

          {/* Neural graph edges */}
          <g>
            {EDGES.map(([aIdx, bIdx, weight], idx) => {
              const a = NODES[aIdx];
              const b = NODES[bIdx];
              let stroke = 'rgba(125, 211, 252, 0.22)';
              let strokeWidth = 1;
              if (weight === 'strong') {
                stroke = 'url(#hex-edge-strong)';
                strokeWidth = 1.65;
              } else if (weight === 'mid') {
                stroke = 'rgba(56, 189, 248, 0.36)';
                strokeWidth = 1.25;
              } else if (weight === 'faint') {
                stroke = 'rgba(129, 140, 248, 0.14)';
                strokeWidth = 0.9;
              }
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* Static synapse accent nodes along lattice diagonals */}
          <g>
            {SYNAPSE_ACCENTS.map((pt, idx) => (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r="7" fill={pt.fill} opacity="0.22" />
                <circle cx={pt.x} cy={pt.y} r="3" fill={pt.fill} />
              </g>
            ))}
          </g>

          {/* Nodes (1 + 6 + 12 = 19) */}
          <g>
            {NODES.map((n) => {
              const fillUrl =
                n.tier === 'hub'
                  ? 'url(#hex-node-hub)'
                  : n.tier === 'cyan'
                    ? 'url(#hex-node-cyan)'
                    : n.tier === 'indigo'
                      ? 'url(#hex-node-indigo)'
                      : 'url(#hex-node-soft)';
              const haloColor =
                n.tier === 'indigo' ? 'rgba(129, 140, 248, 0.24)' : 'rgba(56, 189, 248, 0.24)';

              return (
                <g key={n.id}>
                  {(n.tier === 'hub' || n.tier === 'cyan' || n.tier === 'indigo') && (
                    <circle cx={n.x} cy={n.y} r={n.r * 1.9} fill={haloColor} />
                  )}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={n.r}
                    fill={fillUrl}
                    stroke="rgba(224, 242, 254, 0.42)"
                    strokeWidth={n.tier === 'hub' ? 1.5 : 0.9}
                  />
                  {n.tier === 'hub' && (
                    <circle cx={n.x - 4} cy={n.y - 4.5} r="3.5" fill="rgba(255,255,255,0.68)" />
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
