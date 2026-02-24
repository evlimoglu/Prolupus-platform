import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, techArticleSchema } from "@/lib/seo/structured-data";
import { getAppNotes } from "@/lib/content/app-notes";

type Params = { locale: string };
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = params;
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/app-notes",
    title: "App Notes | Engineering Notes | Prolupus",
    description:
      "Engineering notes for radio recording systems: design tradeoffs, deployment patterns, validation workflows and operational constraints.",
  });
}

export default async function AppNotesIndex({ params }: { params: Params }) {
  const resolved = params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  const notes = getAppNotes();
  const url = `${SITE.url.replace(/\/$/, "")}/${locale}/app-notes`;

  const bc = breadcrumbSchema([{ name: "App Notes", url }]);
  const tech = techArticleSchema({
    title: "App Notes",
    description:
      "Engineering notes for radio recording systems: design tradeoffs, deployment patterns, validation workflows and operational constraints.",
    url,
    keywords: ["radio recording", "voice logging", "engineering", "compliance", "verification"],
  });

  return (
    <div className="space-y-10 max-w-3xl">
      <JsonLd data={bc} />
      <JsonLd data={tech} />

      <header className="space-y-3">
        <div className="text-xs text-gray-500">Engineering</div>
        <h1 className="text-3xl font-bold">App Notes</h1>
        <p className="text-gray-600">
          Short engineering notes that document architecture decisions, constraints, and verification posture—written for
          technical evaluators.
        </p>
      </header>

      {notes.length ? (
        <div className="space-y-4">
          {notes.map((n) => (
            <Link
              key={n.slug}
              href={`/${locale}/app-notes/${n.slug}`}
              className="block p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
            >
              <div className="font-semibold">{n.title}</div>
              {n.description ? <div className="text-sm text-gray-600 mt-1">{n.description}</div> : null}
              {Array.isArray(n.keywords) && n.keywords.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {n.keywords.slice(0, 6).map((k) => (
                    <span key={k} className="text-xs px-2 py-1 rounded-full border border-white/10 text-gray-300">
                      {k}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-white/10 text-gray-400">
          No published notes yet.
        </div>
      )}
    </div>
  );
}
