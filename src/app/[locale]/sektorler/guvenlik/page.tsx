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
  const url = `${base}/${locale}/sektorler/guvenlik`;

  const c = industryContent(locale, "guvenlik");
  const schema = collectionPageSchema({
    title: c.title,
    description: c.description,
    url,
    keywords: c.keywords,
    dateModified: pageLastModified("sektorler/guvenlik").toISOString().slice(0, 10),
  });
  const faq = faqPageSchema({ url, qa: c.faq });
  const terms = getContextTerms("telsiz-kayit-sistemi", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Sektörler", url: `${base}/${locale}/sektorler/guvenlik` },
          { name: "Security", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">{c.title}</h1>
        <p className="opacity-80">{c.description}</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Operations", value: "24/7 coordination", note: "Continuity-first design" },
          { key: "Recording", value: "Multi-channel capture", note: "High traffic scenarios" },
          { key: "Time reference", value: "GPS / NTP / PTP", note: "Incident correlation" },
          { key: "Validation", value: "Workflow + audit trail", note: "Controlled export posture" },
        ]}
      />

      <DiagramFigure
        title="Security Ops Recording Flow"
        caption="Field traffic → recording pipeline → validation → controlled export."
        alt="Security radio voice logger: VHF UHF RF capture or IP gateway acquisition, time synchronization GPS NTP PTP, multi-channel pipeline, storage retention, integrity validation and audit trail, controlled export verification."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />
      <TechFAQ items={c.faq} />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
