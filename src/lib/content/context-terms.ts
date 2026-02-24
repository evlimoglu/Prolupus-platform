import { GLOSSARY } from "@/lib/content/glossary";

const PAGE_KEYWORDS: Record<string, string[]> = {
  "telsiz-kayit-sistemi": ["radio recording", "voice logger", "VHF", "UHF", "IP radio recording", "audit trail", "validation"],
  "sistem-mimarisi": ["system architecture", "multi-channel recording", "validation", "time synchronization", "audit trail"],
  "rf-entegrasyon-vhf-uhf": ["VHF", "UHF", "RF capture", "channel mapping", "time synchronization"],
  "cok-kanalli-kayit-mimarisi": ["multi-channel", "parallel write", "indexing", "retention", "audit trail"],
  "kayit-butunlugu-ve-veri-dogrulama": ["integrity", "validation", "timestamp validation", "audit trail", "controlled export", "NTP", "PTP"],
  "benchmarks": ["benchmarks", "performance", "indexing", "validation", "export verification"],
  "app-notes": ["integration", "IP gateway", "RF capture", "time synchronization", "validation"],
  "changelog": ["time sync", "validation", "export", "audit trail"],
};

function norm(s: string) {
  return s.toLowerCase();
}

export function getContextTerms(pageKey: string, limit = 6) {
  const kw = PAGE_KEYWORDS[pageKey] ?? [];
  if (!kw.length) return [];

  const base = new Set(kw.map(norm));

  const scored = GLOSSARY.map((t) => {
    const overlap = t.keywords.map(norm).filter((x) => base.has(x)).length;

    // yumuşak eşleşme: keyword string'i içeriyor mu
    const soft =
      t.keywords.map(norm).some((k) => kw.map(norm).some((b) => b.includes(k) || k.includes(b))) ? 1 : 0;

    return { t, score: overlap + soft };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.t);
}
