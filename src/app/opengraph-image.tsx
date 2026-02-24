import { ImageResponse } from "next/og";
import { SITE } from "@/lib/seo/site";

export const runtime = "nodejs";
export const contentType = "image/png";

export default function Image() {
  const title = SITE.legalName ?? SITE.name ?? "Prolupus";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "1200px",
          height: "630px",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1220",
          color: "#ffffff",
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: -1,
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 28, fontWeight: 500, opacity: 0.9 }}>
            Evidence-grade communication platforms
          </div>
          <div style={{ fontSize: 20, fontWeight: 400, opacity: 0.75 }}>
            {SITE.url}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
