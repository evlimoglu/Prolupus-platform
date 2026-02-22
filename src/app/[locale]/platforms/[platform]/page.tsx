import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPlatform } from "@/lib/content/platforms";

export function generateMetadata({
  params,
}: {
  params: { locale: string; platform: string };
}): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  const p = getPlatform(params.platform);
  if (!p) return {};
  return buildMetadata({
    locale,
    pathname: `/platforms/${p.id}`,
    title: `${p.name} | Prolupus`,
    description: p.description,
  });
}

export default function PlatformPage({
  params,
}: {
  params: { locale: string; platform: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;
  const p = getPlatform(params.platform);
  if (!p) return notFound();

  return (
    <div className="space-y-14">
      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Platform</div>
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <p className="text-gray-600">{p.subtitle}</p>
        <p className="text-gray-600">{p.description}</p>
        {p.anchors?.length ? (
          <div className="flex flex-wrap gap-2 pt-2">
            {p.anchors.map((a) => (
              <span key={a} className="text-xs border rounded-full px-3 py-1 text-gray-700">
                {a}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Reference Items</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {p.models.map((m) => (
            <a
              key={m.slug}
              href={`/${locale}/platforms/${p.id}/models/${m.slug}`}
              className="border rounded-2xl p-6 hover:bg-gray-50"
            >
              <div className="text-xs text-gray-500">Model / Module</div>
              <div className="text-lg font-semibold mt-1">{m.code}</div>
              <div className="text-sm text-gray-600 mt-2">{m.title}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
