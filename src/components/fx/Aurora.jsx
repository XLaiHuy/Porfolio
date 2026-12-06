/* Static 3-Orb Midnight Navy, Sapphire, Cyan & Soft Indigo ambient backdrop */
export function Aurora() {
  return (
    <div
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
          left: '-8%',
          top: '-24%',
          width: '38rem',
          height: '38rem',
          borderRadius: '999px',
          background:
            'radial-gradient(closest-side, rgba(10, 112, 184, 0.44), rgba(56, 189, 248, 0.12) 48%, transparent 100%)',
        }}
      />
      <span
        className="aurora aurora-b"
        style={{
          position: 'absolute',
          right: '-6%',
          top: '6%',
          width: '34rem',
          height: '34rem',
          borderRadius: '999px',
          background:
            'radial-gradient(closest-side, rgba(56, 189, 248, 0.24), rgba(129, 140, 248, 0.14) 46%, transparent 100%)',
        }}
      />
      <span
        className="aurora aurora-c"
        style={{
          position: 'absolute',
          left: '28%',
          bottom: '-28%',
          width: '36rem',
          height: '36rem',
          borderRadius: '999px',
          background:
            'radial-gradient(closest-side, rgba(99, 102, 241, 0.22), rgba(56, 189, 248, 0.1) 50%, transparent 100%)',
        }}
      />
    </div>
  );
}
