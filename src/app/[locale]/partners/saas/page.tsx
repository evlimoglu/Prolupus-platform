import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/partners/saas",
    title: "Partner SaaS | Prolupus",
    description:
      "Partner SaaS pathway: packaging, recurring enablement, and documentation-led acquisition for fast organic growth.",
  });
}

export default async function PartnerSaaS({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const url = `${SITE.url}/${locale}/partners/saas`;
  const bc = breadcrumbSchema([
    { name: "Partners", url: `${SITE.url}/${locale}/partners` },
    { name: "SaaS", url },
  ]);

  const schema = techArticleSchema({
    title: "Partner SaaS",
    description: "Recurring enablement model and packaging for partner-led deployments.",
    url,
    keywords: ["partner saas", "enablement", "recurring", "packaging"],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={schema} />

      <h1 className="text-3xl font-bold">Partner SaaS</h1>
      <p className="text-gray-600">
        Designed for conversion + organic growth: clear pricing/packaging narrative, integration readiness,
        and internal links into product + documentation clusters.
      </p>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-2xl p-6 space-y-3">
          <div className="font-semibold">Packaging</div>
          <div className="text-sm text-gray-700">
            Define the offer in crawlable terms: deployment scope, SLAs, verification workflow, and support tiers.
          </div>
        </div>
        <div className="border rounded-2xl p-6 space-y-3">
          <div className="font-semibold">Retention</div>
          <div className="text-sm text-gray-700">
            Publish changelog + app notes RSS routes and link them from docs to compound authority.
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <Link className="border rounded-lg px-5 py-3 text-sm hover:bg-gray-50" href={`/${locale}/partners`}>
          Back to Partners
        </Link>
        <Link className="border rounded-lg px-5 py-3 text-sm hover:bg-gray-50" href={`/${locale}/partners/regions`}>
          Partner Regions
        </Link>
      </div>
    </div>
  );
}
