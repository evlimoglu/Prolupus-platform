import type { Metadata } from "next";
import type React from "react";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale)
    ? resolved.locale
    : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/engineering/team",
    title: "Engineering Team & R&D | Prolupus",
    description:
      "R&D-driven engineering organization focused on distributed integrity, protocol-independent timestamping and evidence-grade system design.",
  });
}

export default async function EngineeringTeam({
  params,
}: {
  params: Promise<Params>;
}) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/engineering/team`;

  const breadcrumb = breadcrumbSchema([
    { name: "Engineering", url: `${SITE.url}/${locale}/engineering/distributed-integrity` },
    { name: "Team & R&D", url },
  ]);

  return (
    <div className="space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">EEAT Reference</div>
        <h1 className="text-3xl font-bold">Engineering Team & R&D</h1>
        <p className="text-gray-600">
          Prolupus platforms are developed through an R&D-driven methodology emphasizing distributed
          system resilience, cryptographic integrity and time synchronization accuracy.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <Card title="Distributed Systems">
          Active-active cluster design, replication validation and fault-tolerant recording architectures.
        </Card>
        <Card title="Time Engineering">
          GPS (external antenna), NTP and PTP synchronization with ≤13 ms drift tolerance target.
        </Card>
        <Card title="Integrity Engineering">
          Per-record SHA-256 hashing, time-ordered artifacts and controlled verification endpoints.
        </Card>
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-lg font-semibold">R&amp;D Philosophy</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Our approach prioritizes deterministic system behavior, controlled disclosure of sensitive
          implementation details, and engineering-first documentation instead of marketing-led positioning.
        </p>
      </section>
    </div>
  );
}

function Card({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div className="border rounded-2xl p-6 space-y-3">
      <div className="text-lg font-semibold">{title}</div>
      <div className="text-sm text-gray-700">{children}</div>
    </div>
  );
}
