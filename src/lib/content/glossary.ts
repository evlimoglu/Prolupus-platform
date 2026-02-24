export type GlossaryTerm = {
  slug: string;
  term: string;
  short: string;
  detail: string[];
  keywords: string[];
  lastModified: string; // ISO date
};

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: "vhf",
    term: "VHF (Very High Frequency)",
    short: "30–300 MHz band used in two-way radio communications.",
    detail: [
      "VHF is commonly used for mission-critical voice communications where coverage and interference profiles match operational requirements.",
      "Recording architecture typically focuses on acquisition topology, channel mapping and time reference alignment.",
    ],
    keywords: ["VHF", "RF", "two-way radio", "radio recording"],
    lastModified: "2026-02-20",
  },
  {
    slug: "uhf",
    term: "UHF (Ultra High Frequency)",
    short: "300 MHz–3 GHz band used for radios in dense/urban environments.",
    detail: [
      "UHF is often preferred where penetration and urban multipath profiles matter.",
      "Recording design patterns mirror VHF but require careful channelization and labeling in operational contexts.",
    ],
    keywords: ["UHF", "RF capture", "radio voice logger"],
    lastModified: "2026-02-20",
  },
  {
    slug: "rf-capture",
    term: "RF Capture",
    short: "Acquisition of radio audio at RF/IF or baseband path for recording.",
    detail: [
      "RF capture refers to acquiring audio from the RF signal path (or downstream conversion stages).",
      "Engineering constraints include topology, fault tolerance, mapping, and time reference alignment.",
    ],
    keywords: ["RF capture", "acquisition", "VHF", "UHF"],
    lastModified: "2026-02-18",
  },
  {
    slug: "ip-gateway",
    term: "IP Radio Gateway Integration",
    short: "Recording radio audio transported over IP (e.g., gateway streams) with metadata.",
    detail: [
      "IP integration typically provides more deterministic metadata and network-layer security controls.",
      "Design considerations include time sync, stream handling, storage scaling, and export verification workflows.",
    ],
    keywords: ["IP radio recording", "gateway", "voice logger", "SIP", "RTP"],
    lastModified: "2026-02-18",
  },
  {
    slug: "ptp",
    term: "PTP (Precision Time Protocol)",
    short: "High-precision time synchronization used in distributed systems.",
    detail: [
      "PTP can provide tighter time alignment than NTP, depending on network support and configuration.",
      "Time alignment quality directly impacts validation posture and cross-site correlation.",
    ],
    keywords: ["PTP", "time synchronization", "timestamp validation"],
    lastModified: "2026-02-16",
  },
  {
    slug: "ntp",
    term: "NTP (Network Time Protocol)",
    short: "Widely used time sync protocol for networked systems.",
    detail: [
      "NTP is common in deployments but may require careful engineering to meet tight correlation requirements.",
      "Recording integrity models often treat time sync quality as a first-class dependency.",
    ],
    keywords: ["NTP", "time sync", "integrity"],
    lastModified: "2026-02-16",
  },
  {
    slug: "audit-trail",
    term: "Audit Trail",
    short: "Traceable log of access/actions over recordings and metadata.",
    detail: [
      "An audit trail supports governance, traceability and review workflows.",
      "In evidence-grade systems, auditability is designed alongside access control (RBAC) and export procedures.",
    ],
    keywords: ["audit trail", "RBAC", "evidence-grade recording"],
    lastModified: "2026-02-15",
  },
  {
    slug: "voice-logger",
    term: "Radio Voice Logger",
    short: "System that captures, indexes, stores and enables verified export of radio audio.",
    detail: [
      "A voice logger is more than audio storage: it includes indexing, retention, integrity posture and controlled export mechanisms.",
      "Engineering focus areas include multi-channel scaling, resilience, and operational search latency.",
    ],
    keywords: ["voice logger", "radio recording system", "multi-channel"],
    lastModified: "2026-02-15",
  },
];

export function getTerm(slug: string) {
  return GLOSSARY.find((t) => t.slug === slug);
}

function normalizeKw(s: string) {
  return s.trim().toLowerCase();
}

export function relatedTerms(slug: string, limit = 6) {
  const base = getTerm(slug);
  if (!base) return [];

  const baseSet = new Set(base.keywords.map(normalizeKw));

  const scored = GLOSSARY.filter((t) => t.slug !== slug).map((t) => {
    const overlap = t.keywords
      .map(normalizeKw)
      .filter((k) => baseSet.has(k)).length;

    // küçük bonus: aynı kategori sinyali (rf/ip/time/integrity)
    const bonus =
      (t.slug.includes("rf") && slug.includes("rf")) ||
      (t.slug.includes("ip") && slug.includes("ip")) ||
      (t.slug.includes("ptp") && (slug.includes("ntp") || slug.includes("ptp"))) ||
      (t.slug.includes("ntp") && (slug.includes("ntp") || slug.includes("ptp")))
        ? 1
        : 0;

    return { t, score: overlap + bonus };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.t);
}
