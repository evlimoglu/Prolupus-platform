import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getDrsItem } from "@/lib/content/drs";

export function generateMetadata({
  params,
}: {
  params: { locale: string; model: string };
}): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  const item = getDrsItem(params.model);
  if (!item) return {};
  return buildMetadata({
    locale,
    pathname: `/platforms/prolupus-drs/models/${item.slug}`,
    title: `${item.code} | PROLUPUS DRS`,
    description: item.description,
  });
}

export default function ModelPage({
  params,
}: {
  params: { locale: string; model: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;
  const item = getDrsItem(params.model);
  if (!item) return notFound();

  return (
    <div className="space-y-12">
      <header className="space-y-3 max-w-3xl">
        <div className="text-xs text-gray-500">
          <a className="underline underline-offset-4" href={`/${locale}/platforms`}>Platforms</a>
          {" / "}
          <a className="underline underline-offset-4" href={`/${locale}/platforms/prolupus-drs`}>PROLUPUS DRS</a>
          {" / "}
          {item.type === "device" ? "Model" : "Module"}
        </div>
        <h1 className="text-3xl font-bold">{item.code}</h1>
        <p className="text-gray-600">{item.title}</p>
      </header>

      <section className="border rounded-2xl p-7 space-y-4">
        <div className="text-sm text-gray-700">{item.description}</div>

        <h2 className="text-lg font-semibold">Reference Characteristics</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          {item.highlights.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div className="text-xs text-gray-500">
          Controlled disclosure: implementation details can be provided under authorized access.
        </div>
      </section>
    </div>
  );
}
