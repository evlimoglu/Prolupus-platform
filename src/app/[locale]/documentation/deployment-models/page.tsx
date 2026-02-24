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
    pathname: "/documentation/deployment-models",
    title: "Deployment Models | Prolupus",
    description:
      "Deployment models overview: on-prem, hybrid and distributed edge+core deployments for evidence-grade recording.",
  });
}

export default async function DeploymentModelsPage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Deployment Models</h1>
        <p className="opacity-80">
          Practical deployment options for capture, indexing and verification workflows.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "On-prem", value: "Air-gapped / controlled network", note: "Full control, lowest external dependency" },
          { key: "Hybrid", value: "Edge collectors + central core", note: "Balanced ops + scalability" },
          { key: "Distributed", value: "Multi-site / active-active patterns", note: "Resilience + locality" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Selection notes</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Prefer PTP where possible; otherwise enforce strict NTP discipline for correlation accuracy.</li>
          <li>Plan retention and export verification from day one (storage tiering + audit logs).</li>
          <li>Design for failure: buffering at edge, replay strategies, and deterministic identifiers.</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
