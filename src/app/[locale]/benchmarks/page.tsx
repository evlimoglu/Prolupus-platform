import type { Metadata } from "next";
import Link from "next/link";
import { getAuthorityList } from "@/lib/content/authority";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import TechnicalTable from "@/components/TechnicalTable";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/benchmarks",
    title: "Benchmarks | Engineering Characterization | Prolupus",
    description:
      "Engineering benchmarks for radio recording systems: scaling, integrity model, export validation and operational constraints. No pricing content.",
  });
}

export default async function BenchmarksIndex({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/benchmarks`;

  const items = getAuthorityList("benchmarks");

  const tech = technicalArticleSchema({
    title: "Benchmarks",
    description:
      "Engineering benchmarks for radio recording systems: scaling, integrity model, export validation and operational constraints.",
    url,
    keywords: ["benchmark", "radio recording", "voice logging", "export validation", "integrity"],
  });

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tech) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: t.benchmarks, url },
        ]}
      />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.benchmarks}</h1>
        <p className="opacity-80">
          Engineering characterization and validation notes for evaluators. Methodology is summarized; controlled details
          can be provided under request.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Focus", value: "Scaling + integrity + export readiness", note: "Operational + evidence posture" },
          { key: "Audience", value: "Engineering evaluators", note: "No pricing / marketing fluff" },
          { key: "Disclosure", value: "Controlled", note: "Reproducible outline; deep details on request" },
        ]}
      />

      <div className="space-y-4">
        {items.map((x) => (
          <Link
            key={x.slug}
            href={`/${locale}/benchmarks/${x.slug}`}
            className="block p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
          >
            <div className="font-semibold">{x.title}</div>
            {x.description ? <div className="text-sm opacity-80 mt-1">{x.description}</div> : null}
            {Array.isArray(x.keywords) && x.keywords.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {x.keywords.slice(0, 6).map((k) => (
                  <span key={k} className="text-xs px-2 py-1 rounded-full border border-white/10 opacity-90">
                    {k}
                  </span>
                ))}
              </div>
            ) : null}
          </Link>
        ))}
        {!items.length ? (
          <div className="p-4 rounded-xl border border-white/10 opacity-70">No benchmark documents published yet.</div>
        ) : null}
      </div>
    </div>
  );
}
