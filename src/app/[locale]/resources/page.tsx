import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getResourcesByType } from "@/lib/content/resources";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
          params: Promise<{ locale: string }>;
        }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/resources",
    title: "Resources",
    description: "Articles, whitepapers and glossary entries.",
  });
}

export default async function ResourcesIndex({
  params,
}: {
          params: Promise<{ locale: string }>;
        }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const articles = getResourcesByType("articles");
  const whitepapers = getResourcesByType("whitepapers");
  const glossary = getResourcesByType("glossary");

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Resources</h1>
        <p className="text-base sm:text-lg opacity-85 max-w-2xl">
          Research-backed materials: articles, whitepapers and glossary terms.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Articles</h2>
          <p className="mt-2 text-sm opacity-80">
            Technical notes and practical guidance.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {articles.slice(0, 8).map((a) => (
              <li key={a.slug}>
                <Link className="underline-offset-4 hover:underline" href={`/${locale}/resources/articles/${a.slug}`}>
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Whitepapers</h2>
          <p className="mt-2 text-sm opacity-80">
            Deeper architecture and verification model docs.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {whitepapers.slice(0, 8).map((w) => (
              <li key={w.slug}>
                <Link className="underline-offset-4 hover:underline" href={`/${locale}/resources/whitepapers/${w.slug}`}>
                  {w.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Glossary</h2>
          <p className="mt-2 text-sm opacity-80">
            Canonical terms for search and internal linking.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {glossary.slice(0, 10).map((g) => (
              <li key={g.slug}>
                <Link className="underline-offset-4 hover:underline" href={`/${locale}/resources/glossary/${g.slug}`}>
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <h3 className="text-base font-semibold">Explore by type</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link className="btn" href={`/${locale}/resources/articles`}>Articles</Link>
          <Link className="btn" href={`/${locale}/resources/whitepapers`}>Whitepapers</Link>
          <Link className="btn" href={`/${locale}/resources/glossary`}>Glossary</Link>
        </div>
      </div>
    </div>
  );
}
