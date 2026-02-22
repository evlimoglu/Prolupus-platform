import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getResourcesByType } from "@/lib/content/resources";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/resources",
    title: "Resources | Prolupus",
    description: "Technical publications, whitepapers and glossary entries.",
  });
}

export default function ResourcesIndex({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  const articles = getResourcesByType("articles");
  const whitepapers = getResourcesByType("whitepapers");
  const glossary = getResourcesByType("glossary");

  return (
    <div className="space-y-16">
      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl font-bold">Resources</h1>
        <p className="text-gray-600">
          Technical publications designed to support engineering authority positioning.
        </p>
      </header>

      <Section title="Articles" items={articles} locale={locale} type="articles" />
      <Section title="Whitepapers" items={whitepapers} locale={locale} type="whitepapers" />
      <Section title="Glossary" items={glossary} locale={locale} type="glossary" />
    </div>
  );
}

function Section({
  title,
  items,
  locale,
  type,
}: {
  title: string;
  items: any[];
  locale: string;
  type: string;
}) {
  if (!items.length) return null;

  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {items.map((r) => (
          <a
            key={r.slug}
            href={`/${locale}/resources/${type}/${r.slug}`}
            className="border rounded-2xl p-6 hover:bg-gray-50"
          >
            <div className="text-lg font-semibold">{r.title}</div>
            <p className="text-sm text-gray-600 mt-3">{r.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
