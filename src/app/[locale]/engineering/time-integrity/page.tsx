import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);

  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/engineering/time-integrity",
    title: "Time Integrity | Prolupus Engineering",
    description:
      "Protocol-independent timestamping synchronized via GPS, NTP and PTP with ≤13 ms drift tolerance.",
  });
}

export default async function TimeIntegrity() {
  return (
    <div className="space-y-14">
      <header className="space-y-3 max-w-3xl">
        <div className="text-xs text-gray-500">Engineering</div>
        <h1 className="text-3xl font-bold">Time Integrity</h1>
        <p className="text-gray-600">
          Timestamping must remain independent of transport protocols. Time is treated as
          a system reference (GPS/NTP/PTP) to maintain correlation across heterogeneous inputs.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Reference</div>
          <div className="text-lg font-semibold mt-1">GPS / NTP / PTP</div>
          <div className="text-sm text-gray-600 mt-2">External GPS antenna supported.</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Tolerance</div>
          <div className="text-lg font-semibold mt-1">≤13 ms drift</div>
          <div className="text-sm text-gray-600 mt-2">Operational target under sync.</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Independence</div>
          <div className="text-lg font-semibold mt-1">Protocol-agnostic</div>
          <div className="text-sm text-gray-600 mt-2">SIP / P25 / TETRA / DMR / Analog.</div>
        </div>
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-xl font-semibold">Export & Audit</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>Exports: WAV + JSON/XML metadata.</li>
          <li>Timestamp ordering remains verifiable post-export under authorization.</li>
          <li>Designed to support audit-ready correlation and replay workflows.</li>
        </ul>
      </section>
    </div>
  );
}
