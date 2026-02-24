export const PAGE_LASTMOD: Record<string, string> = {
  "": "2026-02-23",
  "telsiz-kayit-sistemi": "2026-02-23",
  "sistem-mimarisi": "2026-02-23",
  "rf-entegrasyon-vhf-uhf": "2026-02-23",
  "cok-kanalli-kayit-mimarisi": "2026-02-23",
  "kayit-butunlugu-ve-veri-dogrulama": "2026-02-23",
  "sss": "2026-02-23",
  "whitepaper/radio-recording-architecture": "2026-02-23",
  "whitepaper/time-sync-for-radio-logging": "2026-02-23",
  "whitepaper/integrity-validation-workflow": "2026-02-23",
  "whitepaper/multi-channel-scaling": "2026-02-23",
  "glossary": "2026-02-23",

  "benchmarks": "2026-02-23",
  "app-notes": "2026-02-23",
  "changelog": "2026-02-23",

  "sektorler/guvenlik": "2026-02-23",
  "sektorler/polis-kamu": "2026-02-23",
  "sektorler/havalimani-lojistik": "2026-02-23",
  "sektorler/fabrika": "2026-02-23",
};

export function pageLastModified(path: string) {
  const d = PAGE_LASTMOD[path] ?? "2026-02-23";
  const parsed = new Date(d);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
}
