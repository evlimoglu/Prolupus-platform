import AutoGlossaryLinks from "@/components/AutoGlossaryLinks";

export default function ProseRenderer({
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

  return (
    <article className="prose prose-invert max-w-none">
      {paragraphs.map((p, i) => (
        <p key={i}>
          <AutoGlossaryLinks
            locale={locale}
            text={p}
            maxLinksPerBlock={maxLinksPerParagraph}
            budget={budget}
          />
        </p>
      ))}
    </article>
  );
}
