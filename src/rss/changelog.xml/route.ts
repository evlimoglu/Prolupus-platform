import { SITE } from "@/lib/seo/site";
import { rssXml } from "@/lib/seo/rss";
import { getAuthorityByType } from "@/lib/content/authority";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const base = SITE.url.replace(/\/$/, "");
  const locale = SITE.defaultLocale;

  const items = getAuthorityByType("changelog")
    .slice(0, 30)
    .map((x) => ({
      title: x.title,
      link: `${base}/${locale}/changelog/${x.slug}`,
      description: x.description,
      pubDateISO: x.lastModified ?? new Date().toISOString(),
    }));

  const xml = rssXml({
    title: "Prolupus Changelog",
    description: "Engineering changelog focused on time sync, validation, export readiness and stability.",
    link: `${base}/${locale}/changelog`,
    items,
  });

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
