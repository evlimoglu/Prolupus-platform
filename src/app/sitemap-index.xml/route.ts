import { SITE } from "@/lib/seo/site";
import { PAGE_LASTMOD } from "@/lib/seo/page-lastmod";
import { AUTHORITY_CONTENT } from "@/lib/content/authority";
import { GLOSSARY } from "@/lib/content/glossary";

export const dynamic = "force-static";

function xmlEscape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toIsoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

function safeDate(s?: string) {
  if (!s) return new Date("1970-01-01");
  const d = new Date(s);
  return isNaN(d.getTime()) ? new Date("1970-01-01") : d;
}

function computeLastmod(): string {
  const dates: Date[] = [];

  for (const v of Object.values(PAGE_LASTMOD)) dates.push(safeDate(v));
  for (const item of AUTHORITY_CONTENT) dates.push(safeDate(item.lastModified));
  for (const term of GLOSSARY) dates.push(safeDate(term.lastModified));

  const max = dates.reduce((a, b) => (b > a ? b : a), new Date("1970-01-01"));
  return toIsoDate(max);
}

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const base = SITE.url.replace(/\/$/, "");
  const lastmod = computeLastmod();

  const sitemaps = [`${base}/sitemap-core.xml`, `${base}/sitemap-authority.xml`];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemaps
      .map(
        (loc) =>
          `  <sitemap>\n` +
          `    <loc>${xmlEscape(loc)}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `  </sitemap>\n`
      )
      .join("") +
    `</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
