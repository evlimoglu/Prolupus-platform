import { SITE, absUrl, localeUrl } from "./site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    url: SITE.url,
    email: SITE.contactEmail,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url.replace(/\/$/, "")}/en/resources?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(locale: string, items: Array<{ name: string; path: string }>) {
  // items: [{name:"Platforms", path:"/platforms"}]  (locale'siz path)
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: localeUrl(locale, it.path),
    })),
  };
}

export function techArticleJsonLd(args: {
  locale: string;
  path: string; // locale'siz
  headline: string;
  description: string;
  datePublished?: string; // ISO
  dateModified?: string; // ISO
}) {
  const url = localeUrl(args.locale, args.path);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: args.headline,
    description: args.description,
    url,
    publisher: {
      "@type": "Organization",
      name: SITE.legalName,
      url: SITE.url,
    },
    mainEntityOfPage: url,
    datePublished: args.datePublished,
    dateModified: args.dateModified ?? args.datePublished,
  };
}
