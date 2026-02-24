import Link from "next/link";
import type { GlossaryTerm } from "@/lib/content/glossary";
import { labels } from "@/lib/i18n/labels";

export default function ContextTerms({
  locale,
  terms,
  title,
}: {
  locale: string;
  terms: GlossaryTerm[];
  title?: string;
}) {
  const t = labels(locale);
  if (!terms.length) return null;

  return (
    <section className="mt-14 border-t border-white/10 pt-8">
      <h3 className="text-xl font-semibold mb-4">{title ?? t.technicalSummary}</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {terms.map((x) => (
          <Link
            key={x.slug}
            href={`/${locale}/glossary/${x.slug}`}
            className="card hover:bg-white/10 transition-colors"
          >
            <div className="font-semibold">{x.term}</div>
            <div className="text-sm opacity-80 mt-2">{x.short}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
