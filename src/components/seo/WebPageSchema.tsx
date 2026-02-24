import { webPageSchema } from "@/lib/seo/webpage-schema";

export default function WebPageSchema({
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
  speakableSelectors?: string[];
}) {
  const schema = webPageSchema({
    title,
    description,
    url,
    dateModified,
    speakableSelectors,
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
