import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { byType } from "@/lib/content/resources";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/resources",
    title: "Resources | Prolupus",
    description: "Whitepapers, technical articles, application notes, glossary, and engineering references.",
  });
}

export default function ResourcesIndex({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  const articles = byType("article");
  const whitepapers = byType("whitepaper");
  const glossary = byType("glossary");

  return (
    <div className="space-y-14">
      <JsonLd data={breadcrumbJsonLd(locale, [
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources" },
      ])} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">Resources</h1>
        <p className="text-gray-700 max-w-4xl">
          Engineering-first publications designed to build verifiable authority:
          benchmarks, frameworks, and controlled verification concepts.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Whitepapers</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {whitepapers.map((w) => (
            <a key={w.slug} className="border p-6 hover:opacity-80" href={`/${locale}/resources/whitepapers/${w.slug}`}>
              <div className="font-semibold">{w.title}</div>
              <div className="text-sm text-gray-600 mt-2">{w.description}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Technical Articles</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((a) => (
            <a key={a.slug} className="border p-6 hover:opacity-80" href={`/${locale}/resources/articles/${a.slug}`}>
              <div className="font-semibold">{a.title}</div>
              <div className="text-sm text-gray-600 mt-2">{a.description}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Glossary</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {glossary.map((g) => (
            <a key={g.slug} className="border p-6 hover:opacity-80" href={`/${locale}/resources/glossary/${g.slug}`}>
              <div className="font-semibold">{g.title}</div>
              <div className="text-sm text-gray-600 mt-2">{g.description}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
