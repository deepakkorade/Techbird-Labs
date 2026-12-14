import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const alt = "Techbird Labs — Pune / PCMC Custom Business Software & Digital Growth";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#0F374D",
          color: "#FFFFFF",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#E8590C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            TB
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>{SITE.name}</span>
            <span style={{ fontSize: "16px", color: "#E6D6C0" }}>{SITE.location}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "52px", fontWeight: 700, lineHeight: 1.15 }}>
            Software that runs your business, built around your needs.
          </div>
          <div style={{ fontSize: "24px", color: "#E6D6C0" }}>
            {SITE.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#FF8A4C",
          }}
        >
          <span>Custom Software • Websites • Digital Marketing • Branding</span>
          <span>{SITE.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
