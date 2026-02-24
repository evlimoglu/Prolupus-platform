export type RelatedLink = { href: string; label: string; tag?: string };

export const RELATED_GRAPH: Record<string, RelatedLink[]> = {
  "telsiz-kayit-sistemi": [
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/rf-entegrasyon-vhf-uhf", label: "RF Integration – VHF/UHF", tag: "rf" },
    { href: "/cok-kanalli-kayit-mimarisi", label: "Multi-Channel Recording Design", tag: "scaling" },
    { href: "/kayit-butunlugu-ve-veri-dogrulama", label: "Recording Integrity & Validation", tag: "integrity" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/sss", label: "Engineering FAQ", tag: "faq" },
    { href: "/whitepaper/radio-recording-architecture", label: "Whitepaper: Architecture", tag: "whitepaper" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "sistem-mimarisi": [
    { href: "/telsiz-kayit-sistemi", label: "Radio Recording System Pillar", tag: "pillar" },
    { href: "/kayit-butunlugu-ve-veri-dogrulama", label: "Integrity & Validation", tag: "integrity" },
    { href: "/cok-kanalli-kayit-mimarisi", label: "Multi-Channel Scaling", tag: "scaling" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "rf-entegrasyon-vhf-uhf": [
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/cok-kanalli-kayit-mimarisi", label: "Multi-Channel Recording Design", tag: "scaling" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/sss", label: "Engineering FAQ", tag: "faq" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "cok-kanalli-kayit-mimarisi": [
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/kayit-butunlugu-ve-veri-dogrulama", label: "Integrity & Validation", tag: "integrity" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "kayit-butunlugu-ve-veri-dogrulama": [
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/sss", label: "Engineering FAQ", tag: "faq" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "benchmarks": [
    { href: "/cok-kanalli-kayit-mimarisi", label: "Multi-Channel Recording Design", tag: "scaling" },
    { href: "/kayit-butunlugu-ve-veri-dogrulama", label: "Integrity & Validation", tag: "integrity" },
    { href: "/whitepaper/radio-recording-architecture", label: "Whitepaper: Architecture", tag: "whitepaper" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "sss": [
    { href: "/telsiz-kayit-sistemi", label: "Radio Recording System Pillar", tag: "pillar" },
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/kayit-butunlugu-ve-veri-dogrulama", label: "Integrity & Validation", tag: "integrity" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
  "whitepaper/radio-recording-architecture": [
    { href: "/telsiz-kayit-sistemi", label: "Radio Recording System Pillar", tag: "pillar" },
    { href: "/sistem-mimarisi", label: "System Architecture Overview", tag: "architecture" },
    { href: "/benchmarks", label: "Benchmarks", tag: "proof" },
    { href: "/glossary", label: "Engineering Glossary", tag: "entities" },
  ],
};
