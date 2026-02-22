import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPlatform, getPlatformModel } from "@/lib/content/platforms";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/structured-data";

export function generateMetadata({
  params,
}: {
  params: { locale: string; platform: string; model: string };
}): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  const p = getPlatform(params.platform);
  const m = getPlatformModel(params.platform, params.model);
  if (!p || !m) return {};
  return buildMetadata({
    locale,
    pathname: `/platforms/${p.id}/models/${m.slug}`,
    title: `${m.code} | ${p.name}`,
    description: m.description,
  });
}

export default function PlatformModelPage({
  params,
}: {
  params: { locale: string; platform: string; model: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;
  const p = getPlatform(params.platform);
  const m = getPlatformModel(params.platform, params.model);
  if (!p || !m) return notFound();

  const url = `${SITE.baseUrl}/${locale}/platforms/${p.id}/models/${m.slug}`;

  const breadcrumb = breadcrumbSchema([
    { name: "Platforms", url: `${SITE.baseUrl}/${locale}/platforms` },
    { name: p.name, url: `${SITE.baseUrl}/${locale}/platforms/${p.id}` },
    { name: m.code, url },
  ]);

  const faq = faqSchema([
    {
      question: "Does the system use protocol-independent timestamping?",
      answer:
        "Yes. Timestamping is engineered at system level and synchronized via GPS, NTP and PTP references, independent of transport protocols.",
    },
    {
      question: "Is each recording cryptographically protected?",
      answer:
        "Each recording carries an independent SHA-256 hash and remains time ordered for controlled verification workflows.",
    },
    {
      question: "Can exported files be verified?",
      answer:
        "Exports (WAV + JSON/XML metadata) can be verified via authorized REST-based validation endpoints.",
    },
  ]);

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />

      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl font-bold">{m.code}</h1>
        <p className="text-gray-600">{m.title}</p>
      </header>

      <section className="border rounded-2xl p-7 space-y-4">
        <div className="text-sm text-gray-700">{m.description}</div>

        <h2 className="text-lg font-semibold pt-4">Reference Characteristics</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          {m.highlights.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
        <div className="space-y-4 text-sm text-gray-700">
          <div>
            <strong>Does the system use protocol-independent timestamping?</strong>
            <p>Yes. Timestamping is engineered at system level via GPS, NTP and PTP.</p>
          </div>
          <div>
            <strong>Is each recording cryptographically protected?</strong>
            <p>Each recording carries an independent SHA-256 hash.</p>
          </div>
          <div>
            <strong>Can exported files be verified?</strong>
            <p>Exports can be verified under authorized REST validation workflow.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
