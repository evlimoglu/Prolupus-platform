import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/platforms",
    title: "Platforms | Prolupus",
    description: "Engineering platforms and product families designed for evidence-grade integrity and scalability.",
  });
}

export default function PlatformsIndex({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl font-bold">Platforms</h1>
        <p className="text-gray-600">
          Platforms are presented as engineering references (not marketing). Model codes act as authority anchors.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-10">
        <a href={`/${locale}/platforms/prolupus-drs`} className="border rounded-2xl p-7 hover:bg-gray-50">
          <div className="text-xs text-gray-500">Recording Platform</div>
          <div className="text-lg font-semibold mt-1">PROLUPUS DRS</div>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            Distributed radio recording platform with protocol-independent timestamping, per-record integrity and controlled verification.
          </p>
          <div className="text-xs text-gray-500 mt-6">Reference anchor: DRS108</div>
        </a>

        <div className="border rounded-2xl p-7 opacity-70">
          <div className="text-xs text-gray-500">Push-to-Talk Platform</div>
          <div className="text-lg font-semibold mt-1">PLUSQORE</div>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            Mission-critical PTT + dispatch ecosystem (build-out next).
          </p>
        </div>
      </section>
    </div>
  );
}
