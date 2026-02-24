import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MARKETS } from "@/lib/markets/config";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { breadcrumbSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
          params: Promise<{ locale: string; market: string }>;
        }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  const market = MARKETS.find((m) => m.code === resolved.market);
  if (!market) return {};

  const canonical = `${SITE.url}/${locale}/markets/${market.code}`;

  return {
    title: `Market: ${market.name} | Prolupus`,
    description: `Distributor-led delivery model for ${market.name}. Dual commercial model: perpetual licensing or hardware + SaaS.`,
    alternates: {
      canonical,
    },
  };
}

export default async function MarketPage({
  params,
}: {
          params: Promise<{ locale: string; market: string }>;
        }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const market = MARKETS.find((m) => m.code === resolved.market);
  if (!market) return notFound();

  const canonical = `${SITE.url}/${locale}/markets/${market.code}`;

  const breadcrumb = breadcrumbSchema([
    { name: "Markets", url: `${SITE.url}/${locale}/markets` },
    { name: market.name, url: canonical },
  ]);

  return (
    <div className="space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <header className="space-y-4 max-w-3xl">
        <div className="text-xs text-gray-500">Market</div>
        <h1 className="text-3xl font-bold">{market.name}</h1>
        <p className="text-gray-600">
          Distributor-led delivery model for {market.region}. Engineering authority positioning with dual commercial model.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        {market.priority.map((sector) => (
          <div key={sector} className="border rounded-2xl p-6">
            <div className="text-xs text-gray-500">Priority Sector</div>
            <div className="text-lg font-semibold mt-2">{sector}</div>
          </div>
        ))}
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-lg font-semibold">Distribution Strategy</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>Primary execution via qualified distributor</li>
          <li>Hardware + SaaS model supported</li>
          <li>Compliance alignment before deployment</li>
          <li>Engineering-led qualification workflow</li>
        </ul>
      </section>
    </div>
  );
}
