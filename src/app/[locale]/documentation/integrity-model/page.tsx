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
    pathname: "/documentation/integrity-model",
    title: "Integrity Model | Prolupus",
    description:
      "Integrity model overview: evidence chain-of-custody, hashing/verification and export validation principles.",
  });
}

export default async function IntegrityModelPage({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Integrity Model</h1>
        <p className="opacity-80">
          A practical integrity model for evidence-grade media: identity, time reference, hashing and verification.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Identity", value: "Deterministic identifiers", note: "Session + channel correlation keys" },
          { key: "Time", value: "Reference alignment", note: "PTP/NTP discipline for cross-stream correlation" },
          { key: "Verification", value: "Hash + metadata consistency", note: "Export-ready validation workflow" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Implementation notes</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Use stable segment boundaries and include segment metadata in verification calculations.</li>
          <li>Record correlation IDs in logs to support auditability and incident response.</li>
          <li>Validate exports with an explicit verification report (hashes + timestamps + source identifiers).</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
