import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 600 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "600px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          background: "#ffffff",
          color: "#111827",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 2, fontWeight: 700 }}>
          PROLUPUS
        </div>
        <div style={{ fontSize: 52, fontWeight: 800, marginTop: 18, lineHeight: 1.1 }}>
          Distributed Integrity & Time Integrity
        </div>
        <div style={{ fontSize: 24, color: "#374151", marginTop: 12 }}>
          Engineering-first authority platform.
        </div>
      </div>
    ),
    { ...size }
  );
}
