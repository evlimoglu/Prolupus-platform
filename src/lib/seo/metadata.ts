import type { Metadata } from "next";
import { SITE, localeUrl, type Locale, absUrl } from "./site";

type BuildMetadataInput = {
  locale: Locale;
  pathname: string; // "/platforms" gibi, locale'siz
  title: string;
  description: string;
  noIndex?: boolean;
};

function ogUrl(title: string, description: string, locale: Locale) {
  const u = new URL(absUrl("/api/og"));
  u.searchParams.set("title", title);
  u.searchParams.set("desc", description);
  u.searchParams.set("tag", "PROLUPUS");
  u.searchParams.set("locale", locale);
  return u.toString();
}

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

  // hreflang x-default (default locale canonical)
  languages["x-default"] = localeUrl(SITE.defaultLocale, pathname);

  const ogImage = ogUrl(title, description, locale);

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
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
