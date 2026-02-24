import Link from "next/link";
import type { GlossaryTerm } from "@/lib/content/glossary";
import { labels } from "@/lib/i18n/labels";

export default function RelatedTerms({
  locale,
  terms,
}: {
  locale: string;
  terms: GlossaryTerm[];
}) {
  const t = labels(locale);
  if (!terms.length) return null;

  return (
    <section className="mt-14 border-t border-white/10 pt-8">
      <h3 className="text-xl font-semibold mb-4">
        {t.related}
      </h3>
      <ul className="grid md:grid-cols-2 gap-4">
        {terms.map((x) => (
          <li key={x.slug} className="card">
            <Link href={`/${locale}/glossary/${x.slug}`} className="block">
              <div className="font-semibold">{x.term}</div>
              <div className="text-sm opacity-80 mt-2">{x.short}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
