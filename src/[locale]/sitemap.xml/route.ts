import { SITE, isLocale } from "@/lib/seo/site";

export const dynamic = "force-static";

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function url(loc: string, lastmod: string, changefreq = "weekly", priority = "0.7") {
  return (
    `  <url>\n` +
    `    <loc>${xmlEscape(loc)}</loc>\n` +
    `    <lastmod>${lastmod}</lastmod>\n` +
    `    <changefreq>${changefreq}</changefreq>\n` +
    `    <priority>${priority}</priority>\n` +
    `  </url>\n`
  );
}


export async function GET(_: Request, ctx: any) {
  const locale = isLocale(ctx?.params?.locale) ? ctx?.params?.locale : SITE.defaultLocale;
  const base = SITE.url.replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);

  const paths = [
    `/${locale}`,
    // Engineering / Documentation authority
    `/${locale}/engineering/radio-recording-architecture`,
    `/${locale}/engineering/time-integrity`,
    `/${locale}/engineering/distributed-integrity`,
    `/${locale}/documentation`,
    `/${locale}/documentation/architecture`,
    `/${locale}/documentation/time-synchronization`,
    `/${locale}/documentation/integrity-model`,
    `/${locale}/documentation/deployment-models`,
    `/${locale}/documentation/api-reference`,
    `/${locale}/documentation/compliance-reference`,
    // Governance / positioning
    `/${locale}/compliance`,
    `/${locale}/commercial`,
    // Industry hubs
    `/${locale}/sektorler/guvenlik`,
    `/${locale}/sektorler/polis-kamu`,
    `/${locale}/sektorler/havalimani-lojistik`,
    `/${locale}/sektorler/fabrika`,
    // Whitepapers
    `/${locale}/whitepaper/radio-recording-architecture`,
    `/${locale}/whitepaper/time-sync-for-radio-logging`,
    `/${locale}/whitepaper/integrity-validation-workflow`,
    `/${locale}/whitepaper/multi-channel-scaling`,
  ];

  let body = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  body += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const p of paths) {
    body += url(`${base}${p}`, lastmod, "weekly", p === `/${locale}` ? "1.0" : "0.7");
  }

  body += `</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
