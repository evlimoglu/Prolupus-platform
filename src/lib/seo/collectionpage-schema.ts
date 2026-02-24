export function collectionPageSchema({
  title,
  description,
  url,
  keywords,
  dateModified,
}: {
  title: string;
  description: string;
  url: string;
  keywords?: string[];
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    keywords: (keywords ?? []).join(", "),
    dateModified: dateModified ?? undefined,
    isPartOf: {
      "@type": "WebSite",
      name: "Prolupus",
    },
    publisher: {
      "@type": "Organization",
      name: "Prolupus",
    },
  };
}
