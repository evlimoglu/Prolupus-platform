import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAuthority } from "@/lib/content/authority";
import { getAuthorityByType } from "@/lib/content/authority";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";
import ProseWithReferencedTerms from "@/components/ProseWithReferencedTerms";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return getAuthorityByType("changelog").map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = params;
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  const item = getAuthority("changelog", resolved.slug);

  if (!item) {
    return buildMetadata({
      locale,
      pathname: "/changelog",
      title: "Changelog | Prolupus",
      description: "Changelog.",
      noIndex: true,
    });
  }

  return buildMetadata({
    locale,
    pathname: `/changelog/${item.slug}`,
    title: `${item.title} | Prolupus`,
    description: item.description,
  });
}

export default async function ChangelogDetail({ params }: { params: Params }) {
  const resolved = params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const item = getAuthority("changelog", resolved.slug);
  if (!item) return notFound();

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/changelog/${item.slug}`;

  const schema = technicalArticleSchema({
    title: item.title,
    description: item.description,
    url,
    keywords: item.keywords ?? [],
    dateModified: item.lastModified,
  });

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: t.changelog, url: `${base}/${locale}/changelog` },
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
          { key: "Document type", value: "Changelog", note: "Engineering impact notes" },
          { key: "Focus", value: "Time sync / validation / export readiness", note: "Operational impact" },
          { key: "Commercial", value: "Excluded", note: "No pricing content" },
        ]}
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={item.body} />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
