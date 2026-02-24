export function datasetSchema({
  name,
  description,
  url,
  keywords,
  dateModified,
}: {
  name: string;
  description: string;
  url: string;
  keywords?: string[];
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name,
    description,
    url,
    keywords: (keywords ?? []).join(", "),
    dateModified: dateModified ?? undefined,
    publisher: {
      "@type": "Organization",
      name: "Prolupus",
    },
    creator: {
      "@type": "Organization",
      name: "Prolupus",
    },
  };
}
