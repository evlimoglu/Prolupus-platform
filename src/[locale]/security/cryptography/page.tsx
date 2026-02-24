import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/security/cryptography",
    title: "Cryptography Posture | Prolupus",
    description:
      "Public cryptography posture: AES-256 per-session key, TLS/SSL transport security, E2E encryption (deployment dependent), key escrow capability.",
  });
}

export default async function Crypto({ params }: { params: Promise<{  locale: string  }> }) {
  const resolved = await params;

  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const url = `${SITE.url}/${locale}/security/cryptography`;

  const bc = breadcrumbSchema([
    { name: "Security", url: `${SITE.url}/${locale}/security/disclosure-policy` },
    { name: "Cryptography", url },
  ]);

  const tech = techArticleSchema({
    title: "Cryptography Posture",
    description: "Public cryptography posture references for audit planning and qualification.",
    url,
    keywords: ["AES-256", "TLS", "E2E encryption", "key escrow", "security posture"],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={tech} />

      <h1 className="text-3xl font-bold">Cryptography Posture</h1>
      <p className="text-gray-600">
        Public references suitable for audit planning. Detailed implementation is disclosed under controlled access.
      </p>

      <div className="border rounded-2xl p-7 space-y-4 text-sm text-gray-700">
        <ul className="list-disc pl-5 space-y-2">
          <li>AES-256 encryption (per-session key)</li>
          <li>TLS/SSL 256-bit transport security</li>
          <li>E2E encryption supported (deployment dependent)</li>
          <li>Key escrow capability (policy dependent)</li>
        </ul>
      </div>
    </div>
  );
}
