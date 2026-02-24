import Link from "next/link";
import { getTerm } from "@/lib/content/glossary";
import { labels } from "@/lib/i18n/labels";

export default function ReferencedTerms({
  locale,
  slugs,
}: {
  locale: string;
  slugs: string[];
}) {
  const t = labels(locale);
  const terms = slugs
    .map((s) => getTerm(s))
    .filter((x): x is NonNullable<ReturnType<typeof getTerm>> => Boolean(x))
    .slice(0, 12);

  if (!terms.length) return null;

  const referencedTermsLabel =
    typeof t.referencedTerms === "string" ? t.referencedTerms : "Referenced Terms";

  return (
    <section className="mt-14 border-t border-white/10 pt-8">
      <h3 className="text-xl font-semibold mb-4">{referencedTermsLabel}</h3>
      <div className="flex flex-wrap gap-2">
        {terms.map((x) => (
          <Link
            key={x.slug}
            href={`/${locale}/glossary/${x.slug}`}
            className="px-3 py-1 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-sm"
          >
            {x.term}
          </Link>
        ))}
      </div>
    </section>
  );
}
