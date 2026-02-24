import type { Metadata } from "next";
import Link from "next/link";
import { MARKETS } from "@/lib/markets/config";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
          params: Promise<{ locale: string }>;
        }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/markets",
    title: "Markets | Prolupus",
    description: "Market-specific positioning for evidence-grade communication and recording integrity systems.",
  });
}

export default async function MarketsIndex({
  params,
}: {
          params: Promise<{ locale: string }>;
        }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  return (
    <div className="space-y-10">
      <header className="space-y-2 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">International Markets</h1>
        <p className="opacity-80">
          Verticalized landing pages designed to rank and convert with proof-oriented positioning.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {MARKETS.map((m) => (
          <Link
            key={m.code}
            href={`/${locale}/markets/${m.code}`}
            className="card hover:bg-white/10 transition-colors"
          >
            <div className="text-xs opacity-60">{m.region}</div>
            <div className="text-lg font-semibold mt-2">{m.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
