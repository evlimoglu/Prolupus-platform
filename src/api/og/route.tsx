import { ImageResponse } from "next/og";

// Real OpenGraph images for social previews.
// Example: /api/og?title=Prolupus&desc=Radio%20Recording%20Architecture
export const runtime = "edge";

function clampText(input: string, maxLen: number) {
  const t = (input ?? "").toString().trim();
  if (!t) return "";
  return t.length > maxLen ? `${t.slice(0, maxLen - 1)}…` : t;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clampText(searchParams.get("title") ?? "Prolupus", 80);
  const desc = clampText(searchParams.get("desc") ?? "Evidence-grade communication platforms.", 140);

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
          background: "#000",
          color: "#fff",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 20, opacity: 0.7, letterSpacing: 1 }}>PROLUPUS</div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 28, opacity: 0.85, lineHeight: 1.3, maxWidth: 980 }}>{desc}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 18, opacity: 0.65 }}>prolupus.com</div>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.22)",
              fontSize: 18,
              opacity: 0.9,
            }}
          >
            Evidence-grade
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
