import { SITE, isLocale } from "@/lib/seo/site";

export const runtime = "nodejs";


export async function GET(_request: Request, ctx: any) {
  const params = (ctx?.params ?? {}) as { locale?: string };
  const locale = isLocale(params.locale ?? SITE.defaultLocale) ? params.locale ?? SITE.defaultLocale : SITE.defaultLocale;

  const base = SITE.url.replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${base}/${locale}/sitemap-core.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${base}/${locale}/sitemap-authority.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
