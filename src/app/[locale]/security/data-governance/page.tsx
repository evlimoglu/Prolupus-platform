import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/security/data-governance",
    title: "Data Governance | Prolupus",
    description:
      "Public governance stance for evidence-grade recording: GDPR alignment (where applicable), retention policy overview, controlled disclosure, audit planning references.",
  });
}

export default async function DataGovernance({ params }: { params: Promise<{  locale: string  }> }) {
  const resolved = await params;

  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/security/data-governance`;

  const bc = breadcrumbSchema([
    { name: "Security", url: `${SITE.url}/${locale}/security/disclosure-policy` },
    { name: "Data Governance", url },
  ]);

  const tech = techArticleSchema({
    title: "Data Governance",
    description: "Public governance stance for audit planning and distributor qualification.",
    url,
    keywords: ["GDPR", "retention", "audit planning", "controlled disclosure"],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={tech} />

      <h1 className="text-3xl font-bold">Data Governance</h1>
      <p className="text-gray-600">
        This page documents public governance stance. Formal policies and retention configurations are delivered per deployment.
      </p>

      <div className="border rounded-2xl p-7 space-y-4 text-sm text-gray-700 leading-relaxed">
        <ul className="list-disc pl-5 space-y-2">
          <li>GDPR alignment where applicable</li>
          <li>Retention policies are deployment-defined and documented for audit planning</li>
          <li>Pen-test cadence and cyber hygiene documentation under qualification</li>
          <li>Controlled disclosure for sensitive technical details</li>
        </ul>
      </div>
    </div>
  );
}
