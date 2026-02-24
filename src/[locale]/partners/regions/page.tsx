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
    pathname: "/partners/regions",
    title: "Partner Regions | Prolupus",
    description:
      "Regional partner model: coverage planning, qualification signals, and enablement assets for organic inbound.",
  });
}

export default async function PartnerRegions({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const url = `${SITE.url}/${locale}/partners/regions`;
  const bc = breadcrumbSchema([
    { name: "Partners", url: `${SITE.url}/${locale}/partners` },
    { name: "Regions", url },
  ]);

  const schema = techArticleSchema({
    title: "Partner Regions",
    description: "Coverage planning, qualification and rollout readiness for regional partner execution.",
    url,
    keywords: ["partner regions", "distributor", "coverage", "rollout"],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={schema} />

      <h1 className="text-3xl font-bold">Partner Regions</h1>
      <p className="text-gray-600">
        Region pages are designed for search intent: “distributor + country/region + radio recording”.
        Build clusters and cross-link to platforms, compliance and documentation.
      </p>

      <section className="border rounded-2xl p-7 space-y-3">
        <h2 className="text-lg font-semibold">Qualification signals</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>Channel reach and enterprise access</li>
          <li>Implementation capacity (networking + on-prem)</li>
          <li>Support readiness and SLA discipline</li>
          <li>Ability to run documentation-led growth</li>
        </ul>
      </section>

      <div className="flex gap-3">
        <Link className="border rounded-lg px-5 py-3 text-sm hover:bg-gray-50" href={`/${locale}/partners`}>
          Back to Partners
        </Link>
        <Link className="border rounded-lg px-5 py-3 text-sm hover:bg-gray-50" href={`/${locale}/partners/saas`}>
          Partner SaaS
        </Link>
      </div>
    </div>
  );
}
