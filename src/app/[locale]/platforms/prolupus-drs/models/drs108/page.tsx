import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd, techArticleJsonLd } from "@/lib/seo/schema";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/platforms/prolupus-drs/models/drs108",
    title: "DRS108 | Prolupus DRS Platform Reference",
    description:
      "DRS108 reference anchor within Prolupus DRS Platform. Evidence-grade recording unit aligned with Time Integrity and Controlled Verification.",
  });
}

export default function DRS108Page({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  const headline = "DRS108 — 8-Channel Desktop Radio Recording Unit (Reference)";
  const description =
    "Reference anchor page for the DRS108 model within Prolupus DRS Platform. Focused on integrity, timestamping, verification, and deployment principles.";

  return (
    <div className="space-y-12">
      <JsonLd data={breadcrumbJsonLd(locale, [
        { name: "Home", path: "/" },
        { name: "Platforms", path: "/platforms" },
        { name: "Prolupus DRS Platform", path: "/platforms/prolupus-drs" },
        { name: "DRS108", path: "/platforms/prolupus-drs/models/drs108" },
      ])} />

      <JsonLd data={techArticleJsonLd({
        locale,
        path: "/platforms/prolupus-drs/models/drs108",
        headline,
        description,
      })} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">Prolupus DRS Platform</h1>
        <h2 className="text-xl font-semibold">{headline}</h2>
        <p className="text-gray-700 max-w-4xl">{description}</p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="border p-6">
          <h3 className="font-semibold">Integrity</h3>
          <p className="text-sm text-gray-600 mt-2">
            Per-record SHA-256 hashing and time-ordered integrity ledger. Post-export verification supported.
          </p>
        </div>
        <div className="border p-6">
          <h3 className="font-semibold">Time Integrity</h3>
          <p className="text-sm text-gray-600 mt-2">
            GPS/NTP/PTP synchronized, protocol-independent timestamping with ≤13 ms drift tolerance.
          </p>
        </div>
        <div className="border p-6">
          <h3 className="font-semibold">Verification</h3>
          <p className="text-sm text-gray-600 mt-2">
            Authorized REST verification endpoint; third-party verification under access control.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Export Formats</h3>
        <p className="text-gray-700">
          WAV (forensic audio) + JSON/XML metadata for integration and audit workflows.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Related</h3>
        <div className="flex gap-6 text-sm">
          <a className="underline underline-offset-4" href={`/${locale}/engineering/distributed-integrity`}>
            Distributed Integrity Architecture™
          </a>
          <a className="underline underline-offset-4" href={`/${locale}/engineering/time-integrity`}>
            Time Integrity Framework™
          </a>
        </div>
      </section>
    </div>
  );
}
