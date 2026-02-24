import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo/site";
import { getAuthorityByType } from "@/lib/content/authority";

function asDate(d?: string) {
  if (!d) return new Date();
  const parsed = new Date(d);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");

  const benchmarks = getAuthorityByType("benchmarks");
  const notes = getAuthorityByType("app-notes");
  const changelog = getAuthorityByType("changelog");

  const urls: MetadataRoute.Sitemap = [];

  for (const locale of SITE.locales) {
    benchmarks.forEach((item) => {
      urls.push({
        url: `${base}/${locale}/benchmarks/${item.slug}`,
        lastModified: asDate(item.lastModified),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    });

    notes.forEach((item) => {
      urls.push({
        url: `${base}/${locale}/app-notes/${item.slug}`,
        lastModified: asDate(item.lastModified),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    });

    changelog.forEach((item) => {
      urls.push({
        url: `${base}/${locale}/changelog/${item.slug}`,
        lastModified: asDate(item.lastModified),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    });
  }

  return urls;
}
