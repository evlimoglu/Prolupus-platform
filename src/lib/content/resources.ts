export type ResourceType = "article" | "whitepaper" | "glossary";

export type Resource = {
  type: ResourceType;
  slug: string;
  title: string;
  description: string;
  // ISO date
  publishedAt: string;
  // Locale-neutral content for now (EN). Sonra locale bazlı yaparız.
  body: string[];
  tags?: string[];
};

export const RESOURCES: Resource[] = [
  {
    type: "article",
    slug: "protocol-independent-timestamping",
    title: "Protocol-Independent Timestamping in Multi-Protocol Radio Networks",
    description:
      "Why timestamping must be protocol-agnostic in evidence-grade recording infrastructures, and how to engineer it.",
    publishedAt: "2026-02-22",
    tags: ["timestamping", "architecture", "interoperability"],
    body: [
      "In critical communication systems, timestamping is not a UI feature; it is an engineering constraint.",
      "When multiple protocols coexist (SIP, P25, TETRA, DMR, GSM, analog), time must remain consistent across streams.",
      "A protocol-independent timestamp engine decouples time from transport, enabling audit-ready correlation and verification workflows.",
    ],
  },
  {
    type: "whitepaper",
    slug: "distributed-evidence-grade-recording",
    title: "Designing Distributed Evidence-Grade Recording Infrastructures",
    description:
      "A framework for scalable, active-active recording clusters with controlled verification and cryptographic integrity.",
    publishedAt: "2026-02-22",
    tags: ["distributed", "active-active", "integrity", "verification"],
    body: [
      "Evidence-grade recording requires continuity, integrity, and verification.",
      "Distributed architectures must address parallel write, replication validation, and post-export verification.",
      "This paper outlines design principles and measurable benchmarks for resilient deployments.",
    ],
  },
  {
    type: "glossary",
    slug: "chain-of-custody",
    title: "Chain of Custody",
    description:
      "A controlled process ensuring evidence integrity from capture through storage, export, and third-party verification.",
    publishedAt: "2026-02-22",
    tags: ["forensics", "integrity"],
    body: [
      "Chain of custody is a traceable evidence workflow: capture → store → export → verify.",
      "It must support tamper detection, authorized access, and repeatable verification steps.",
      "Export formats (WAV + JSON/XML metadata) should remain verifiable post-export under controlled authorization.",
    ],
  },
];

export function byType(type: ResourceType) {
  return RESOURCES.filter((r) => r.type === type);
}

export function bySlug(type: ResourceType, slug: string) {
  return RESOURCES.find((r) => r.type === type && r.slug === slug);
}
