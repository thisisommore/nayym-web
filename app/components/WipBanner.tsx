export function WipBanner() {
  return (
    <div
      className="w-full py-8 text-center"
      style={{
        borderBottom: "1px solid #d4a03a",
        background: "rgba(212,160,58,0.06)",
      }}
      role="status"
      aria-label="Work in progress"
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "clamp(40px, 8vw, 96px)",
          fontWeight: 500,
          letterSpacing: "0.08em",
          color: "#d4a03a",
          lineHeight: 1,
        }}
      >
        WIP
      </div>
      <span className="caps mt-2 inline-block">Work in progress</span>
    </div>
  );
}
