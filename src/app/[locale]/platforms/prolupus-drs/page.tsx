import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/platforms/prolupus-drs",
    title: "Prolupus DRS Platform | Evidence-Grade Recording",
    description:
      "Distributed, active-active recording infrastructure with protocol-independent timestamping, per-record SHA-256 integrity, and authorized verification.",
  });
}

export default function DRSPlatformPage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <JsonLd data={breadcrumbJsonLd(locale, [
        { name: "Home", path: "/" },
        { name: "Platforms", path: "/platforms" },
        { name: "Prolupus DRS Platform", path: "/platforms/prolupus-drs" },
      ])} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold">Prolupus DRS Platform</h1>
        <p className="text-gray-700 max-w-4xl">
          Evidence-grade radio recording infrastructure engineered for distributed continuity,
          protocol-independent timestamping, and cryptographic integrity.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="border p-6">
          <h2 className="font-semibold">Distributed Integrity</h2>
          <p className="text-sm text-gray-600 mt-2">
            Active-active parallel write, cluster-level redundancy, and post-export verification.
          </p>
          <a className="underline underline-offset-4 text-sm mt-4 inline-block" href={`/${locale}/engineering/distributed-integrity`}>
            Read Architecture
          </a>
        </div>

        <div className="border p-6">
          <h2 className="font-semibold">Time Integrity</h2>
          <p className="text-sm text-gray-600 mt-2">
            GPS/NTP/PTP synchronization with ≤13 ms drift tolerance and protocol-agnostic stamping.
          </p>
          <a className="underline underline-offset-4 text-sm mt-4 inline-block" href={`/${locale}/engineering/time-integrity`}>
            Time Integrity Framework
          </a>
        </div>

        <div className="border p-6">
          <h2 className="font-semibold">Controlled Verification</h2>
          <p className="text-sm text-gray-600 mt-2">
            Authorized REST verification endpoint for integrity checks and export validation.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Model Code Reference</h2>
        <p className="text-gray-700">
          Model codes act as stable technical reference anchors. Example:
          <span className="font-semibold"> DRS108</span>.
        </p>
        <a
          href={`/${locale}/platforms/prolupus-drs/models/drs108`}
          className="underline underline-offset-4"
        >
          Open DRS108 reference page
        </a>
      </section>
    </div>
  );
}
