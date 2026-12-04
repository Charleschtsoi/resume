import { ImageResponse } from "next/og";
import { impactHighlights, profile } from "@/content/resume";

export const alt = `${profile.name} — ${profile.seoTitle}`;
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
          background: "#0a0a0c",
          color: "#f5f5f7",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#2997ff",
            }}
          >
            {profile.title}
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#a1a1a6" }}>
            {`${profile.location} · charleschtsoi.vercel.app`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#d2d2d7",
              maxWidth: 960,
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {impactHighlights.map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                padding: "18px 20px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.14)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, color: "#ffffff" }}>
                {item.value}
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#2997ff" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
