import { ImageResponse } from "next/og";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ domain: string }> }
) {
  const { domain } = await params;
  const name = domain.replace(/\.eth$/, "");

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
          background: "#0F1012",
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
              "radial-gradient(ellipse at center, rgba(155,192,138,0.12) 0%, transparent 65%)",
          }}
        />

        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "48px 60px",
          }}
        >
          {/* Top left status */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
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
                fontFamily: "monospace",
                fontSize: 11,
                color: "#7A7A77",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
              }}
            >
              ENS Skill Store
            </span>
          </div>

          {/* Top right */}
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: "#56565A",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
            }}
          >
            nayym.xyz
          </span>
        </div>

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
              color: "#F2F2F0",
              textShadow: "0 0 80px rgba(155,192,138,0.15)",
            }}
          >
            {name}
          </span>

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

          {/* Tagline */}
          <span
            style={{
              marginTop: 24,
              fontSize: 20,
              color: "#8E8E8A",
              fontWeight: 300,
              letterSpacing: "0.01em",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            A skill store for the open web
          </span>
        </div>

        {/* Bottom URL */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            padding: "28px 60px",
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 10,
              color: "#56565A",
              letterSpacing: "0.1em",
            }}
          >
            nayym.xyz / {name}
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
