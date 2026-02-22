export type ResourceType = "articles" | "whitepapers" | "glossary";

export type ResourceItem = {
  type: ResourceType;
  slug: string;
  title: string;
  description: string;
  body: string[];      // simple paragraph blocks
  keywords?: string[]; // authority anchors
};

export const RESOURCES: ResourceItem[] = [
  {
    type: "articles",
    slug: "protocol-independent-timestamping",
    title: "Protocol-Independent Timestamping in Multi-Protocol Recording Systems",
    description:
      "Why timestamping must be independent of transport protocols (SIP, P25, TETRA, DMR, Analog) in distributed recording infrastructures.",
    keywords: ["GPS", "NTP", "PTP", "≤13 ms drift", "Protocol-agnostic"],
    body: [
      "Timestamping must be engineered as a system-level property, not as a side effect of transport protocols.",
      "In heterogeneous environments (SIP, P25, TETRA, DMR, Analog), relying on protocol-derived timestamps creates correlation inconsistencies.",
      "A unified time reference (GPS with external antenna, NTP and PTP) allows deterministic ordering across distributed nodes.",
      "Operational tolerance targets (e.g., ≤13 ms drift) must be defined and measured under synchronization.",
      "Exports (WAV + JSON/XML metadata) should preserve time ordering and allow post-export verification under authorization.",
    ],
  },

  {
    type: "whitepapers",
    slug: "distributed-evidence-grade-recording",
    title: "Design Principles of Distributed Evidence-Grade Recording Platforms",
    description:
      "Active-active parallel write, per-record SHA-256 hashing and controlled REST verification as system-level design choices.",
    keywords: ["Active-Active", "Parallel Write", "SHA-256", "REST verification", "Cluster replication"],
    body: [
      "Evidence-grade recording is defined by architectural guarantees, not UI features.",
      "Real parallel write at cluster level ensures continuity under node-level failure.",
      "Each recording must carry an independent cryptographic fingerprint (e.g., SHA-256) and remain time ordered.",
      "Replication protocols should validate integrity across distributed nodes.",
      "Controlled REST-based verification endpoints allow authorized third-party validation without exposing internal implementation details.",
    ],
  },

  {
    type: "glossary",
    slug: "chain-of-custody",
    title: "Chain of Custody (Recording Systems)",
    description:
      "Definition of chain of custody within distributed communication and recording infrastructures.",
    keywords: ["Integrity", "Audit", "Verification"],
    body: [
      "Chain of custody refers to the documented and verifiable lifecycle of a recording artifact.",
      "In distributed systems, this includes capture, hashing, timestamping, replication and export.",
      "Cryptographic fingerprints (e.g., SHA-256) and time-ordered logs strengthen auditability.",
      "Verification should be possible under authorized workflows without revealing sensitive implementation details.",
    ],
  },
];

export function getResourcesByType(type: ResourceType) {
  return RESOURCES.filter((r) => r.type === type);
}

export function getResource(type: ResourceType, slug: string) {
  return RESOURCES.find(
    (r) => r.type === type && r.slug === slug.toLowerCase()
  );
}
