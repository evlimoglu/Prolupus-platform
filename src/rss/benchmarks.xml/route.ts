import { SITE } from "@/lib/seo/site";
import { rssXml } from "@/lib/seo/rss";
import { getAuthorityByType } from "@/lib/content/authority";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const base = SITE.url.replace(/\/$/, "");
  const locale = SITE.defaultLocale;

  const items = getAuthorityByType("benchmarks")
    .slice(0, 30)
    .map((x) => ({
      title: x.title,
      link: `${base}/${locale}/benchmarks/${x.slug}`,
      description: x.description,
      pubDateISO: x.lastModified ?? new Date().toISOString(),
    }));

  const xml = rssXml({
    title: "Prolupus Benchmarks",
    description: "Engineering benchmarks for radio recording and validation posture.",
    link: `${base}/${locale}/benchmarks`,
    items,
  });

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
