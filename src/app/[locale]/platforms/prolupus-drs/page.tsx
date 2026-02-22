import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { DRS_DEVICE_ITEMS, DRS_MODULE_ITEMS } from "@/lib/content/drs";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/platforms/prolupus-drs",
    title: "PROLUPUS DRS | Distributed Radio Recording Platform",
    description:
      "Evidence-grade distributed radio recording platform with protocol-independent timestamping and per-record cryptographic integrity.",
  });
}

export default function ProlupusDrs({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Platform</div>
        <h1 className="text-3xl font-bold">PROLUPUS DRS</h1>
        <p className="text-gray-600">
          Distributed radio recording platform engineered for protocol-independent timestamping,
          per-record SHA-256 integrity and controlled verification workflows.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Time Sync</div>
          <div className="text-lg font-semibold mt-1">GPS / NTP / PTP</div>
          <div className="text-sm text-gray-600 mt-2">≤13 ms drift tolerance</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Integrity</div>
          <div className="text-lg font-semibold mt-1">SHA-256</div>
          <div className="text-sm text-gray-600 mt-2">Per-record hash, time ordered</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Verification</div>
          <div className="text-lg font-semibold mt-1">REST</div>
          <div className="text-sm text-gray-600 mt-2">Authorized third-party validation</div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Devices</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {DRS_DEVICE_ITEMS.map((m) => (
            <a
              key={m.slug}
              href={`/${locale}/platforms/prolupus-drs/models/${m.slug}`}
              className="border rounded-2xl p-6 hover:bg-gray-50"
            >
              <div className="text-xs text-gray-500">Model</div>
              <div className="text-lg font-semibold mt-1">{m.code}</div>
              <div className="text-sm text-gray-600 mt-2">{m.title}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Modules</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {DRS_MODULE_ITEMS.map((m) => (
            <a
              key={m.slug}
              href={`/${locale}/platforms/prolupus-drs/models/${m.slug}`}
              className="border rounded-2xl p-6 hover:bg-gray-50"
            >
              <div className="text-xs text-gray-500">Module</div>
              <div className="text-lg font-semibold mt-1">{m.code}</div>
              <div className="text-sm text-gray-600 mt-2">{m.title}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
