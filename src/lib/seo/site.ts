export const SITE = {
  name: "Prolupus",
  legalName: "Prolupus",
  // Prod domain (env yoksa burası devreye girer)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prolupus.com.tr",
  // Ana dil stratejisi: TR odaklı büyüme için "tr" öneririm
  defaultLocale: "tr",
  locales: ["tr", "en", "de", "fr", "ru", "ar"] as const,
  contactEmail: "info@prolupus.com.tr",
} as const;

export type Locale = typeof SITE.locales[number];

export function isLocale(v: string): v is Locale {
  return (SITE.locales as readonly string[]).includes(v);
}

export function absUrl(path: string) {
  const base = SITE.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export function localeUrl(locale: string, pathname: string) {
  const p = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return absUrl(`/${locale}${p === "/" ? "" : p}`);
}
