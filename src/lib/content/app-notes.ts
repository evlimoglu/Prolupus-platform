import React from "react";
import { getAuthorityByType } from "@/lib/content/authority";

export type AppNote = {
  slug: string;
  title: string;
  description?: string;
  keywords?: string[];
  referencedTerms?: string[];
  content: React.ReactNode | (() => React.ReactNode);
};

// Source app notes from the authority content list to keep the site crawlable
// without introducing a CMS or changing the folder structure.
const NOTES: AppNote[] = getAuthorityByType("app-notes").map((x) => ({
  slug: x.slug,
  title: x.title,
  description: x.description,
  keywords: x.keywords,
  content: () => (
    <>
      {x.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  ),
}));

export function getAppNotes(): AppNote[] {
  return NOTES;
}

export function getAppNote(slug: string): AppNote | undefined {
  return NOTES.find((x) => x.slug === slug);
}
