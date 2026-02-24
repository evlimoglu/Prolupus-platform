import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";
import { getAppNote, getAppNotes } from "@/lib/content/app-notes";
import ReferencedTerms from "@/components/ReferencedTerms";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return getAppNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = params;
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  const note = getAppNote(resolved.slug);
  const title = note?.title ? `${note.title} | App Notes | Prolupus` : "App Notes | Prolupus";
  const description =
    note?.description ??
    "Engineering notes for radio recording systems: design rationale, constraints, and implementation-level tradeoffs.";

  return buildMetadata({
    locale,
    pathname: `/app-notes/${resolved.slug}`,
    title,
    description,
  });
}

export default async function AppNoteSlug({ params }: { params: Params }) {
  const resolved = params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const note = getAppNote(resolved.slug);
  if (!note) {
    // Let Next render not-found
    return null;
  }

  const url = `${SITE.url.replace(/\/$/, "")}/${locale}/app-notes/${note.slug}`;

  const bc = breadcrumbSchema([
    { name: "App Notes", url: `${SITE.url.replace(/\/$/, "")}/${locale}/app-notes` },
    { name: note.title, url },
  ]);

  const tech = techArticleSchema({
    title: note.title,
    description: note.description ?? "Engineering note.",
    url,
    keywords: note.keywords ?? ["radio recording", "voice logging", "engineering"],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={tech} />

      <header className="space-y-3">
        <div className="text-xs text-gray-500">App Notes</div>
        <h1 className="text-3xl font-bold">{note.title}</h1>
        {note.description ? <p className="text-gray-600">{note.description}</p> : null}
      </header>

      <article className="prose prose-invert max-w-none">
        {typeof note.content === "function" ? note.content() : note.content}
      </article>

      {Array.isArray(note.referencedTerms) && note.referencedTerms.length ? (
        <ReferencedTerms locale={locale} slugs={note.referencedTerms} />
      ) : null}
    </div>
  );
}
