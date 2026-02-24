import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Promise<{  locale: string  }> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);

  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/security/disclosure-policy",
    title: "Controlled Disclosure Policy | Prolupus",
    description:
      "Why certain sensitive technical implementation details are not publicly disclosed in distributed evidence-grade systems.",
  });
}

export default async function DisclosurePolicy() {
  return (
    <div className="space-y-12 max-w-3xl">
      <h1 className="text-3xl font-bold">Controlled Disclosure Policy</h1>

      <p className="text-gray-600">
        Evidence-grade communication systems require a balance between transparency and security.
      </p>

      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <p>
          While high-level architectural principles are documented publicly,
          certain cryptographic implementations, validation workflows and replication logic details
          are disclosed only under controlled access.
        </p>
        <p>
          This approach prevents exploitation while maintaining auditability for authorized entities.
        </p>
        <p>
          Detailed documentation can be shared within compliance and distributor qualification processes.
        </p>
      </div>
    </div>
  );
}
