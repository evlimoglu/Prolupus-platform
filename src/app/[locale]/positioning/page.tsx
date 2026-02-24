import type { Metadata } from "next";
import type React from "react";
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
  const locale = (isLocale(resolved.locale)
    ? resolved.locale
    : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/positioning",
    title: "Engineering Positioning | Prolupus",
    description:
      "How Prolupus is engineered differently: protocol-independent timestamping, per-record integrity, controlled verification, and active-active architectures.",
  });
}

export default async function Positioning({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/positioning`;

  const bc = breadcrumbSchema([{ name: "Engineering Positioning", url }]);
  const tech = techArticleSchema({
    title: "Engineering Positioning",
    description: "Authority-first positioning for evidence-grade communication and recording platforms.",
    url,
    keywords: [
      "evidence-grade recording",
      "protocol-independent timestamping",
      "SHA-256",
      "active-active",
      "controlled verification",
    ],
  });

  return (
    <div className="space-y-16">
      <JsonLd data={bc} />
      <JsonLd data={tech} />

      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Engineering Narrative</div>
        <h1 className="text-3xl font-bold">Engineering Positioning</h1>
        <p className="text-gray-600">
          This page explains the engineering choices that define Prolupus platforms as reference-grade
          systems, without relying on marketing claims.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <Card title="Time is a system reference">
          Timestamping is engineered independent of transport protocols and aligned via GPS (external antenna),
          NTP and PTP with ≤13 ms drift tolerance target.
        </Card>
        <Card title="Integrity is per-record">
          Each recording artifact carries an independent SHA-256 fingerprint and remains time ordered for
          controlled verification and audit planning.
        </Card>
        <Card title="Verification is controlled">
          Export packages (WAV + JSON/XML metadata) remain verifiable post-export under authorized REST
          workflows—public transparency without exposing sensitive internals.
        </Card>
      </section>

      <section className="border rounded-2xl p-7 space-y-6">
        <h2 className="text-xl font-semibold">Where typical systems break</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>
            <strong>Protocol-tied timestamps</strong> cause correlation drift across heterogeneous inputs.
          </li>
          <li>
            <strong>File-level hashing only</strong> is weaker than per-record integrity for evidence workflows.
          </li>
          <li>
            <strong>Single-node write paths</strong> reduce continuity under fault scenarios compared to active-active designs.
          </li>
          <li>
            <strong>Opaque verification</strong> limits audit planning and distributor qualification.
          </li>
        </ul>
      </section>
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
