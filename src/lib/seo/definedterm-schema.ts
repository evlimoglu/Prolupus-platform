export function definedTermSetSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name,
    description,
    url,
    publisher: {
      "@type": "Organization",
      name: "Prolupus",
    },
  };
}

export function definedTermSchema({
  term,
  description,
  url,
  inDefinedTermSetUrl,
}: {
  term: string;
  description: string;
  url: string;
  inDefinedTermSetUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term,
    description,
    url,
    inDefinedTermSet: inDefinedTermSetUrl,
  };
}
