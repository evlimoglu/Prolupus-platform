import type { MetadataRoute } from "next";
import { SITE, localeUrl } from "@/lib/seo/site";
import { DRS_ITEMS } from "@/lib/content/drs";

const BASE_PATHS = [
  "/",
  "/platforms",
  "/platforms/prolupus-drs",
  "/engineering/distributed-integrity",
  "/engineering/time-integrity",
  "/commercial",
  "/resources",
  "/resources/articles/protocol-independent-timestamping",
  "/resources/whitepapers/distributed-evidence-grade-recording",
  "/resources/glossary/chain-of-custody",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const drsModelPaths = DRS_ITEMS.map((x) => `/platforms/prolupus-drs/models/${x.slug}`);

  const allPaths = [...BASE_PATHS, ...drsModelPaths];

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
