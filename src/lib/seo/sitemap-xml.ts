import type { MetadataRoute } from "next";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function sitemapToXml(items: MetadataRoute.Sitemap) {
  const body = items
    .map((x) => {
      const lastmod =
        x.lastModified instanceof Date
          ? x.lastModified.toISOString()
          : x.lastModified
          ? new Date(x.lastModified).toISOString()
          : undefined;

      return [
        "<url>",
        `<loc>${esc(x.url)}</loc>`,
        lastmod ? `<lastmod>${esc(lastmod)}</lastmod>` : "",
        x.changeFrequency ? `<changefreq>${esc(x.changeFrequency)}</changefreq>` : "",
        typeof x.priority === "number" ? `<priority>${x.priority.toFixed(2)}</priority>` : "",
        "</url>",
      ]
        .filter(Boolean)
        .join("");
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    body +
    `</urlset>`;
}

export function sitemapIndexToXml(sitemaps: { loc: string; lastmod?: string }[]) {
  const body = sitemaps
    .map((s) => {
      return [
        "<sitemap>",
        `<loc>${esc(s.loc)}</loc>`,
        s.lastmod ? `<lastmod>${esc(new Date(s.lastmod).toISOString())}</lastmod>` : "",
        "</sitemap>",
      ]
        .filter(Boolean)
        .join("");
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    body +
    `</sitemapindex>`;
}
