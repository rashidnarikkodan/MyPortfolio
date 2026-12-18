import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#040406",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(139,92,246,0.24), transparent 52%), radial-gradient(circle at 18% 85%, rgba(168,85,247,0.16), transparent 48%)",
          color: "#f5f6fa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#8b5cf6",
            }}
          >
            {siteConfig.role}
          </span>
          <span
            style={{
              fontSize: 16,
              color: "#94a3b8",
            }}
          >
            rashidnarikkodan.online
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#f5f6fa",
            }}
          >
            RASHID
          </span>
          <span
            style={{
              fontSize: 74,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 0.98,
              color: "#cbd5e1",
            }}
          >
            NARIKKODAN
          </span>
          <p
            style={{
              fontSize: 28,
              color: "#e2e8f0",
              marginTop: "18px",
              marginBottom: 0,
            }}
          >
            {siteConfig.tagline}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 17,
            color: "#94a3b8",
          }}
        >
          <span>TypeScript · React · Next.js · Node.js · MongoDB · Redis · AWS</span>
          <span style={{ color: "#a78bfa" }}>Architecture → Deployment</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
