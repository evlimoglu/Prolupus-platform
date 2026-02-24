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
  "Time alignment is a first-class dependency in radio voice logging. Without stable timestamps, incident correlation, validation workflows, and defensible exports degrade quickly.",
  "NTP is widely deployed and can be adequate when correlation requirements are moderate and the network environment is controlled. PTP can provide tighter alignment when the network supports it and the deployment is engineered accordingly.",
  "Engineering posture: define correlation tolerance, choose time sources (GPS, NTP, PTP), and design monitoring that detects drift as an operational event.",
  "Do not treat time sync as a configuration detail. Treat it as an auditable control surface that directly impacts integrity validation and export verification posture.",
];
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);

  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/whitepaper/time-sync-for-radio-logging",
    title: "Whitepaper: Time Sync for Radio Voice Logging | Prolupus",
    description: "GPS/NTP/PTP engineering considerations for timestamp integrity and incident correlation.",
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/whitepaper/time-sync-for-radio-logging`;

  const schema = technicalArticleSchema({
    title: "Time Synchronization for Radio Voice Logging",
    description: "GPS/NTP/PTP engineering considerations for timestamp integrity and incident correlation.",
    url,
    keywords: ["time synchronization", "GPS", "NTP", "PTP", "timestamp integrity", "radio voice logger"],
    dateModified: pageLastModified("whitepaper/time-sync-for-radio-logging").toISOString().slice(0, 10),
  });

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Whitepaper", url: `${base}/${locale}/whitepaper/time-sync-for-radio-logging` },
          { name: "Time Sync", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Time Synchronization for Radio Voice Logging</h1>
        <p className="opacity-80">GPS / NTP / PTP – engineering posture for correlation and integrity.</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Objective", value: "Timestamp integrity", note: "Correlation + validation posture" },
          { key: "Sources", value: "GPS / NTP / PTP", note: "Choose by tolerance" },
          { key: "Operational control", value: "Drift monitoring", note: "Treat as an event" },
          { key: "Impact", value: "Search + export verification", note: "Evidence-grade workflows" },
        ]}
      />

      <DiagramFigure
        title="Time Reference Surface"
        caption="Time source → alignment → validation → export."
        alt="Time synchronization for radio voice logging: GPS NTP PTP time source, alignment across capture and storage, validation workflow, export verification."
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={BODY} maxLinksPerPage={12} />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
