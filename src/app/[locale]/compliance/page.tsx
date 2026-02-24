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
    pathname: "/compliance",
    title: "Compliance | Prolupus",
    description:
      "Compliance overview: evidence integrity, auditability, retention and export verification posture.",
  });
}

export default async function CompliancePage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.compliance}</h1>
        <p className="opacity-80">
          Evidence integrity, auditability, retention posture and export verification workflows.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Integrity", value: "Chain-of-custody aware", note: "Export verification ready" },
          { key: "Auditability", value: "Operational logs + traceability", note: "Incident / access review" },
          { key: "Retention", value: "Policy-driven retention", note: "Storage tiering compatible" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Notes</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Compliance posture depends on deployment model and operational procedures.</li>
          <li>Export workflows should be validated with time-reference and metadata consistency checks.</li>
          <li>Access control and audit log retention should match organizational policy.</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
