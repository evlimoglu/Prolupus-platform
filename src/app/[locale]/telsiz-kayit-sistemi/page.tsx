import { SITE, isLocale } from "@/lib/seo/site";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import { serviceSchema } from "@/lib/seo/service-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";
import DiagramFigure from "@/components/DiagramFigure";
import AutoGlossaryLinks from "@/components/AutoGlossaryLinks";
import ContextTerms from "@/components/ContextTerms";
import { labels, dirClass } from "@/lib/i18n/labels";
import { pageLastModified } from "@/lib/seo/page-lastmod";
import { getContextTerms } from "@/lib/content/context-terms";

type Params = { locale: string };


export default async function EngineeringPillar({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/telsiz-kayit-sistemi`;

  const techSchema = technicalArticleSchema({
    title: "Prolupus Radio Recording System Architecture",
    description:
      "Engineering-level VHF/UHF and IP radio recording system with multi-channel capture and integrity validation.",
    url,
    keywords: [
      "radio recording system",
      "VHF UHF voice logger",
      "IP radio recording",
      "multi channel radio recording",
      "evidence grade recording",
    ],
    dateModified: pageLastModified("telsiz-kayit-sistemi").toISOString().slice(0, 10),
  });

  const svcSchema = serviceSchema({
    name: "Prolupus Radio Recording Infrastructure",
    description:
      "Mission-critical communication recording architecture for VHF, UHF and IP radio networks.",
    url,
  });

  const intro =
    "Engineering-grade VHF/UHF and IP radio voice logger infrastructure designed for high-reliability environments. Time alignment (GPS/NTP/PTP), audit trail and controlled export are treated as first-class engineering constraints.";

  const terms = getContextTerms("telsiz-kayit-sistemi", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(techSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(svcSchema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Radio Recording System", url },
        ]}
      />

      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          Prolupus Radio Recording System Architecture
        </h1>
        <p className="opacity-80">
          <AutoGlossaryLinks locale={locale} text={intro} maxLinksPerBlock={2} />
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Acquisition", value: "RF capture / IP gateway", note: "Topology depends on network design" },
          { key: "Time reference", value: "GPS / NTP / PTP", note: "Alignment impacts validation quality" },
          { key: "Scaling model", value: "Parallel write + indexing", note: "Multi-channel concurrency" },
          { key: "Validation", value: "Workflow + audit trail", note: "Controlled export & integrity posture" },
        ]}
      />

      <DiagramFigure
        title="Reference Architecture"
        caption="High-level data flow for evidence-grade radio voice logging."
        alt="VHF UHF RF capture and IP gateway acquisition, time alignment via GPS NTP PTP, multi-channel recording pipeline, storage retention, integrity validation, export verification."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
