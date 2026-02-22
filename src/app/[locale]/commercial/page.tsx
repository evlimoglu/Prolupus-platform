import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/commercial",
    title: "Commercial Models | Prolupus",
    description:
      "Dual commercial model: permanent licensing for terminals/modules or hardware + SaaS subscription for long-term operational continuity.",
  });
}

export default function CommercialPage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <JsonLd data={breadcrumbJsonLd(locale, [
        { name: "Home", path: "/" },
        { name: "Commercial", path: "/commercial" },
      ])} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold">Commercial Models</h1>
        <p className="text-gray-700 max-w-4xl">
          Prolupus supports dual commercial structures for critical communication infrastructures:
          high-upfront permanent licensing and long-term hardware + SaaS subscription models.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="border p-7 space-y-3">
          <h2 className="text-xl font-semibold">Model A — Permanent License (CAPEX)</h2>
          <p className="text-gray-700">
            Terminals and modules licensed with all-time usage rights. Optimized for on-prem and
            high-control deployments.
          </p>
          <ul className="list-disc ml-6 text-sm text-gray-600 space-y-2">
            <li>High upfront cost, no recurring platform fee (optional support agreements)</li>
            <li>On-prem preference, controlled environment</li>
            <li>Suitable for regulated environments prioritizing ownership</li>
          </ul>
        </div>

        <div className="border p-7 space-y-3">
          <h2 className="text-xl font-semibold">Model B — Hardware + SaaS (OPEX)</h2>
          <p className="text-gray-700">
            Hardware delivered with long-term subscription contract, enabling continuous updates,
            managed services, and scalable operations.
          </p>
          <ul className="list-disc ml-6 text-sm text-gray-600 space-y-2">
            <li>Long-term agreement, predictable operational cost</li>
            <li>Cloud / hybrid deployment options</li>
            <li>Continuous security updates, monitoring, and support</li>
          </ul>
        </div>
      </section>

      <section className="border p-7 space-y-3">
        <h2 className="text-xl font-semibold">Distribution & Logistics</h2>
        <p className="text-gray-700">
          Distribution can be executed through Turkey-based operations or a London-centered logistics model,
          aligned with regional compliance and onboarding requirements.
        </p>
      </section>
    </div>
  );
}
