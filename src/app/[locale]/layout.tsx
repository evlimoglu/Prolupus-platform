import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

const NAV = [
  { href: "/platforms", label: "Platforms" },
  { href: "/engineering/distributed-integrity", label: "Architecture" },
  { href: "/engineering/time-integrity", label: "Time Integrity" },
  { href: "/commercial", label: "Commercial" },
  { href: "/resources", label: "Resources" },
];

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  const locale = (isLocale(rawLocale) ? rawLocale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/",
    title: "Prolupus | Engineering Distributed Communication Platforms",
    description:
      "Distributed, evidence-grade communication infrastructures with protocol-independent timestamping and per-record cryptographic integrity.",
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { locale: rawLocale } = await params;

  const locale = isLocale(rawLocale) ? rawLocale : SITE.defaultLocale;

  const year = 2026;

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="min-h-screen">
      <header className="border-b px-8 py-6 flex items-center justify-between">
        <a href={`/${locale}`} className="font-semibold text-lg tracking-wide">
          PROLUPUS
        </a>

        <nav className="space-x-6 text-sm">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={`/${locale}${item.href}`}
              className="hover:opacity-70"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="px-8 py-16 max-w-6xl mx-auto">{children}</main>

      <footer className="border-t mt-24 py-10 text-sm text-gray-600 px-8">
        © {year} Prolupus. All rights reserved.
      </footer>
    </div>
  );
}