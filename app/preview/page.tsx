"use client";

import { useRef, useCallback } from "react";
import { toPng } from "html-to-image";

export default function PreviewPage() {
  const ref = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!ref.current) return;
    try {
      const dataUrl = await toPng(ref.current, {
        pixelRatio: 2,
        width: 1200,
        height: 630,
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = "nayym-og.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090B",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        padding: 40,
      }}
    >
      {/* The OG canvas */}
      <div
        ref={ref}
        style={{
          width: 1200,
          height: 630,
          position: "relative",
          overflow: "hidden",
          background: "#0F1012",
          fontFamily: "'Inter', system-ui, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {/* Background radial glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -55%)",
            width: 800,
            height: 600,
            background:
              "radial-gradient(ellipse at center, rgba(155,192,138,0.12) 0%, rgba(139,165,125,0.04) 40%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Subtle grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />

        {/* Top left dot + status */}
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 60,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #8ba57d 0%, #6b8f5e 100%)",
              boxShadow: "0 0 16px rgba(139, 165, 125, 0.45)",
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "#7A7A77",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
            }}
          >
            Live on Sepolia
          </span>
        </div>

        {/* Top right — mono label */}
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 60,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: "#56565A",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          nayym.eth
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
            zIndex: 1,
          }}
        >
          {/* Large wordmark */}
          <h1
            style={{
              margin: 0,
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 140,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#F2F2F0",
              textShadow: "0 0 80px rgba(155,192,138,0.15)",
            }}
          >
            nayym
          </h1>

          {/* Accent line */}
          <div
            style={{
              width: 80,
              height: 2,
              background: "linear-gradient(90deg, transparent, #9bc08a, transparent)",
              marginTop: 28,
              opacity: 0.6,
            }}
          />

          {/* Subtitle */}
          <p
            style={{
              margin: "28px 0 0 0",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              color: "#8E8E8A",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontWeight: 400,
            }}
          >
            ENS Skill Store
          </p>

          {/* Tagline */}
          <p
            style={{
              margin: "20px 0 0 0",
              fontSize: 18,
              color: "#7A7A77",
              fontWeight: 300,
              letterSpacing: "0.01em",
              maxWidth: 520,
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            Publish skills to ENS domains. Browse. Install. No gatekeepers.
          </p>
        </div>

        {/* Bottom feature pills */}
        <div
          style={{
            position: "absolute",
            bottom: 56,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 12,
            zIndex: 1,
          }}
        >
          {["ENS-native", "IPFS-backed", "Open protocol"].map((label) => (
            <span
              key={label}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: "#7A7A77",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                padding: "6px 14px",
                borderRadius: 6,
                border: "1px solid #2A2B2F",
                background: "rgba(26,27,30,0.6)",
                backdropFilter: "blur(8px)",
              }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: "#56565A",
            letterSpacing: "0.1em",
          }}
        >
          nayym.xyz
        </div>

        {/* Decorative corner accents */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 120,
            height: 120,
            background:
              "linear-gradient(135deg, rgba(155,192,138,0.06) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 120,
            height: 120,
            background:
              "linear-gradient(315deg, rgba(155,192,138,0.04) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Download button */}
      <button
        onClick={handleDownload}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#F2F2F0",
          background: "#1A1B1E",
          border: "1px solid #2A2B2F",
          borderRadius: 8,
          padding: "12px 28px",
          cursor: "pointer",
          transition: "all 0.2s ease",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#9bc08a";
          e.currentTarget.style.color = "#9bc08a";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#2A2B2F";
          e.currentTarget.style.color = "#F2F2F0";
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download PNG
      </button>

      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: "#56565A",
          letterSpacing: "0.08em",
        }}
      >
        1200 × 630 · 2× retina
      </p>
    </div>
  );
}
