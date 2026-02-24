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
  "Multi-channel recording is constrained by write-path contention, backpressure behavior, indexing strategy, and storage lifecycle.",
  "Scaling posture: isolate failure domains, avoid shared bottlenecks, and design for graceful degradation under load spikes.",
  "Indexing and query latency must be treated as operational requirements. A voice logger that records but cannot retrieve quickly is operationally incomplete.",
  "Engineering approach: characterize throughput, monitor queue/backpressure, and test recovery behaviors under partial outages.",
];
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);

  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/whitepaper/multi-channel-scaling",
    title: "Whitepaper: Multi-Channel Scaling | Prolupus",
    description: "Parallel write paths, backpressure, indexing and retention for multi-channel radio logging.",
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const resolved = await Promise.resolve(params);
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/whitepaper/multi-channel-scaling`;

  const schema = technicalArticleSchema({
    title: "Multi-Channel Scaling for Radio Voice Logging",
    description: "Parallel write paths, backpressure, indexing and retention for multi-channel radio logging.",
    url,
    keywords: ["multi-channel recording", "parallel write", "backpressure", "indexing", "retention tiering", "voice logger"],
    dateModified: pageLastModified("whitepaper/multi-channel-scaling").toISOString().slice(0, 10),
  });

  return (
    <div className={`space-y-12 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Whitepaper", url: `${base}/${locale}/whitepaper/multi-channel-scaling` },
          { name: "Scaling", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Multi-Channel Scaling</h1>
        <p className="opacity-80">Parallel write paths + indexing + retention — engineered for load spikes.</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Bottleneck", value: "Write-path contention", note: "Avoid shared hot-spots" },
          { key: "Control", value: "Backpressure", note: "Continuity under spikes" },
          { key: "Retrieval", value: "Indexing + query latency", note: "Operational requirement" },
          { key: "Lifecycle", value: "Retention tiering", note: "Audit vs cost tradeoffs" },
        ]}
      />

      <DiagramFigure
        title="Scaling Surface"
        caption="Parallel writes → indexing → retention → fast retrieval."
        alt="Multi-channel scaling for radio recording: parallel write paths, backpressure control, indexing strategy, retention tiering, query latency targets."
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={BODY} maxLinksPerPage={12} />

      <RelatedLinks locale={locale} pageKey="cok-kanalli-kayit-mimarisi" />
    </div>
  );
}
