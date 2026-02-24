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
  const url = `${base}/${locale}/rf-entegrasyon-vhf-uhf`;

  const schema = technicalArticleSchema({
    title: "RF Integration – VHF/UHF Capture",
    description:
      "Engineering considerations for VHF/UHF acquisition, channel mapping, synchronized time references, and reliability constraints.",
    url,
    keywords: ["VHF", "UHF", "RF capture", "channel mapping", "time synchronization", "mission-critical"],
    dateModified: pageLastModified("rf-entegrasyon-vhf-uhf").toISOString().slice(0, 10),
  });

  const intro =
    "RF capture for VHF/UHF requires consistent channel mapping, labeling and time alignment (GPS/NTP/PTP). Design targets continuity under partial outages and verification-oriented export constraints.";

  const terms = getContextTerms("rf-entegrasyon-vhf-uhf", 6);

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema items={[{ name: t.home, url: `${base}/${locale}` }, { name: "RF Integration – VHF/UHF", url }]} />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">RF Integration – VHF/UHF</h1>
        <p className="opacity-80">
          <AutoGlossaryLinks locale={locale} text={intro} maxLinksPerBlock={2} />
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Band", value: "VHF / UHF", note: "Analog capture considerations" },
          { key: "Channel mapping", value: "Logical channel labeling", note: "Operational search & audit alignment" },
          { key: "Time sync", value: "GPS / NTP / PTP", note: "Consistency impacts evidence posture" },
          { key: "Reliability", value: "Continuity under partial outages", note: "Degradation tolerance" },
          { key: "Outputs", value: "Verification-oriented exports", note: "Controlled disclosure workflows" },
        ]}
      />

      <DiagramFigure
        title="RF Capture Topology"
        caption="Typical RF capture integration elements and mapping points."
        alt="VHF UHF RF capture topology for radio recording: acquisition points, channel mapping and labeling, time synchronization via GPS NTP PTP, recording pipeline continuity under outages, export verification workflow."
      />

      <ContextTerms locale={locale} terms={terms} title="Key Terms (Glossary)" />

      <RelatedLinks locale={locale} pageKey="rf-entegrasyon-vhf-uhf" />
    </div>
  );
}
