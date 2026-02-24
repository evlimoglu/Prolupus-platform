import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAuthorityByType } from "@/lib/content/authority";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/changelog",
    title: "Changelog | Prolupus",
    description: "Product and platform changelog updates.",
  });
}

export default async function ChangelogIndex({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const items = getAuthorityByType("changelog")
    .slice()
    .sort((a, b) => (b.lastModified ?? "").localeCompare(a.lastModified ?? ""));

  return (
    <div className={`space-y-8 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.changelog}</h1>
        <p className="opacity-80">Release notes and platform updates.</p>
      </header>

      <ul className="space-y-4">
        {items.map((x) => (
          <li key={x.slug} className="rounded-xl border border-white/10 p-4 hover:border-white/20 transition">
            <Link href={`/${locale}/changelog/${x.slug}`} className="block space-y-1">
              <div className="text-lg font-medium">{x.title}</div>
              <div className="text-sm opacity-75">{x.description}</div>
              {x.lastModified ? <div className="text-xs opacity-60">{x.lastModified}</div> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
