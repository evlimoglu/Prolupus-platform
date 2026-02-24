import { SITE, isLocale } from "@/lib/seo/site";
import { collectionPageSchema } from "@/lib/seo/collectionpage-schema";
import { faqPageSchema } from "@/lib/seo/faq-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import TechnicalTable from "@/components/TechnicalTable";
import DiagramFigure from "@/components/DiagramFigure";
import RelatedLinks from "@/components/RelatedLinks";
import ContextTerms from "@/components/ContextTerms";
import TechFAQ from "@/components/TechFAQ";
import { pageLastModified } from "@/lib/seo/page-lastmod";
import { getContextTerms } from "@/lib/content/context-terms";
import { industryContent } from "@/lib/i18n/industry";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string };


export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/sektorler/fabrika`;

  const c = industryContent(locale, "fabrika");
  const schema = collectionPageSchema({
    title: c.title,
    description: c.description,
    url,
    keywords: c.keywords,
    dateModified: pageLastModified("sektorler/fabrika").toISOString().slice(0, 10),
  });
  const faq = faqPageSchema({ url, qa: c.faq });
  const terms = getContextTerms("rf-entegrasyon-vhf-uhf", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Sektörler", url: `${base}/${locale}/sektorler/fabrika` },
          { name: "Factory", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">{c.title}</h1>
        <p className="opacity-80">{c.description}</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Acquisition", value: "RF capture / IP gateway", note: "Infrastructure dependent" },
          { key: "Mapping", value: "Channel mapping + labeling", note: "Search + audit alignment" },
          { key: "Time sync", value: "GPS / NTP / PTP", note: "Incident review quality" },
          { key: "Validation", value: "Audit trail + export", note: "Controlled disclosure" },
        ]}
      />

      <DiagramFigure
        title="Factory Integration Model"
        caption="Acquisition → channel mapping → recording → validation → export."
        alt="Factory radio recording: RF capture or IP gateway acquisition, channel mapping and labeling, time synchronization GPS NTP PTP, recording pipeline, audit trail and controlled export."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />
      <TechFAQ items={c.faq} />

      <RelatedLinks locale={locale} pageKey="rf-entegrasyon-vhf-uhf" />
    </div>
  );
}
