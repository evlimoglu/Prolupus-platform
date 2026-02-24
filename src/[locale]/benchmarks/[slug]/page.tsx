import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAuthority } from "@/lib/content/authority";
import { getAuthorityByType } from "@/lib/content/authority";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import { datasetSchema } from "@/lib/seo/dataset-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";
import ProseWithReferencedTerms from "@/components/ProseWithReferencedTerms";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return getAuthorityByType("benchmarks").map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = params;
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  const item = getAuthority("benchmarks", resolved.slug);

  if (!item)
    return buildMetadata({
      locale,
      pathname: "/benchmarks",
      title: "Benchmarks | Prolupus",
      description: "Benchmarks.",
      noIndex: true,
    });

  return buildMetadata({
    locale,
    pathname: `/benchmarks/${item.slug}`,
    title: `${item.title} | Prolupus`,
    description: item.description,
  });
}

export default async function BenchmarkDetail({ params }: { params: Params }) {
  const resolved = params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const item = getAuthority("benchmarks", resolved.slug);
  if (!item) return notFound();

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/benchmarks/${item.slug}`;

  const tech = technicalArticleSchema({
    title: item.title,
    description: item.description,
    url,
    keywords: item.keywords ?? [],
    dateModified: item.lastModified,
  });

  const ds = datasetSchema({
    name: item.title,
    description: item.description,
    url,
    keywords: item.keywords ?? [],
    dateModified: item.lastModified,
  });

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tech) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ds) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: t.benchmarks, url: `${base}/${locale}/benchmarks` },
          { name: item.title, url },
        ]}
      />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{item.title}</h1>
        <p className="opacity-80">{item.description}</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Document type", value: "Benchmark (engineering)", note: "Performance characterization" },
          { key: "Scope", value: "Scaling + integrity + export readiness", note: "No pricing content" },
          { key: "Disclosure", value: "Controlled", note: "Methodology summarized; details on request" },
        ]}
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={item.body} />

      <RelatedLinks locale={locale} pageKey="benchmarks" />
    </div>
  );
}
