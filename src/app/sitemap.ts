import type { MetadataRoute } from "next";
import { SITE, localeUrl } from "@/lib/seo/site";

// Locale'siz path listesi
const PATHS = [
  "/",
  "/platforms",
  "/platforms/prolupus-drs",
  "/platforms/prolupus-drs/models/drs108",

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

  for (const locale of SITE.locales) {
    for (const path of PATHS) {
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
