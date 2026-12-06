const CX = 120;
const CY = 120;

const polar = (r, deg) => {
  const rad = (deg * Math.PI) / 180;
  return [+(CX + r * Math.cos(rad)).toFixed(1), +(CY + r * Math.sin(rad)).toFixed(1)];
};

const OUTER_PTS = Array.from({ length: 6 }, (_, i) => polar(90, i * 60 - 90));
const INNER_PTS = Array.from({ length: 6 }, (_, i) => polar(46, i * 60 - 90));

const polygonPts = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ');

function HexMotifSvg({ className }) {
  return (
    <svg
      viewBox="0 0 240 240"
      width="240"
      height="240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx={CX} cy={CY} r="106" stroke="currentColor" strokeWidth="1" strokeDasharray="4 7" opacity="0.55" />
      <polygon points={polygonPts(OUTER_PTS)} stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <polygon points={polygonPts(INNER_PTS)} stroke="currentColor" strokeWidth="1.05" opacity="0.7" />
      {OUTER_PTS.map(([x, y], i) => (
        <line key={`ray-${i}`} x1={CX} y1={CY} x2={x} y2={y} stroke="currentColor" strokeWidth="0.85" opacity="0.45" />
      ))}
      <circle cx={CX} cy={CY} r="4.5" fill="currentColor" opacity="0.9" />
      {OUTER_PTS.map(([x, y], i) => (
        <circle key={`node-${i}`} cx={x} cy={y} r={i % 2 === 0 ? 3.5 : 2.5} fill="currentColor" opacity="0.85" />
      ))}
    </svg>
  );
}

export function SkillsHexDecor() {
  return (
    <div aria-hidden="true" className="section-bg-decor">
      <HexMotifSvg className="section-hex section-hex-tr" />
      <HexMotifSvg className="section-hex section-hex-bl" />
    </div>
  );
}

export function EducationGlowDecor() {
  return (
    <div aria-hidden="true" className="section-bg-decor">
      <span className="edu-orb edu-orb-a" />
      <span className="edu-orb edu-orb-b" />
    </div>
  );
}
