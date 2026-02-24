import fs from "node:fs";
import path from "node:path";

const OUT_JSON = "content-map.json";
const OUT_MD = "content-map.md";

const pages = [
  {
    key: "telsiz-kayit-sistemi",
    type: "pillar",
    slug: "/telsiz-kayit-sistemi",
    schema: ["TechArticle", "Service", "BreadcrumbList"],
    intent: "engineering authority",
    primary: ["Prolupus radio recording system", "radio voice logger", "VHF UHF", "IP radio recording"],
    h2: ["Architecture", "Acquisition Models", "Time Synchronization", "Integrity & Validation", "Export Verification"],
    internal: ["/sistem-mimarisi", "/rf-entegrasyon-vhf-uhf", "/cok-kanalli-kayit-mimarisi", "/kayit-butunlugu-ve-veri-dogrulama", "/glossary"],
  },
  {
    key: "sistem-mimarisi",
    type: "tech",
    slug: "/sistem-mimarisi",
    schema: ["TechArticle", "BreadcrumbList"],
    primary: ["system architecture", "radio voice logger", "multi-channel recording", "audit trail"],
    h2: ["Layer Model", "Data Flow", "Failure Domains", "Index & Search", "Export Workflows"],
    internal: ["/telsiz-kayit-sistemi", "/kayit-butunlugu-ve-veri-dogrulama", "/glossary"],
  },
  {
    key: "rf-entegrasyon-vhf-uhf",
    type: "tech",
    slug: "/rf-entegrasyon-vhf-uhf",
    schema: ["TechArticle", "BreadcrumbList"],
    primary: ["VHF UHF RF capture", "channel mapping", "time synchronization"],
    h2: ["Capture Topologies", "Channel Mapping", "Noise & Reliability", "Time Reference", "Export Constraints"],
    internal: ["/telsiz-kayit-sistemi", "/sistem-mimarisi", "/glossary"],
  },
  {
    key: "cok-kanalli-kayit-mimarisi",
    type: "tech",
    slug: "/cok-kanalli-kayit-mimarisi",
    schema: ["TechArticle", "BreadcrumbList"],
    primary: ["multi-channel recording", "parallel write", "indexing", "retention"],
    h2: ["Concurrency", "Write Path Isolation", "Indexing Strategy", "Retention & Tiering", "Resilience"],
    internal: ["/telsiz-kayit-sistemi", "/sistem-mimarisi", "/glossary"],
  },
  {
    key: "kayit-butunlugu-ve-veri-dogrulama",
    type: "tech",
    slug: "/kayit-butunlugu-ve-veri-dogrulama",
    schema: ["TechArticle", "BreadcrumbList"],
    primary: ["recording integrity", "validation workflow", "audit trail", "NTP PTP"],
    h2: ["Time Alignment", "Validation Workflow", "Audit Trail", "Controlled Export", "Governance"],
    internal: ["/telsiz-kayit-sistemi", "/sistem-mimarisi", "/glossary"],
  },

  { key: "sektorler/guvenlik", type: "industry-hub", slug: "/sektorler/guvenlik", schema: ["CollectionPage"], primary: ["security radio voice logger"], h2: ["Operational Continuity", "Time Sync", "Audit Trail", "Export Verification"], internal: ["/telsiz-kayit-sistemi", "/glossary"] },
  { key: "sektorler/polis-kamu", type: "industry-hub", slug: "/sektorler/polis-kamu", schema: ["CollectionPage"], primary: ["police radio logging system"], h2: ["Integrity", "RBAC", "Time Reference", "Controlled Disclosure"], internal: ["/kayit-butunlugu-ve-veri-dogrulama", "/glossary"] },
  { key: "sektorler/havalimani-lojistik", type: "industry-hub", slug: "/sektorler/havalimani-lojistik", schema: ["CollectionPage"], primary: ["airport logistics radio recording"], h2: ["Throughput", "Indexing", "Retention", "Time Sync"], internal: ["/cok-kanalli-kayit-mimarisi", "/glossary"] },
  { key: "sektorler/fabrika", type: "industry-hub", slug: "/sektorler/fabrika", schema: ["CollectionPage"], primary: ["factory radio recording RF capture IP gateway"], h2: ["Integration", "Channel Mapping", "Time Sync", "Validation"], internal: ["/rf-entegrasyon-vhf-uhf", "/glossary"] },

  { key: "glossary", type: "entity-hub", slug: "/glossary", schema: ["DefinedTermSet"], primary: ["VHF", "UHF", "RF capture", "IP gateway", "PTP", "NTP"], h2: ["Terms", "Engineering Context", "Related Terms"], internal: ["/telsiz-kayit-sistemi"] },

  { key: "rss.xml", type: "discovery", slug: "/rss.xml", schema: ["RSS"], primary: ["updates feed"], h2: [], internal: [] },
  { key: "sitemap-index.xml", type: "discovery", slug: "/sitemap-index.xml", schema: ["SitemapIndex"], primary: ["sitemap"], h2: [], internal: [] },
];

function enrich(p) {
  const title =
    p.type === "pillar"
      ? "Prolupus Radio Recording System Architecture"
      : p.type === "tech"
      ? `Engineering: ${p.key.replaceAll("-", " ")}`
      : p.type === "industry-hub"
      ? `Industry: ${p.key.split("/").pop()}`
      : p.key;

  const description =
    p.type === "pillar"
      ? "Engineering-grade VHF/UHF and IP radio recording infrastructure with integrity validation and verification-oriented export."
      : p.type === "tech"
      ? "Deep technical documentation for radio voice logging: architecture, integration, scaling and integrity posture."
      : p.type === "industry-hub"
      ? "Industry-focused engineering reference: operational constraints, time sync, validation and audit trail."
      : "Discovery endpoint.";

  return { ...p, title, description };
}

const enriched = pages.map(enrich);

fs.writeFileSync(OUT_JSON, JSON.stringify({ generatedAt: new Date().toISOString(), pages: enriched }, null, 2));

const md = [];
md.push(`# Content Map (Auto)`);
md.push(`Generated: ${new Date().toISOString()}`);
md.push(``);
for (const p of enriched) {
  md.push(`## ${p.key}`);
  md.push(`- Type: **${p.type}**`);
  md.push(`- Slug: \`${p.slug}\``);
  md.push(`- Title: ${p.title}`);
  md.push(`- Description: ${p.description}`);
  md.push(`- Schema: ${p.schema.join(", ")}`);
  md.push(`- Primary keywords: ${p.primary?.join(", ") ?? ""}`);
  if (p.h2?.length) md.push(`- H2 suggestions: ${p.h2.join(" | ")}`);
  if (p.internal?.length) md.push(`- Internal links: ${p.internal.join(", ")}`);
  md.push(``);
}
fs.writeFileSync(OUT_MD, md.join("\n"));
console.log(`Wrote ${OUT_JSON} and ${OUT_MD}`);
