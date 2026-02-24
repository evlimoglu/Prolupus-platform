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
    pathname: "/platforms/prolupus-drs",
    title: "PROLUPUS DRS | Platforms | Prolupus",
    description:
      "Evidence-grade radio recording platform with integrity-first exports, verification workflows, and audit-ready deployment patterns.",
  });
}

export default async function ProlupusDrsPage({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const url = `${SITE.url}/${locale}/platforms/prolupus-drs`;

  const bc = breadcrumbSchema([
    { name: "Platforms", url: `${SITE.url}/${locale}/platforms` },
    { name: "PROLUPUS DRS", url },
  ]);

  const schema = techArticleSchema({
    title: "PROLUPUS DRS",
    description:
      "Evidence-grade recording with integrity validation, deterministic behavior and controlled disclosure posture.",
    url,
    keywords: [
      "radio recording",
      "evidence-grade",
      "integrity validation",
      "timestamping",
      "audit-ready",
      "export verification",
    ],
  });

  return (
    <div className="space-y-14 max-w-5xl">
      <JsonLd data={bc} />
      <JsonLd data={schema} />

      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Platforms</div>
        <h1 className="text-3xl font-bold">PROLUPUS DRS</h1>
        <p className="text-gray-600 leading-relaxed">
          A recording platform designed for evidence-grade workflows: integrity-first exports, verifiable pipelines,
          and documentation-led deployment patterns to accelerate organic authority growth.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <Card title="Integrity-first exports">
          Deterministic export workflows and validation-oriented outputs designed for audit planning and qualification.
        </Card>
        <Card title="Verification workflows">
          Integrity validation, timestamping guidance, and controlled disclosure posture for sensitive implementation
          details.
        </Card>
        <Card title="Deployment models">
          Clear deployment patterns and operational boundaries to reduce ambiguity in enterprise rollouts.
        </Card>
        <Card title="Documentation-first posture">
          Engineering-led documentation and internal-link clustering to compound topical authority.
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <LinkCard
          href={`/${locale}/documentation`}
          title="Documentation"
          desc="Time synchronization, integrity model and deployment guidance."
        />
        <LinkCard
          href={`/${locale}/compliance`}
          title="Compliance"
          desc="Compliance references and disclosure posture."
        />
      </section>

      <div className="text-xs text-gray-500">
        Detailed implementation aspects may be disclosed under controlled access.
      </div>

      <div className="pt-2">
        <Link className="underline text-sm" href={`/${locale}/platforms`}>
          ← Back to Platforms
        </Link>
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
      <div className="text-gray-600 mt-2">{desc}</div>
      <div className="text-xs text-gray-500 mt-4">Open →</div>
    </Link>
  );
}
