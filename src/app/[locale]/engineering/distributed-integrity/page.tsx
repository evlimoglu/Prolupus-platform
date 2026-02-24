import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import TechnicalTable from "@/components/TechnicalTable";
import RelatedLinks from "@/components/RelatedLinks";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/engineering/distributed-integrity",
    title: "Distributed Integrity | Prolupus",
    description:
      "Distributed integrity model: evidence chain-of-custody across collectors, indexing and export verification.",
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Distributed Integrity</h1>
        <p className="opacity-80">
          Integrity across distributed collectors and services: correlation, auditability and export verification.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Identity", value: "Deterministic correlation keys", note: "Session + channel + segment IDs" },
          { key: "Time", value: "Reference alignment", note: "PTP/NTP discipline for cross-stream correlation" },
          { key: "Verification", value: "Hash + metadata consistency", note: "Export-ready validation workflow" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Operational notes</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Buffer at the edge; replay deterministically to avoid gaps in evidence chains.</li>
          <li>Log correlation IDs and verification events for audit trails.</li>
          <li>Produce verification reports at export time (hashes + timestamps + source identifiers).</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
