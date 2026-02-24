import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import TechnicalTable from "@/components/TechnicalTable";
import DiagramFigure from "@/components/DiagramFigure";
import ProseWithReferencedTerms from "@/components/ProseWithReferencedTerms";
import RelatedLinks from "@/components/RelatedLinks";
import { labels, dirClass } from "@/lib/i18n/labels";
import { pageLastModified } from "@/lib/seo/page-lastmod";

type Params = { locale: string };


const BODY = [
  "Integrity is not only storage correctness; it is an operational workflow that combines time alignment, audit trail, and controlled export.",
  "Validation workflows define what is checked, when it is checked, and how results are recorded. The audit trail must capture access and relevant actions in a way that supports traceability.",
  "Controlled export is part of integrity posture: outputs should be consistent, reproducible, and verifiable as a procedure, not an ad-hoc activity.",
  "Engineering approach: define integrity properties, implement validation checkpoints, and measure workflow reliability under load and partial failure modes.",
];
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);

  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/whitepaper/integrity-validation-workflow",
    title: "Whitepaper: Integrity & Validation Workflow | Prolupus",
    description: "Validation-first engineering posture: audit trail, time alignment, and controlled export.",
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/whitepaper/integrity-validation-workflow`;

  const schema = technicalArticleSchema({
    title: "Integrity & Validation Workflow for Radio Recording",
    description: "Validation-first engineering posture: audit trail, time alignment, and controlled export.",
    url,
    keywords: ["recording integrity", "validation workflow", "audit trail", "controlled export", "evidence-grade"],
    dateModified: pageLastModified("whitepaper/integrity-validation-workflow").toISOString().slice(0, 10),
  });

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Whitepaper", url: `${base}/${locale}/whitepaper/integrity-validation-workflow` },
          { name: "Integrity & Validation", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Integrity & Validation Workflow</h1>
        <p className="opacity-80">Audit trail + time alignment + controlled export — engineered as a workflow.</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Core idea", value: "Workflow-driven verification", note: "Not a checkbox" },
          { key: "Traceability", value: "Audit trail", note: "Access + actions" },
          { key: "Exports", value: "Controlled disclosure", note: "Reproducible outputs" },
          { key: "Prerequisite", value: "Time alignment", note: "GPS/NTP/PTP posture" },
        ]}
      />

      <DiagramFigure
        title="Validation Pipeline"
        caption="Time alignment → validation checkpoints → audit trail → export verification."
        alt="Integrity validation workflow for radio voice logger: time synchronization GPS NTP PTP, validation checkpoints, audit trail logging, controlled export verification."
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={BODY} maxLinksPerPage={12} />

      <RelatedLinks locale={locale} pageKey="kayit-butunlugu-ve-veri-dogrulama" />
    </div>
  );
}
