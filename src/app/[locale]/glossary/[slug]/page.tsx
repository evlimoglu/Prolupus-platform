import { notFound } from "next/navigation";
import { SITE, isLocale } from "@/lib/seo/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import RelatedTerms from "@/components/RelatedTerms";
import { labels, dirClass } from "@/lib/i18n/labels";
import { getTerm, GLOSSARY, relatedTerms } from "@/lib/content/glossary";
import { definedTermSchema } from "@/lib/seo/definedterm-schema";
import TechnicalTable from "@/components/TechnicalTable";

type Params = { locale: string };


export function generateStaticParams() {
  return GLOSSARY.map((t) => ({ slug: t.slug }));
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const term = getTerm(resolved.slug);
  if (!term) return notFound();

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/glossary/${term.slug}`;
  const setUrl = `${base}/${locale}/glossary`;

  const schema = definedTermSchema({
    term: term.term,
    description: term.short,
    url,
    inDefinedTermSetUrl: setUrl,
  });

  const rel = relatedTerms(term.slug, 6);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Glossary", url: setUrl },
          { name: term.term, url },
        ]}
      />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{term.term}</h1>
        <p className="opacity-80">{term.short}</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Entity", value: term.term, note: "DefinedTerm" },
          { key: "Scope", value: "Radio recording engineering", note: "Architecture / integration / validation" },
          { key: "Keywords", value: term.keywords.join(", "), note: "Semantic coverage" },
          { key: "Last modified", value: term.lastModified, note: "Sitemap + freshness signal" },
        ]}
      />

      <article className="prose prose-invert max-w-none">
        {term.detail.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>

      <RelatedTerms locale={locale} terms={rel} />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
