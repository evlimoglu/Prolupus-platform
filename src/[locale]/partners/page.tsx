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
    pathname: "/partners",
    title: "Partners | Prolupus",
    description:
      "Partner with Prolupus: distributor readiness, integration pathways, and documentation-first enablement for faster organic growth and qualified inbound.",
  });
}

export default async function PartnersPage({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/partners`;

  const bc = breadcrumbSchema([{ name: "Partners", url }]);
  const schema = techArticleSchema({
    title: "Partners",
    description:
      "Distributor enablement, regions and SaaS pathways — engineered documentation and controlled disclosure.",
    url,
    keywords: ["partners", "distributors", "enablement", "integration", "radio recording"],
  });

  return (
    <div className="space-y-14 max-w-4xl">
      <JsonLd data={bc} />
      <JsonLd data={schema} />

      <header className="space-y-4">
        <div className="text-xs text-gray-500">Partner Enablement</div>
        <h1 className="text-3xl font-bold">Partners</h1>
        <p className="text-gray-600">
          We scale via qualified partners: documentation-first enablement, controlled verification,
          and integration clarity for enterprise deployments.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <Card title="Regions">
          Coverage planning, reseller structure, and market fit mapping.
        </Card>
        <Card title="SaaS Programs">
          Dual-model pathways and recurring enablement resources.
        </Card>
        <Card title="Integration Readiness">
          APIs, timestamping posture, and verification workflows.
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <LinkCard
          href={`/${locale}/partners/regions`}
          title="Partner Regions"
          desc="Coverage model and regional partner operations."
        />
        <LinkCard
          href={`/${locale}/partners/saas`}
          title="Partner SaaS"
          desc="SaaS pathway, packaging and recurring enablement."
        />
      </section>

      <section className="border rounded-2xl p-7 space-y-3">
        <h2 className="text-lg font-semibold">SEO-forward enablement</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          This section is intentionally structured for organic growth: clear intent pages, internal linking
          and topic clusters that search engines can map to partner queries.
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-gray-600">
          <Tag>Distributor</Tag>
          <Tag>Integration</Tag>
          <Tag>Verification</Tag>
          <Tag>Documentation</Tag>
        </div>
      </section>

      <div className="text-xs text-gray-500">
        Some implementation details may be disclosed under controlled access for qualified partners.
      </div>
    </div>
  );
}

function Card({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div className="border rounded-2xl p-6 space-y-3">
      <div className="text-lg font-semibold">{title}</div>
      <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
    </div>
  );
}

function LinkCard({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <Link href={href} className="border rounded-2xl p-6 hover:bg-gray-50 transition-colors">
      <div className="font-semibold">{title}</div>
      <div className="text-gray-600 mt-2 text-sm">{desc}</div>
    </Link>
  );
}

function Tag({ children }: React.PropsWithChildren) {
  return <span className="border rounded-full px-3 py-1">{children}</span>;
}
