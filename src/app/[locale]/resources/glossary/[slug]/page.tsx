import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd, techArticleJsonLd } from "@/lib/seo/schema";
import { bySlug } from "@/lib/content/resources";

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  const item = bySlug("glossary", params.slug);
  if (!item) return {};

  return buildMetadata({
    locale,
    pathname: `/resources/glossary/${item.slug}`,
    title: `${item.title} | Glossary | Prolupus`,
    description: item.description,
  });
}

export default function GlossaryDetail({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;
  const item = bySlug("glossary", params.slug);
  if (!item) return notFound();

  const path = `/resources/glossary/${item.slug}`;

  return (
    <div className="space-y-10">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Glossary", path: "/resources" },
          { name: item.title, path },
        ])}
      />

      <JsonLd
        data={techArticleJsonLd({
          locale,
          path,
          headline: item.title,
          description: item.description,
          datePublished: item.publishedAt,
          dateModified: item.publishedAt,
        })}
      />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p className="text-gray-700 max-w-4xl">{item.description}</p>
      </header>

      <article className="space-y-4 text-gray-800 leading-relaxed">
        {item.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>
    </div>
  );
}
