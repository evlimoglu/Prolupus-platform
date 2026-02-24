export type AuthorityType = "benchmarks" | "changelog" | "app-notes";

export type AuthorityItem = {
  type: AuthorityType;
  slug: string;
  title: string;
  description: string;
  body: string[];
  keywords?: string[];
  // ISO date string, e.g. "2026-02-20"
  lastModified?: string;
};

export const AUTHORITY_CONTENT: AuthorityItem[] = [
  // BENCHMARKS
  {
    type: "benchmarks",
    slug: "parallel-write-cluster-performance",
    title: "Active-Active Parallel Write Cluster Performance Benchmark",
    description:
      "Performance characterization of cluster-level parallel write recording under synchronized time references.",
    keywords: ["Active-Active", "Parallel Write", "Cluster replication"],
    lastModified: "2026-02-20",
    body: [
      "This benchmark evaluates cluster-level parallel write behavior under synchronized GPS/NTP/PTP references.",
      "Test scenarios include concurrent channel load simulation and replication validation.",
      "Performance evaluation focuses on continuity under node-level fault scenarios.",
      "Detailed methodology is available under controlled disclosure.",
    ],
  },

  // CHANGELOG
  {
    type: "changelog",
    slug: "drs-firmware-2-4-0",
    title: "DRS Firmware 2.4.0",
    description: "Firmware update improving timestamp validation and REST verification workflow stability.",
    keywords: ["Firmware", "Timestamp", "Verification"],
    lastModified: "2026-02-18",
    body: [
      "Improved timestamp validation logic under PTP synchronization.",
      "Enhanced REST verification endpoint reliability.",
      "Internal performance optimizations for metadata export.",
      "Security hardening improvements.",
    ],
  },

  // APP NOTES
  {
    type: "app-notes",
    slug: "integrating-sip-recording-workflows",
    title: "Application Note: Integrating SIP Recording Workflows",
    description:
      "Guidance on integrating SIP-based IP telephony recording into distributed evidence-grade infrastructures.",
    keywords: ["SIP", "IP Telephony", "Integration"],
    lastModified: "2026-02-10",
    body: [
      "This application note describes integration considerations for SIP recording modules.",
      "Time reference alignment is critical when integrating heterogeneous transport layers.",
      "Export validation workflows should be documented within operational procedures.",
      "Security posture must consider TLS and key management alignment.",
    ],
  },
];

export function getAuthorityByType(type: AuthorityType) {
  return AUTHORITY_CONTENT.filter((x) => x.type === type);
}

/**
 * Backwards-compatible alias used by pages importing `getAuthorityList`.
 */
export function getAuthorityList(type: AuthorityType) {
  return getAuthorityByType(type);
}

export function getAuthority(type: AuthorityType, slug: string) {
  return AUTHORITY_CONTENT.find((x) => x.type === type && x.slug === slug.toLowerCase());
}
