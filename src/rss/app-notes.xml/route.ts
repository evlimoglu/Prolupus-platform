import { SITE } from "@/lib/seo/site";
import { rssXml } from "@/lib/seo/rss";
import { getAuthorityByType } from "@/lib/content/authority";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const base = SITE.url.replace(/\/$/, "");
  const locale = SITE.defaultLocale;

  const items = getAuthorityByType("app-notes")
    .slice(0, 30)
    .map((x) => ({
      title: x.title,
      link: `${base}/${locale}/app-notes/${x.slug}`,
      description: x.description,
      pubDateISO: x.lastModified ?? new Date().toISOString(),
    }));

  const xml = rssXml({
    title: "Prolupus Application Notes",
    description: "Integration patterns and operational guidance for radio recording systems.",
    link: `${base}/${locale}/app-notes`,
    items,
  });

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
