import Link from "next/link";
import { RELATED_GRAPH } from "@/lib/seo/related";
import { labels } from "@/lib/i18n/labels";

export default function RelatedLinks({
  locale,
  pageKey,
}: {
  locale: string;
  pageKey: string;
}) {
  const t = labels(locale);
  const links = RELATED_GRAPH[pageKey] ?? [];
  if (!links.length) return null;

  return (
    <section className="mt-16 border-t border-white/10 pt-8">
      <h3 className="text-xl font-semibold mb-4">{t.related}</h3>
      <ul className="space-y-2 text-sm opacity-90">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={`/${locale}${l.href}`}>{l.label}</Link>
            {l.tag ? <span className="opacity-60">{"  "}· {l.tag}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
