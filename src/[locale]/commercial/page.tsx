import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import RelatedLinks from "@/components/RelatedLinks";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/commercial",
    title: "Commercial | Prolupus",
    description: "Commercial overview: procurement, licensing posture and deployment approach.",
  });
}

export default async function CommercialPage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.commercial}</h1>
        <p className="opacity-80">
          Procurement alignment, licensing posture and deployment approach. For detailed offers, contact sales.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Deployment options</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>On-prem / air-gapped deployments</li>
          <li>Hybrid deployments (edge collectors + core indexing)</li>
          <li>Integration support for SIP/VoIP, radio gateways and evidence workflows</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Next steps</h2>
        <div className="rounded-xl border border-white/10 p-4">
          <p className="opacity-90">
            If you need pricing or procurement-ready documentation, use the contact channel.
          </p>
          <div className="mt-3">
            <Link className="underline underline-offset-4" href={`/${locale}/contact`}>
              {t.contact}
            </Link>
          </div>
        </div>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
