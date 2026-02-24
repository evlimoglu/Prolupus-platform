import { SITE } from "@/lib/seo/site";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";

export function buildDocSchemas({
  locale,
  pathname,
  title,
  description,
  keywords,
  breadcrumb,
}: {
  locale: string;
  pathname: string; // "/documentation/architecture"
  title: string;
  description: string;
  keywords?: string[];
  breadcrumb: { name: string; url: string }[];
}) {
  const url = `${SITE.url}/${locale}${pathname}`;

  const tech = techArticleSchema({
    title,
    description,
    url,
    keywords,
  });

  const bc = breadcrumbSchema(breadcrumb);

  return { url, tech, bc };
}
