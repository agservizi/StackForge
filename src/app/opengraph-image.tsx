import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "StackForge — Diventa Full Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              fontWeight: "800",
              color: "white",
            }}
          >
            SF
          </div>
          <span
            style={{
              fontSize: "48px",
              fontWeight: "800",
              color: "white",
              letterSpacing: "-1px",
            }}
          >
            StackForge
          </span>
        </div>
        <p
          style={{
            fontSize: "24px",
            color: "#c7d2fe",
            textAlign: "center",
            maxWidth: "600px",
          }}
        >
          La piattaforma professionale per diventare Full Stack Web Developer
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "32px",
          }}
        >
          {["React", "Next.js", "Node.js", "TypeScript", "PHP"].map((t) => (
            <div
              key={t}
              style={{
                padding: "8px 20px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.1)",
                color: "#e0e7ff",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
