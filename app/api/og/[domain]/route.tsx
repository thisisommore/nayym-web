import { ImageResponse } from "next/og";
import { getSkillMetadata } from "../../../lib/ens";

export const runtime = "edge";

function normalizeDomain(domain: string): string {
  if (!domain.includes(".")) {
    return `${domain}.eth`;
  }
  return domain;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ domain: string }> }
) {
  const { domain } = await params;
  const ensDomain = normalizeDomain(domain);

  let description = "Browse skills published on ENS";
  let author = "";
  let version = "";

  try {
    const metadata = await getSkillMetadata(ensDomain);
    if (metadata?.description) description = metadata.description;
    if (metadata?.author) author = metadata.author;
    if (metadata?.version) version = metadata.version;
  } catch {
    // ignore
  }

  // Truncate description
  const displayDescription =
    description.length > 140 ? description.slice(0, 137) + "..." : description;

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
          overflow: "hidden",
        }}
      >
        {/* Radial glow */}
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

        {/* Top left status */}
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
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 60,
            fontFamily: "monospace",
            fontSize: 11,
            color: "#56565A",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          nayym.xyz
        </div>

        {/* Center content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
            zIndex: 1,
            maxWidth: 900,
            padding: "0 60px",
          }}
        >
          {/* Domain name */}
          <h1
            style={{
              margin: 0,
              fontFamily: "serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 96,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#F2F2F0",
              textShadow: "0 0 80px rgba(155,192,138,0.15)",
            }}
          >
            {ensDomain}
          </h1>

          {/* Accent line */}
          <div
            style={{
              width: 80,
              height: 2,
              background: "linear-gradient(90deg, transparent, #9bc08a, transparent)",
              marginTop: 24,
              opacity: 0.6,
            }}
          />

          {/* Description */}
          <p
            style={{
              margin: "24px 0 0 0",
              fontSize: 20,
              color: "#8E8E8A",
              fontWeight: 300,
              letterSpacing: "0.01em",
              textAlign: "center",
              lineHeight: 1.5,
              maxWidth: 700,
            }}
          >
            {displayDescription}
          </p>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 28,
            }}
          >
            {author && (
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  color: "#7A7A77",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  padding: "6px 16px",
                  borderRadius: 6,
                  border: "1px solid #2A2B2F",
                  background: "rgba(26,27,30,0.6)",
                }}
              >
                by {author}
              </span>
            )}
            {version && (
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  color: "#7A7A77",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  padding: "6px 16px",
                  borderRadius: 6,
                  border: "1px solid #2A2B2F",
                  background: "rgba(26,27,30,0.6)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#9bc08a",
                  }}
                />
                v{version}
              </span>
            )}
          </div>
        </div>

        {/* Bottom URL */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "monospace",
            fontSize: 10,
            color: "#56565A",
            letterSpacing: "0.1em",
          }}
        >
          nayym.xyz / {ensDomain}
        </div>

        {/* Corner accents */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 120,
            height: 120,
            background:
              "linear-gradient(135deg, rgba(155,192,138,0.06) 0%, transparent 60%)",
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
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
