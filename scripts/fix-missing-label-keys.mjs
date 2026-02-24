import fs from "node:fs";
import path from "node:path";

const LABELS_FILE = path.join(process.cwd(), "src", "lib", "i18n", "labels.ts");
const APP_ROOT = path.join(process.cwd(), "src", "app");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "node_modules" || ent.name === ".next" || ent.name === ".git") continue;
      out.push(...walk(p));
    } else out.push(p);
  }
  return out;
}

function backup(file, content, tag) {
  const bak = file + `.bak.${tag}.` + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

if (!fs.existsSync(LABELS_FILE)) {
  console.error("labels.ts not found at:", LABELS_FILE);
  process.exit(1);
}

const labelsSrc0 = fs.readFileSync(LABELS_FILE, "utf8");

// 1) Collect used keys: t.something
const appFiles = walk(APP_ROOT).filter((p) => /\.(ts|tsx)$/.test(p));
const used = new Set();

for (const f of appFiles) {
  const s = fs.readFileSync(f, "utf8");
  const re = /\bt\.([A-Za-z0-9_]+)\b/g;
  let m;
  while ((m = re.exec(s))) used.add(m[1]);
}

// 2) Collect existing keys in labels.ts (best-effort parse: key: "..." inside return objects)
const existing = new Set();
{
  const re = /^\s*([A-Za-z0-9_]+)\s*:\s*["'`]/gm;
  let m;
  while ((m = re.exec(labelsSrc0))) existing.add(m[1]);
}

// Determine missing
const missing = [...used].filter((k) => !existing.has(k)).sort();
if (missing.length === 0) {
  console.log("[fix-missing-label-keys] No missing keys. Nothing to do.");
  process.exit(0);
}

console.log("[fix-missing-label-keys] Missing keys:", missing.join(", "));

// Helper: basic defaults
function defaultValue(locale, key) {
  // very small mapping for high-value keys; else Title Case
  const mapTR = {
    commercial: "Ticari",
    compliance: "Uyumluluk",
    documentation: "Dokümantasyon",
    contact: "İletişim",
    technicalSummary: "Teknik Özet",
    changelog: "Değişiklikler",
    home: "Ana Sayfa",
    multiChannelArchitecture: "Çok Kanallı Kayıt Mimarisi",
  };
  const mapEN = {
    commercial: "Commercial",
    compliance: "Compliance",
    documentation: "Documentation",
    contact: "Contact",
    technicalSummary: "Technical Summary",
    changelog: "Changelog",
    home: "Home",
    multiChannelArchitecture: "Multi-Channel Recording Architecture",
  };
  const mapAR = {
    commercial: "تجاري",
    compliance: "الامتثال",
    documentation: "التوثيق",
    contact: "اتصال",
    technicalSummary: "ملخص تقني",
    changelog: "سجل التغييرات",
    home: "الرئيسية",
    multiChannelArchitecture: "بنية التسجيل متعددة القنوات",
  };

  const title = key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  if (locale === "tr") return mapTR[key] || title;
  if (locale === "ar") return mapAR[key] || title;
  return mapEN[key] || title;
}

// 3) Patch Labels type/interface: add missing keys
let labelsSrc = labelsSrc0;
const additionsType = missing.map((k) => `  ${k}: string;`).join("\n") + "\n";

if (/type\s+Labels\s*=/.test(labelsSrc)) {
  labelsSrc = labelsSrc.replace(
    /(type\s+Labels\s*=\s*\{[\s\S]*?)(\}\s*;)/m,
    (m, a, b) => (a.includes(`${missing[0]}:`) ? m : a + additionsType + b)
  );
} else if (/interface\s+Labels\s*\{/.test(labelsSrc)) {
  labelsSrc = labelsSrc.replace(
    /(interface\s+Labels\s*\{[\s\S]*?)(\}\s*)/m,
    (m, a, b) => (a.includes(`${missing[0]}:`) ? m : a + additionsType + b)
  );
}

// 4) Insert keys into locale return objects (tr/en/ar) – best-effort
function insertIntoLocaleBlock(src, localeLiteral) {
  // try find a block that starts with locale check and contains return {
  const re = new RegExp(`(locale\\s*===\\s*["']${localeLiteral}["'][\\s\\S]*?return\\s*\\{)([\\s\\S]*?)(\\n\\s*\\}\\s*;)`, "m");
  const m = src.match(re);
  if (!m) return src;

  const head = m[1], mid = m[2], tail = m[3];

  // If already inserted, skip
  if (mid.includes(`\n    ${missing[0]}:`) || mid.includes(`\n  ${missing[0]}:`)) return src;

  const indent = (mid.match(/\n(\s+)[A-Za-z0-9_]+\s*:/) || [null, "    "])[1];
  const add = missing.map((k) => `\n${indent}${k}: "${defaultValue(localeLiteral, k)}",`).join("");

  const replaced = head + mid + add + tail;
  return src.replace(m[0], replaced);
}

labelsSrc = insertIntoLocaleBlock(labelsSrc, "tr");
labelsSrc = insertIntoLocaleBlock(labelsSrc, "en");
labelsSrc = insertIntoLocaleBlock(labelsSrc, "ar");

// Fallback: if locale blocks not found (different structure), at least add to first return object
if (!missing.every((k) => labelsSrc.includes(`${k}:`))) {
  labelsSrc = labelsSrc.replace(
    /return\s*\{\s*\n/,
    (m) =>
      m +
      missing.map((k) => `    ${k}: "${defaultValue("en", k)}",\n`).join("")
  );
}

backup(LABELS_FILE, labelsSrc0, "labelsfix");
fs.writeFileSync(LABELS_FILE, labelsSrc, "utf8");
console.log(`[fix-missing-label-keys] Updated labels.ts. Added ${missing.length} keys.`);
