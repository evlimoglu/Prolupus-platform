import type { Metadata } from "next";
import { SITE, localeUrl, type Locale } from "./site";

type BuildMetadataInput = {
  locale: Locale;
  pathname: string; // "/platforms" gibi, locale'siz
  title: string;
  description: string;
  noIndex?: boolean;
};

export function buildMetadata({
  locale,
  pathname,
  title,
  description,
  noIndex,
}: BuildMetadataInput): Metadata {
  const canonical = localeUrl(locale, pathname);

  const languages: Record<string, string> = {};
  for (const l of SITE.locales) {
    languages[l] = localeUrl(l, pathname);
  }

  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: canonical,
    },
  };
}
