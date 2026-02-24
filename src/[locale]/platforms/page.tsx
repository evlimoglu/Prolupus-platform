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
    pathname: "/platforms",
    title: "Platforms | Prolupus",
    description:
      "Platform portfolio hub: evidence-grade recording, dispatch ecosystems, and integration-ready architectures — structured for fast organic growth.",
  });
}

export default async function PlatformsPage({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/platforms`;

  const bc = breadcrumbSchema([{ name: "Platforms", url }]);
  const schema = techArticleSchema({
    title: "Platforms",
    description:
      "Platform hub designed as an internal-link authority node: products → documentation → compliance → resources.",
    url,
    keywords: [
      "radio recording platform",
      "evidence-grade recording",
      "timestamping",
      "integrity hashing",
      "dispatch",
      "PTT",
    ],
  });

  return (
    <div className="space-y-14 max-w-5xl">
      <JsonLd data={bc} />
      <JsonLd data={schema} />

      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Platform Portfolio</div>
        <h1 className="text-3xl font-bold">Platforms</h1>
        <p className="text-gray-600">
          This page is intentionally built as a crawlable hub to accelerate organic growth. Each platform page links
          into documentation, compliance and resources to compound topical authority.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <Card
          href={`/${locale}/platforms/prolupus-drs`}
          title="PROLUPUS DRS"
          desc="Evidence-grade recording platform with integrity-first exports and verification workflows."
          tags={["SHA-256", "Timestamping", "Audit-ready"]}
        />
        <Card
          href={`/${locale}/platforms/plusqore`}
          title="PLUSQORE"
          desc="PTT + dispatch ecosystem; designed for integration and partner-led deployments."
          tags={["Dispatch", "PTT", "Integration"]}
        />
        <Card
          href={`/${locale}/documentation`}
          title="Documentation Hub"
          desc="Deep technical docs cluster (time synchronization, integrity model, deployment models)."
          tags={["Docs", "EEAT", "Authority"]}
        />
        <Card
          href={`/${locale}/compliance`}
          title="Compliance"
          desc="Compliance references and controlled disclosure posture."
          tags={["Governance", "Risk", "Controls"]}
        />
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-lg font-semibold">Internal linking strategy</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>Each platform page should link to: Documentation → Compliance → 1–2 related Resources.</li>
          <li>Documentation pages should cross-link back to the relevant platform(s) for authority flow.</li>
          <li>Keep anchor text descriptive (avoid generic “click here”).</li>
        </ul>
      </section>
    </div>
  );
}

function Card({
  href,
  title,
  desc,
  tags,
}: {
  href: string;
  title: string;
  desc: string;
  tags: string[];
}) {
  return (
    <Link href={href} className="border rounded-2xl p-6 hover:bg-gray-50 transition-colors">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600 mt-2">{desc}</div>
      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((t) => (
          <span key={t} className="text-xs border rounded-full px-3 py-1 text-gray-700">
            {t}
          </span>
        ))}
      </div>
      <div className="text-xs text-gray-500 mt-4">Open →</div>
    </Link>
  );
}
