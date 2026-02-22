export const SITE = {
  name: "Prolupus",
  legalName: "Prolupus",
  // Prod'da bunu gerçek domain ile set et:
  // NEXT_PUBLIC_SITE_URL=https://prolupus.com.tr
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  defaultLocale: "en",
  locales: ["en", "tr", "de", "fr", "ru", "ar"] as const,
  // İstersen sonra gerçek adres/telefon ekleriz (şimdilik koymuyoruz).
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
