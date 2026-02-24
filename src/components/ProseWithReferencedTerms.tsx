import AutoGlossaryLinks from "@/components/AutoGlossaryLinks";
import ReferencedTerms from "@/components/ReferencedTerms";

export default function ProseWithReferencedTerms({
  locale,
  paragraphs,
  maxLinksPerParagraph = 2,
  maxLinksPerPage = 10,
}: {
  locale: string;
  paragraphs: string[];
  maxLinksPerParagraph?: number;
  maxLinksPerPage?: number;
}) {
  const budget = { remaining: maxLinksPerPage };
  const used = new Set<string>();

  return (
    <>
      <article className="prose prose-invert max-w-none">
        {paragraphs.map((p, i) => (
          <p key={i}>
            <AutoGlossaryLinks
              locale={locale}
              text={p}
              maxLinksPerBlock={maxLinksPerParagraph}
              budget={budget}
              collector={{ onUse: (slugs) => slugs.forEach((slug) => used.add(slug)) }}
            />
          </p>
        ))}
      </article>

      <ReferencedTerms locale={locale} slugs={[...used]} />
    </>
  );
}
