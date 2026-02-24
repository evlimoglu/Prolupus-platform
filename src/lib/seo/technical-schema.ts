export function technicalArticleSchema({
  title,
  description,
  url,
  keywords,
  dateModified,
}: {
  title: string;
  description: string;
  url: string;
  keywords: string[];
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    keywords: keywords.join(", "),
    mainEntityOfPage: url,
    dateModified: dateModified ?? undefined,
    author: {
      "@type": "Organization",
      name: "Prolupus",
    },
    publisher: {
      "@type": "Organization",
      name: "Prolupus",
    },
  };
}
