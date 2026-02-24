import { ImageResponse } from "next/og";

// Real OpenGraph images for social previews.
// Example: /api/og?title=Prolupus&desc=Radio%20Recording%20Architecture
export const runtime = "edge";

const LOCALE_FOOTER: Record<string, { name: string; line: string }> = {
  tr: { name: "Türkçe", line: "Kanıt düzeyinde iletişim" },
  en: { name: "English", line: "Evidence-grade communication" },
  de: { name: "Deutsch", line: "Beleggestützte Kommunikation" },
  fr: { name: "Français", line: "Communication fondée sur des preuves" },
  ru: { name: "Русский", line: "Коммуникация на основе доказательств" },
  ar: { name: "العربية", line: "اتصال بمستوى أدلة" },
};

function clampText(input: string, maxLen: number) {
  const t = (input ?? "").toString().trim();
  if (!t) return "";
  return t.length > maxLen ? `${t.slice(0, maxLen - 1)}…` : t;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clampText(searchParams.get("title") ?? "Prolupus", 80);
  const desc = clampText(searchParams.get("desc") ?? "Evidence-grade communication platforms.", 140);
  const tag = clampText(searchParams.get("tag") ?? "PROLUPUS", 18);
  const locale = (searchParams.get("locale") ?? "en").toLowerCase();
  const footer = LOCALE_FOOTER[locale] ?? LOCALE_FOOTER.en;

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
          backgroundImage:
            "radial-gradient(900px 500px at 12% 18%, rgba(110,231,183,0.22), rgba(0,0,0,0) 60%), radial-gradient(800px 520px at 88% 76%, rgba(99,102,241,0.22), rgba(0,0,0,0) 65%), linear-gradient(135deg, #060816 0%, #0B0F1A 45%, #071E1A 100%)",
          color: "#fff",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Inline logo (keeps this route self-contained in edge runtime) */}
            <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 256 256">
              <rect width="256" height="256" rx="56" fill="#0B0F1A" />
              <path
                d="M78 178V78h52c34 0 54 18 54 50 0 34-22 50-58 50H108v-28h20c18 0 28-8 28-22 0-14-10-22-28-22H108v72H78z"
                fill="#E6E8EF"
              />
              <circle cx="188" cy="78" r="10" fill="#6EE7B7" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 20, opacity: 0.82, letterSpacing: 1, fontWeight: 600 }}>PROLUPUS</div>
              <div style={{ fontSize: 14, opacity: 0.65 }}>{footer.line}</div>
            </div>

            <div
              style={{
                marginLeft: "auto",
                padding: "8px 12px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(0,0,0,0.25)",
                fontSize: 14,
                opacity: 0.9,
              }}
            >
              {tag}
            </div>
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 28, opacity: 0.85, lineHeight: 1.3, maxWidth: 980 }}>{desc}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 18, opacity: 0.7, display: "flex", gap: 12, alignItems: "center" }}>
            <span>prolupus.com.tr</span>
            <span style={{ opacity: 0.45 }}>•</span>
            <span style={{ fontSize: 16, opacity: 0.65 }}>{footer.name}</span>
          </div>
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
