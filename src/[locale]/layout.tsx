import React from "react";
import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import LocaleShell from "@/components/LocaleShell";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { locale: string } | Promise<{ locale: string }>;
}): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const rawLocale = resolved?.locale ?? SITE.defaultLocale;
  const locale = isLocale(rawLocale) ? (rawLocale as Locale) : SITE.defaultLocale;

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url;

  return {
    metadataBase: new URL(base),
    alternates: {
      canonical: `${base}/${locale}`,
      languages: Object.fromEntries(SITE.locales.map((l) => [l, `${base}/${l}`])),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string } | Promise<{ locale: string }>;
}) {
  const resolved = await Promise.resolve(params);
  const rawLocale = resolved?.locale ?? SITE.defaultLocale;
  const locale = isLocale(rawLocale) ? (rawLocale as Locale) : SITE.defaultLocale;

  return <LocaleShell locale={locale}>{children}</LocaleShell>;
}
