import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#ffffff",
          color: "#111827",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 2, fontWeight: 700 }}>
          PROLUPUS
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1 }}>
            Engineering Distributed,
            <br />
            Evidence-Grade Platforms
          </div>
          <div style={{ fontSize: 26, color: "#374151", maxWidth: 900 }}>
            Protocol-independent timestamping, per-record cryptographic integrity,
            active-active clusters.
          </div>
        </div>

        <div style={{ fontSize: 18, color: "#6B7280" }}>
          prolupus.com.tr
        </div>
      </div>
    ),
    { ...size }
  );
}
