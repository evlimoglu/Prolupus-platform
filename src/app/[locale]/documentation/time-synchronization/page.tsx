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
    pathname: "/documentation/time-synchronization",
    title: "Time Synchronization | Prolupus",
    description:
      "Time synchronization notes for evidence-grade systems: PTP/NTP discipline, drift, and correlation accuracy.",
  });
}

export default async function TimeSynchronizationPage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Time Synchronization</h1>
        <p className="opacity-80">
          Time reference alignment (PTP/NTP) is the foundation for cross-channel correlation and verification.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Preferred", value: "PTP (IEEE 1588)", note: "Lowest drift in controlled networks" },
          { key: "Fallback", value: "NTP with discipline", note: "Monitor drift + jitter continuously" },
          { key: "Impact", value: "Correlation accuracy", note: "Search + export verification depend on it" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Operational recommendations</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Enforce a single authoritative time source and document failover behavior.</li>
          <li>Track drift metrics and alert on threshold breaches (per collector / per node).</li>
          <li>Stamp segments with both local and reference-adjusted time when applicable.</li>
          <li>Include time reference status in export verification reports.</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
