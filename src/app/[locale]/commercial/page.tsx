import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/commercial",
    title: "Commercial Model | Prolupus",
    description:
      "Dual commercial model: perpetual licensing for terminals/modules or hardware + SaaS contracts for long-term deployments.",
  });
}

export default function Commercial() {
  return (
    <div className="space-y-14">
      <header className="space-y-3 max-w-3xl">
        <div className="text-xs text-gray-500">Commercial</div>
        <h1 className="text-3xl font-bold">Dual Commercial Model</h1>
        <p className="text-gray-600">
          Two procurement paths support distributor-led international delivery and long-term operational contracts.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-10">
        <div className="border rounded-2xl p-7 space-y-4">
          <h2 className="text-lg font-semibold">All-time License (High CapEx)</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
            <li>Terminal + modules with perpetual licensing.</li>
            <li>Preferred for strict on-prem procurement environments.</li>
            <li>Optional support / maintenance agreements.</li>
          </ul>
          <div className="text-xs text-gray-500">
            Strong fit for regulated deployments requiring fixed asset ownership.
          </div>
        </div>

        <div className="border rounded-2xl p-7 space-y-4">
          <h2 className="text-lg font-semibold">Hardware + SaaS (Long-term OpEx)</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
            <li>Hardware provided with SaaS subscription contracts.</li>
            <li>Ideal for multi-site deployments and distributor operations.</li>
            <li>Lifecycle upgrades and managed services enabled.</li>
          </ul>
          <div className="text-xs text-gray-500">
            SaaS emphasis supports scalability, updates and long-term partnership models.
          </div>
        </div>
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-lg font-semibold">Distribution</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          International deliveries are designed for distributor execution, with distribution logistics supported
          from Turkey and/or a London-centered depot strategy.
        </p>
      </section>
    </div>
  );
}
