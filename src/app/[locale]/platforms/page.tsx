import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/platforms",
    title: "Platforms | Prolupus",
    description: "Platform-first portfolio: recording, push-to-talk, gateways, and critical infrastructure systems.",
  });
}

export default function PlatformsPage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-12">
      <JsonLd data={breadcrumbJsonLd(locale, [
        { name: "Home", path: "/" },
        { name: "Platforms", path: "/platforms" },
      ])} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">Platforms</h1>
        <p className="text-gray-700 max-w-3xl">
          Platform-first positioning with model-code reference anchors for technical authority.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-8">
        <a className="border p-6 hover:opacity-80" href={`/${locale}/platforms/prolupus-drs`}>
          <h2 className="text-lg font-semibold">Prolupus DRS Platform</h2>
          <p className="text-sm text-gray-600 mt-2">
            Distributed, evidence-grade radio recording with Time Integrity and Controlled Verification.
          </p>
        </a>

        <div className="border p-6 opacity-60">
          <h2 className="text-lg font-semibold">Plusqore Platform</h2>
          <p className="text-sm text-gray-600 mt-2">
            Push-to-talk operational platform (coming next in build-out).
          </p>
        </div>
      </section>
    </div>
  );
}
