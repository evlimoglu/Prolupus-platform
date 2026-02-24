import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo/site";
import { pageLastModified } from "@/lib/seo/page-lastmod";
import { GLOSSARY } from "@/lib/content/glossary";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");

  const corePaths = [
    "",
    "telsiz-kayit-sistemi",
    "sistem-mimarisi",
    "rf-entegrasyon-vhf-uhf",
    "cok-kanalli-kayit-mimarisi",
    "kayit-butunlugu-ve-veri-dogrulama",
    "benchmarks",
    "app-notes",
    "changelog",
    "sss",
    "whitepaper/radio-recording-architecture",
    "whitepaper/time-sync-for-radio-logging",
    "whitepaper/integrity-validation-workflow",
    "whitepaper/multi-channel-scaling",
    "glossary",

    "sektorler/guvenlik",
    "sektorler/polis-kamu",
    "sektorler/havalimani-lojistik",
    "sektorler/fabrika",
  ] as const;

  const priorityFor = (p: string) => {
    if (p === "") return 0.9;
    if (p === "telsiz-kayit-sistemi") return 1.0;
    if (p === "sistem-mimarisi") return 0.95;
    if (p.startsWith("sektorler/")) return 0.93;
    if (p.startsWith("whitepaper/")) return 0.92;
    if (p === "glossary") return 0.9;
    if (p === "sss") return 0.9;
    if (
      p === "rf-entegrasyon-vhf-uhf" ||
      p === "cok-kanalli-kayit-mimarisi" ||
      p === "kayit-butunlugu-ve-veri-dogrulama"
    )
      return 0.9;
    if (p === "benchmarks" || p === "app-notes" || p === "changelog") return 0.85;
    return 0.8;
  };

  const urls: MetadataRoute.Sitemap = [];

  for (const locale of SITE.locales) {
    for (const p of corePaths) {
      const url = p === "" ? `${base}/${locale}` : `${base}/${locale}/${p}`;
      urls.push({
        url,
        lastModified: pageLastModified(p),
        changeFrequency: "weekly",
        priority: priorityFor(p),
      });
    }

    for (const term of GLOSSARY) {
      urls.push({
        url: `${base}/${locale}/glossary/${term.slug}`,
        lastModified: new Date(term.lastModified),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  return urls;
}
