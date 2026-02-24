import { faqPageSchema } from "@/lib/seo/faq-schema";

export default function FaqSchema({
  url,
  faqs,
}: {
  url: string;
  faqs: { question: string; answer: string }[];
}) {
  const qa = faqs.map((f) => ({ q: f.question, a: f.answer }));
  const schema = faqPageSchema({ url, qa });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
