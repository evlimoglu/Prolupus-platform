import type { MetadataRoute } from "next";
import { SITE, localeUrl } from "@/lib/seo/site";
import { PLATFORMS } from "@/lib/content/platforms";
import { RESOURCES } from "@/lib/content/resources";

const STATIC_PATHS = [
  "/",
  "/platforms",
  "/engineering/distributed-integrity",
  "/engineering/time-integrity",
  "/commercial",
  "/resources",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const platformPaths: string[] = [];
  for (const p of PLATFORMS) {
    platformPaths.push(`/platforms/${p.id}`);
    for (const m of p.models) {
      platformPaths.push(`/platforms/${p.id}/models/${m.slug}`);
    }
  }

  const resourcePaths = RESOURCES.map(
    (r) => `/resources/${r.type}/${r.slug}`
  );

  const allPaths = [...STATIC_PATHS, ...platformPaths, ...resourcePaths];

  for (const locale of SITE.locales) {
    for (const path of allPaths) {
      entries.push({
        url: localeUrl(locale, path),
        lastModified: now,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : 0.7,
      });
    }
  }

  return entries;
}
