export function WipBanner() {
  return (
    <div
      className="w-full flex items-center justify-center"
      style={{
        padding: 'clamp(32px, 8vw, 64px) 24px',
        background: 'rgba(212, 160, 58, 0.1)',
        borderBottom: '1px solid #d4a03a',
      }}
      role="status"
      aria-label="Work in progress"
    >
      <span
        className="uppercase select-none"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(56px, 14vw, 140px)',
          fontWeight: 500,
          letterSpacing: '0.18em',
          lineHeight: 1,
          color: '#d4a03a',
        }}
      >
        WIP
      </span>
    </div>
  );
}
