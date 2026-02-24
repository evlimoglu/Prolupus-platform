import { SITE, isLocale } from "@/lib/seo/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import { technicalArticleSchema } from "@/lib/seo/technical-schema";

type Params = { locale: string };


export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/whitepaper/radio-recording-architecture`;

  const schema = technicalArticleSchema({
    title: "Whitepaper: Evidence-Grade Radio Recording Architecture",
    description:
      "Engineering whitepaper outlining acquisition, synchronization, integrity validation and export verification for radio communication recording systems.",
    url,
    keywords: [
      "radio recording architecture",
      "voice logger",
      "evidence-grade recording",
      "timestamp validation",
      "audit trail",
      "multi-site logging",
    ],
  });

  return (
    <div className="space-y-12 max-w-4xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: `${base}/${locale}` },
          { name: "Whitepaper", url: `${base}/${locale}/whitepaper/radio-recording-architecture` },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          Whitepaper: Evidence-Grade Radio Recording Architecture
        </h1>
        <p className="opacity-80">
          A technical overview of capture topologies, time-reference alignment, integrity validation,
          and controlled export workflows.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">What this covers</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Acquisition models (RF capture vs IP gateway)</li>
          <li>Time synchronization references (GPS/NTP/PTP)</li>
          <li>Multi-channel scaling patterns</li>
          <li>Integrity validation & audit trail design</li>
          <li>Export verification and controlled disclosure</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Download</h2>
        <p className="opacity-80">
          PDF distribution is typically controlled. If you require the document for evaluation or integration planning,
          request access through the appropriate channel.
        </p>
      </section>

      <RelatedLinks locale={locale} pageKey="whitepaper/radio-recording-architecture" />
    </div>
  );
}
