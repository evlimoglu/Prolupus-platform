import Link from "next/link";
import { SITE, type Locale } from "@/lib/seo/site";
import { labels } from "@/lib/i18n/labels";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="text-sm opacity-90 hover:opacity-100 hover:underline underline-offset-4"
    >
      {children}
    </Link>
  );
}

export default function LocaleShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = labels(locale);

  // Hub sayfalar: site-geneli internal linking için (SEO)
  const links = [
    { label: String(t.platforms ?? "Platforms"), href: `/${locale}/platforms` },
    { label: String(t.markets ?? "Markets"), href: `/${locale}/markets` },
    { label: String(t.resources ?? "Resources"), href: `/${locale}/resources` },
    { label: String(t.documentation ?? "Documentation"), href: `/${locale}/documentation` },
    { label: String(t.partners ?? "Partners"), href: `/${locale}/partners` },
    { label: String(t.security ?? "Security"), href: `/${locale}/security/disclosure-policy` },
    { label: String(t.faq ?? "FAQ"), href: `/${locale}/faq` },
  ];

  // Minimal JSON-LD (sitewide)
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName ?? SITE.name,
    url: SITE.url,
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SITE.contactEmail,
        contactType: "customer support",
      },
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: locale,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-950">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Link href={`/${locale}`} prefetch={false} className="font-semibold tracking-tight">
            {SITE.name}
          </Link>

          <nav className="hidden md:flex items-center gap-5">
            {links.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/commercial`}
              prefetch={false}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            >
              {String(t.requestDemo ?? "Request demo")}
            </Link>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap gap-x-4 gap-y-2">
            {links.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      {/* Sitewide JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-10">{children}</main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-semibold">{SITE.name}</div>
            <div className="mt-3 text-sm opacity-80">{String(t.tagline ?? "Evidence-grade communication platforms.")}</div>
            <div className="mt-3 text-sm opacity-80">
              Contact:{" "}
              <a className="underline underline-offset-4" href={`mailto:${SITE.contactEmail}`}>
                {SITE.contactEmail}
              </a>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold opacity-90">{String(t.footerExplore ?? "Explore")}</div>
            <div className="mt-3 grid gap-2">
              {links.map((l) => (
                <NavLink key={l.href} href={l.href}>
                  {l.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold opacity-90">{String(t.footerLegal ?? "Legal")}</div>
            <div className="mt-3 grid gap-2">
              <NavLink href={`/${locale}/security/disclosure-policy`}>{String(t.disclosurePolicy ?? "Disclosure policy")}</NavLink>
              <NavLink href={`/${locale}/compliance`}>{String(t.compliance ?? "Compliance")}</NavLink>
            </div>
            <div className="mt-6 text-xs opacity-60">
              © {new Date().getFullYear()} {SITE.legalName ?? SITE.name}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
