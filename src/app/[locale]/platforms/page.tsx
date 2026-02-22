import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { PLATFORMS } from "@/lib/content/platforms";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/platforms",
    title: "Platforms | Prolupus",
    description: "Engineering platform portfolio. Model codes act as authority anchors.",
  });
}

export default function PlatformsIndex({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl font-bold">Platforms</h1>
        <p className="text-gray-600">
          Platforms are presented as engineering references. Model codes are used as reputation anchors.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-10">
        {PLATFORMS.map((p) => (
          <a key={p.id} href={`/${locale}/platforms/${p.id}`} className="border rounded-2xl p-7 hover:bg-gray-50">
            <div className="text-xs text-gray-500">{p.subtitle}</div>
            <div className="text-lg font-semibold mt-1">{p.name}</div>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">{p.description}</p>
            <div className="text-xs text-gray-500 mt-6">{p.models.length} reference items</div>
          </a>
        ))}
      </section>
    </div>
  );
}
