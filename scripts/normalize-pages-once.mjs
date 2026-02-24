import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "app");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (["node_modules", ".next", ".git"].includes(ent.name)) continue;
      out.push(...walk(p));
    } else out.push(p);
  }
  return out;
}

function backup(file, content) {
  const bak = file + ".bak.normalize." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

function removeDuplicateParamsTypes(src) {
  const matches = [...src.matchAll(/\btype\s+Params\s*=\s*\{[\s\S]*?\}\s*;/g)];
  if (matches.length <= 1) return src;

  // keep LAST definition (most specific)
  let out = src;
  for (let i = 0; i < matches.length - 1; i++) out = out.replace(matches[i][0], "");
  return out.replace(/\n{3,}/g, "\n\n");
}

function ensureResolvedInGenerateMetadata(src) {
  if (!src.includes("generateMetadata")) return src;
  if (!/\bresolved\./.test(src)) return src;

  // add only if resolved is missing
  if (/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(src)) return src;

  // insert right after opening { of generateMetadata body
  return src.replace(
    /(export\s+async\s+function\s+generateMetadata[\s\S]*?\)\s*:\s*Promise<Metadata>\s*\{\s*\n)/m,
    `$1  const resolved = await params;\n`
  ).replace(
    /(export\s+async\s+function\s+generateMetadata[\s\S]*?\)\s*\{\s*\n)/m,
    `$1  const resolved = await params;\n`
  );
}

function ensureResolvedInDefaultExport(src) {
  if (!/\bexport\s+default\b/.test(src)) return src;
  if (!/\bresolved\./.test(src)) return src;

  // resolved missing?
  if (/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(src)) return src;

  // ensure default export is async (since we will await)
  let out = src.replace(/export\s+default\s+function\s+/g, "export default async function ");

  // insert at the top of function body
  out = out.replace(
    /(export\s+default\s+async\s+function[\s\S]*?\)\s*\{\s*\n)/m,
    `$1  const resolved = await params;\n`
  );

  return out;
}

function ensureAsyncIfAwaitParams(src) {
  if (!/\bawait\s+params\b/.test(src)) return src;
  return src.replace(/export\s+default\s+function\s+/g, "export default async function ");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));
let changed = 0;

for (const file of files) {
  if (file.includes(".bak.")) continue;

  let s = fs.readFileSync(file, "utf8");
  const before = s;

  s = removeDuplicateParamsTypes(s);
  s = ensureAsyncIfAwaitParams(s);

  // Ensure resolved exists BEFORE any resolved. usage
  s = ensureResolvedInGenerateMetadata(s);
  s = ensureResolvedInDefaultExport(s);

  // If resolved inserted, but params. still used, that's OK.
  // The build-breaking class here is "resolved not defined", not "params not replaced".

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
  }
}

console.log(`[normalize-pages-once] changed ${changed} pages`);
