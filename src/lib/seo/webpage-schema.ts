export function webPageSchema({
  title,
  description,
  url,
  dateModified,
  speakableSelectors,
}: {
  title: string;
  description: string;
  url: string;
  dateModified?: string;
  // Speakable: opsiyonel
  speakableSelectors?: string[];
}) {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    dateModified: dateModified ?? undefined,
    publisher: { "@type": "Organization", name: "Prolupus" },
  };

  if (speakableSelectors?.length) {
    base.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    };
  }

  return base;
}
