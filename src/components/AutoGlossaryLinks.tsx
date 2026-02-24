import Link from "next/link";
import React from "react";
import { GLOSSARY_LINK_TERMS } from "@/lib/content/glossary-linking";

type Match = { start: number; end: number; slug: string };

function collectMatches(text: string) {
  const matches: Match[] = [];

  for (const term of GLOSSARY_LINK_TERMS) {
    const re = new RegExp(term.pattern, "gi");
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      matches.push({ start: m.index, end: m.index + m[0].length, slug: term.slug });
      if (matches.length > 60) break;
    }
    if (matches.length > 60) break;
  }
  return matches;
}

function pickNonOverlapping(matches: Match[], limit: number) {
  if (!matches.length) return [];
  matches.sort((a, b) => a.start - b.start || b.end - a.end);

  const accepted: Match[] = [];
  for (const m of matches) {
    if (accepted.length >= limit) break;
    const overlaps = accepted.some((x) => !(m.end <= x.start || m.start >= x.end));
    if (!overlaps) accepted.push(m);
  }
  accepted.sort((a, b) => a.start - b.start);
  return accepted;
}

function hrefFor(locale: string, slug: string) {
  return `/${locale}/glossary/${slug}`;
}

export default function AutoGlossaryLinks({
  locale,
  text,
  maxLinksPerBlock = 2,
  budget,
  collector,
}: {
  locale: string;
  text: string;
  maxLinksPerBlock?: number;
  /**
   * Optional budget controller to limit total glossary links per page.
   * Pass consume(count) from the parent instead of mutating props.
   */
  budget?: { remaining: number; consume?: (count: number) => void };
  /**
   * Optional collector to track which slugs were linked.
   * Pass onUse(slugs) from the parent instead of mutating props.
   */
  collector?: { onUse?: (slugs: string[]) => void };
}) {
  if (!text) return null;

  const pageRemaining = typeof budget?.remaining === "number" ? budget.remaining : maxLinksPerBlock;
  const effectiveLimit = Math.max(0, Math.min(maxLinksPerBlock, pageRemaining));
  if (effectiveLimit <= 0) return <>{text}</>;

  const matches = collectMatches(text);
  if (!matches.length) return <>{text}</>;

  const accepted = pickNonOverlapping(matches, effectiveLimit);
  if (!accepted.length) return <>{text}</>;

  budget?.consume?.(accepted.length);
  collector?.onUse?.(accepted.map((m) => m.slug));

  const out: React.ReactNode[] = [];
  let cursor = 0;

  for (const m of accepted) {
    if (m.start > cursor) out.push(text.slice(cursor, m.start));

    out.push(
      <Link
        key={`${m.slug}-${m.start}`}
        href={hrefFor(locale, m.slug)}
        className="underline underline-offset-4 decoration-white/30 hover:decoration-white/70"
      >
        {text.slice(m.start, m.end)}
      </Link>
    );

    cursor = m.end;
  }

  if (cursor < text.length) out.push(text.slice(cursor));
  return <>{out}</>;
}
