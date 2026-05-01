import { ImageResponse } from "next/og";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ domain: string }> }
) {
  const { domain } = await params;
  const name = domain.includes(".") ? domain : `${domain}.eth`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAFAFA",
          position: "relative",
        }}
      >
        {/* Radial glow */}
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 500,
            background:
              "radial-gradient(ellipse at center, rgba(155,192,138,0.14) 0%, transparent 65%)",
          }}
        />

        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Center content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
            zIndex: 1,
          }}
        >
          {/* Domain name */}
          <span
            style={{
              fontFamily: "serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 120,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#0E0E0D",
              textShadow: "0 0 60px rgba(155,192,138,0.10)",
            }}
          >
            {name}
          </span>

          {/* Accent line */}
          <div
            style={{
              width: 80,
              height: 2,
              background: "linear-gradient(90deg, transparent, #6b8f5e, transparent)",
              marginTop: 28,
              opacity: 0.5,
            }}
          />

          {/* Tagline */}
          <span
            style={{
              marginTop: 24,
              fontSize: 20,
              color: "#7A7A77",
              fontWeight: 300,
              letterSpacing: "0.01em",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            A skill store for the open web
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
