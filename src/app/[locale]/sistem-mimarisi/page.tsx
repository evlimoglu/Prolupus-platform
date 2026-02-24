import { SITE, isLocale } from "@/lib/seo/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";
import DiagramFigure from "@/components/DiagramFigure";
import AutoGlossaryLinks from "@/components/AutoGlossaryLinks";
import ContextTerms from "@/components/ContextTerms";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import { labels, dirClass } from "@/lib/i18n/labels";
import { pageLastModified } from "@/lib/seo/page-lastmod";
import { getContextTerms } from "@/lib/content/context-terms";

type Params = { locale: string };


export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/sistem-mimarisi`;

  const schema = technicalArticleSchema({
    title: "System Architecture – Prolupus Radio Recording",
    description:
      "Reference architecture for multi-channel VHF/UHF and IP radio logging including capture, storage, and verification layers.",
    url,
    keywords: ["system architecture", "radio voice logger", "multi-channel recording", "evidence-grade logging", "time synchronization"],
    dateModified: pageLastModified("sistem-mimarisi").toISOString().slice(0, 10),
  });

  const intro =
    "Capture → normalization → storage → integrity verification → export. RF capture and IP gateway paths converge into a single evidence-grade pipeline with time alignment (GPS/NTP/PTP) and audit trail primitives.";

  const terms = getContextTerms("sistem-mimarisi", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema items={[{ name: t.home, url: `${base}/${locale}` }, { name: "System Architecture", url }]} />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">System Architecture</h1>
        <p className="opacity-80">
          <AutoGlossaryLinks locale={locale} text={intro} maxLinksPerBlock={2} />
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Acquisition layer", value: "RF capture / IP gateway", note: "Topology-dependent" },
          { key: "Time reference", value: "GPS / NTP / PTP", note: "Alignment impacts validation posture" },
          { key: "Pipeline", value: "Segmentation + metadata", note: "Operational search/export readiness" },
          { key: "Integrity", value: "Validation workflow + audit trail", note: "Evidence-grade constraints" },
          { key: "Export", value: "Controlled disclosure workflows", note: "Verification-oriented output" },
        ]}
      />

      <DiagramFigure
        title="Layered Architecture"
        caption="Acquisition, time alignment, recording pipeline, storage, integrity validation and export."
        alt="System architecture for radio voice logger: RF capture or IP gateway acquisition, time synchronization via GPS NTP PTP, multi-channel recording pipeline, storage retention replication, integrity validation and audit trail, export verification."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />

      <RelatedLinks locale={locale} pageKey="sistem-mimarisi" />
    </div>
  );
}
