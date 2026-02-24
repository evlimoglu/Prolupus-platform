import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/documentation",
    title: "Documentation | Prolupus",
    description: "Documentation hub: architecture, deployment models, compliance and API reference.",
  });
}

export default async function DocumentationHub({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const items = [
    {
      title: "Architecture",
      description: "Edge collectors, core indexing and export verification overview.",
      href: `/${locale}/documentation/architecture`,
    },
    {
      title: "Deployment Models",
      description: "On-prem, hybrid and distributed deployments.",
      href: `/${locale}/documentation/deployment-models`,
    },
    {
      title: "Compliance Reference",
      description: "Integrity, auditability, retention and operational checklist.",
      href: `/${locale}/documentation/compliance-reference`,
    },
    {
      title: "Integrity Model",
      description: "Chain-of-custody, hashing and export validation principles.",
      href: `/${locale}/documentation/integrity-model`,
    },
    {
      title: "API Reference",
      description: "Integration-oriented API notes.",
      href: `/${locale}/documentation/api-reference`,
    },
  ];

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.documentation}</h1>
        <p className="opacity-80">
          Architecture and operational documentation for evidence-grade recording, search and verification.
        </p>
      </header>

      <ul className="space-y-4">
        {items.map((x) => (
          <li key={x.href} className="rounded-xl border border-white/10 p-4 hover:border-white/20 transition">
            <Link href={x.href} className="block space-y-1">
              <div className="text-lg font-medium">{x.title}</div>
              <div className="text-sm opacity-80">{x.description}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
