import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };

const FAQ_ITEMS: Array<{ q: string; a: string }> = [
  {
    q: "What does Prolupus focus on?",
    a: "Evidence-grade radio recording architecture, integrity validation workflows, and documentation-first technical positioning for audit-ready deployments.",
  },
  {
    q: "How do you approach integrity and verification?",
    a: "We prefer deterministic pipelines, verifiable exports, and controlled disclosure for sensitive implementation details, supported by validation workflows and documentation clusters.",
  },
  {
    q: "Do you support integrations?",
    a: "Yes. The platform is designed for integration readiness across dispatch ecosystems and enterprise environments, with clear rollout patterns.",
  },
  {
    q: "What about compliance and governance?",
    a: "We provide compliance references, data governance guidance, and a disclosure posture designed for enterprise qualification and partner enablement.",
  },
];
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/faq",
    title: "FAQ | Prolupus",
    description:
      "Frequently asked questions about Prolupus: integrity, verification, integrations, compliance and documentation-first engineering posture.",
  });
}

export default async function FaqPage({ params }: { params: Promise<Params> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const url = `${SITE.url}/${locale}/faq`;

  const bc = breadcrumbSchema([{ name: "FAQ", url }]);
  const faqLd = faqSchema(FAQ_ITEMS.map((x) => ({ question: x.q, answer: x.a })));

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={faqLd} />

      <header className="space-y-3">
        <div className="text-xs text-gray-500">Support</div>
        <h1 className="text-3xl font-bold">FAQ</h1>
        <p className="text-gray-600">
          This FAQ is structured for organic growth: clear questions, concise answers and schema markup for richer
          search visibility.
        </p>
      </header>

      <section className="space-y-6">
        {FAQ_ITEMS.map((x) => (
          <div key={x.q} className="border rounded-2xl p-6 space-y-2">
            <h2 className="font-semibold">{x.q}</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{x.a}</p>
          </div>
        ))}
      </section>

      <div className="text-xs text-gray-500">
        Some implementation details may be disclosed under controlled access for qualified partners.
      </div>
    </div>
  );
}
