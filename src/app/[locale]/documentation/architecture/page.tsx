import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/documentation/architecture",
    title: "Architecture | Prolupus",
    description: "High-level architecture overview: edge collectors, core indexing, verification and export.",
  });
}

export default async function ArchitecturePage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Architecture</h1>
        <p className="opacity-80">
          A practical overview of the system architecture used for evidence-grade capture, indexing and export.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Edge", value: "Collectors / gateways", note: "Capture + normalize + buffer" },
          { key: "Core", value: "Index + search", note: "Metadata consistency + retrieval" },
          { key: "Export", value: "Verification workflow", note: "Integrity + auditability" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Design goals</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Deterministic time reference alignment (PTP/NTP) for cross-channel correlation.</li>
          <li>Horizontal scalability via edge partitioning and stateless core services where possible.</li>
          <li>Audit-friendly operations: traceability, correlation IDs, and controlled exports.</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
