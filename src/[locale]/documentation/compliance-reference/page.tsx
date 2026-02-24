import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import TechnicalTable from "@/components/TechnicalTable";
import RelatedLinks from "@/components/RelatedLinks";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/documentation/compliance-reference",
    title: "Compliance Reference | Prolupus",
    description:
      "Compliance reference notes: evidence integrity, auditability, retention, access control and export verification.",
  });
}

export default async function ComplianceReferencePage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Compliance Reference</h1>
        <p className="opacity-80">
          Evidence integrity, audit posture and export verification: implementation-oriented notes.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Integrity", value: "Export verification", note: "Hashing + metadata consistency" },
          { key: "Audit", value: "Traceability", note: "Correlation IDs + immutable logs (where applicable)" },
          { key: "Retention", value: "Policy-driven", note: "Tiering + controlled deletion" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Operational checklist</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Ensure time reference alignment across collectors (PTP/NTP).</li>
          <li>Document export procedures and verification steps (incl. failure handling).</li>
          <li>Use least-privilege access control and retain audit logs per policy.</li>
          <li>Test restore/continuity workflows (backup + integrity validation).</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
