import { SITE, isLocale } from "@/lib/seo/site";

export const runtime = "nodejs";

type Params = { locale: string };

export async function GET(_request: Request, ctx: { params: Promise<Params> }) {
  const resolved = await ctx.params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const base = SITE.url.replace(/\/$/, "");
  const channelLink = `${base}/${locale}`;
  const now = new Date().toUTCString();

  // Minimal RSS (SEO için yeterli; isterseniz content feed'e bağlarız)
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Prolupus</title>
    <link>${channelLink}</link>
    <description>Prolupus updates</description>
    <language>${locale}</language>
    <lastBuildDate>${now}</lastBuildDate>
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
