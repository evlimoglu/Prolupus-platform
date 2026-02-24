import authority from "@/app/sitemap-authority";
import { sitemapToXml } from "@/lib/seo/sitemap-xml";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<Record<string, string>> }) {
  const items = authority();
  const xml = sitemapToXml(items);
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
