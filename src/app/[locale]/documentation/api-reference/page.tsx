import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/documentation/api-reference",
    title: "API Reference | Prolupus",
    description: "API reference overview and integration notes.",
  });
}

export default async function ApiReferencePage({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">API Reference</h1>
        <p className="opacity-80">Integration-oriented API reference overview.</p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Surface", value: "HTTP/REST", note: "Versioned endpoints recommended" },
          { key: "Auth", value: "Token-based", note: "Rotate keys, log access" },
          { key: "Time", value: "Evidence-grade timestamps", note: "PTP/NTP alignment recommended" },
        ]}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Quick notes</h2>
        <ul className="list-disc pl-5 space-y-2 opacity-90">
          <li>Use idempotency keys for export/verification workflows where applicable.</li>
          <li>Prefer explicit pagination and stable sort keys for audit-friendly retrieval.</li>
          <li>Document error codes and correlation IDs for incident response.</li>
        </ul>
      </section>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
