import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getResource } from "@/lib/content/resources";
import { techArticleSchema, breadcrumbSchema } from "@/lib/seo/structured-data";

export function generateMetadata({
  params,
}: {
  params: { locale: string; type: string; slug: string };
}): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  const item = getResource(params.type as any, params.slug);
  if (!item) return {};
  return buildMetadata({
    locale,
    pathname: `/resources/${item.type}/${item.slug}`,
    title: `${item.title} | Prolupus`,
    description: item.description,
  });
}

export default function ResourcePage({
  params,
}: {
  params: { locale: string; type: string; slug: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;
  const item = getResource(params.type as any, params.slug);
  if (!item) return notFound();

  const url = `${SITE.baseUrl}/${locale}/resources/${item.type}/${item.slug}`;

  const articleSchema = techArticleSchema({
    title: item.title,
    description: item.description,
    url,
    keywords: item.keywords,
  });

  const breadcrumb = breadcrumbSchema([
    { name: "Resources", url: `${SITE.baseUrl}/${locale}/resources` },
    { name: item.title, url },
  ]);

  return (
    <div className="space-y-12 max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <h1 className="text-3xl font-bold">{item.title}</h1>
      <p className="text-gray-600">{item.description}</p>

      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        {item.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
