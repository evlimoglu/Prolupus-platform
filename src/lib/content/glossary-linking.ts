export type GlossaryLinkTerm = {
  slug: string;
  label: string;
  // regex metni (case-insensitive)
  pattern: string;
};

// Çok kritik entity’ler: SERP entity coverage
export const GLOSSARY_LINK_TERMS: GlossaryLinkTerm[] = [
  { slug: "vhf", label: "VHF", pattern: "\\bVHF\\b" },
  { slug: "uhf", label: "UHF", pattern: "\\bUHF\\b" },
  { slug: "ptp", label: "PTP", pattern: "\\bPTP\\b" },
  { slug: "ntp", label: "NTP", pattern: "\\bNTP\\b" },
  { slug: "rf-capture", label: "RF capture", pattern: "\\bRF\\s*capture\\b" },
  { slug: "ip-gateway", label: "IP gateway", pattern: "\\bIP\\s*gateway\\b" },
  { slug: "voice-logger", label: "voice logger", pattern: "\\bvoice\\s*logger\\b" },
  { slug: "audit-trail", label: "audit trail", pattern: "\\baudit\\s*trail\\b" },
];

// Tek seferde en fazla N link (over-optimization engeli)
export const MAX_GLOSSARY_LINKS_PER_BLOCK = 4;
