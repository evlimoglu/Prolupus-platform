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
  const url = `${base}/${locale}/kayit-butunlugu-ve-veri-dogrulama`;

  const schema = technicalArticleSchema({
    title: "Recording Integrity & Data Validation",
    description:
      "Integrity model for evidence-grade recording: time references, validation workflows, audit trail and controlled export.",
    url,
    keywords: ["recording integrity", "validation workflow", "audit trail", "timestamp verification", "controlled export"],
    dateModified: pageLastModified("kayit-butunlugu-ve-veri-dogrulama").toISOString().slice(0, 10),
  });

  const intro =
    "Integrity posture depends on time alignment (GPS/NTP/PTP), validation workflows, audit trail, and controlled export. Evidence-grade systems treat verification as an operational workflow.";

  const terms = getContextTerms("kayit-butunlugu-ve-veri-dogrulama", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema items={[{ name: t.home, url: `${base}/${locale}` }, { name: "Integrity & Validation", url }]} />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Recording Integrity & Data Validation</h1>
        <p className="opacity-80">
          <AutoGlossaryLinks locale={locale} text={intro} maxLinksPerBlock={2} />
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Time reference", value: "GPS / NTP / PTP", note: "Prerequisite for validation" },
          { key: "Validation", value: "Workflow-driven verification", note: "Auditable operations" },
          { key: "Audit trail", value: "Access + action logging", note: "Traceability posture" },
          { key: "Export", value: "Controlled disclosure", note: "Verification-oriented outputs" },
          { key: "Governance", value: "RBAC + procedures", note: "Technical + procedural" },
        ]}
      />

      <DiagramFigure
        title="Integrity Posture"
        caption="Time alignment, auditability and controlled export verification."
        alt="Recording integrity model for radio voice logger: time synchronization via GPS NTP PTP, validation workflow, audit trail and RBAC, controlled export and verification oriented outputs."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />

      <RelatedLinks locale={locale} pageKey="kayit-butunlugu-ve-veri-dogrulama" />
    </div>
  );
}
