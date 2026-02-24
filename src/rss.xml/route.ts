import { SITE } from "@/lib/seo/site";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const locale = SITE.defaultLocale;
  const base = SITE.url.replace(/\/$/, "");
  const rfc822 = new Date().toUTCString();

  const items = [
    {
      title: "Radio Recording Architecture (Engineering Pillar)",
      url: `${base}/${locale}/engineering/radio-recording-architecture`,
      description:
        "System-level architecture for VHF/UHF and IP radio voice logging: acquisition, pipeline, storage, validation and export.",
    },
    {
      title: "Whitepaper: Time Sync for Radio Voice Logging",
      url: `${base}/${locale}/whitepaper/time-sync-for-radio-logging`,
      description: "GPS/NTP/PTP engineering posture for timestamp integrity and incident correlation.",
    },
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0">\n` +
    `  <channel>\n` +
    `    <title>${esc("Prolupus Engineering Updates")}</title>\n` +
    `    <link>${esc(`${base}/${locale}`)}</link>\n` +
    `    <description>${esc("Technical notes, whitepapers and engineering references for radio recording systems.")}</description>\n` +
    `    <language>${esc(locale)}</language>\n` +
    `    <lastBuildDate>${esc(rfc822)}</lastBuildDate>\n` +
    items
      .map(
        (it) =>
          `    <item>\n` +
          `      <title>${esc(it.title)}</title>\n` +
          `      <link>${esc(it.url)}</link>\n` +
          `      <guid isPermaLink="true">${esc(it.url)}</guid>\n` +
          `      <pubDate>${esc(rfc822)}</pubDate>\n` +
          `      <description>${esc(it.description)}</description>\n` +
          `    </item>\n`
      )
      .join("") +
    `  </channel>\n` +
    `</rss>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
