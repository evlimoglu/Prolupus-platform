import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "app", "[locale]");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function ensureResolvedAwait(body) {
  // If already has "await params" -> ok
  if (/\bawait\s+params\b/.test(body)) return body;

  // Insert `const resolved = await params;` near top of the page component
  // Find first occurrence of function body start `{` for default export
  const m = body.match(/export\s+default\s+async\s+function\s+[A-Za-z0-9_]+\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*Promise<\{\s*locale:\s*string\s*\}>\s*\}\s*\)\s*\{/);
  if (!m) return body;

  const idx = body.indexOf(m[0]) + m[0].length;
  // insert right after the opening brace
  return body.slice(0, idx) + "\n  const resolved = await params;\n" + body.slice(idx);
}

function fixFile(file) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Standardize Params type if missing (only locale needed for these pages)
  if (!/type\s+Params\s*=\s*\{\s*locale:\s*string\s*;\s*\}\s*;/.test(s)) {
    // Insert near top after imports (best-effort)
    const impEnd = s.lastIndexOf("import");
    if (impEnd !== -1) {
      const lines = s.split("\n");
      let insertAt = 0;
      for (let i = 0; i < lines.length; i++) {
        if (!lines[i].startsWith("import")) {
          insertAt = i;
          break;
        }
      }
      lines.splice(insertAt, 0, "", "type Params = { locale: string };", "");
      s = lines.join("\n");
    }
  }

  // Fix generateMetadata signature if present
  s = s.replace(
    /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{\s*locale:\s*string\s*;\s*\}\s*\}\s*\)\s*:\s*Promise<Metadata>\s*\{/g,
    "export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {"
  );

  // Fix default export signature (common patterns)
  s = s.replace(
    /export\s+default\s+async\s+function\s+([A-Za-z0-9_]+)\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{\s*locale:\s*string\s*;\s*\}\s*\}\s*\)\s*\{/g,
    "export default async function $1({ params }: { params: Promise<Params> }) {"
  );

  // Another common: anonymous default export function Page(...)
  s = s.replace(
    /export\s+default\s+async\s+function\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{\s*locale:\s*string\s*;\s*\}\s*\}\s*\)\s*\{/g,
    "export default async function ({ params }: { params: Promise<Params> }) {"
  );

  // Ensure resolved await inside page component
  s = ensureResolvedAwait(s);

  // If we inserted resolved, replace params.locale with resolved.locale
  if (/\bconst\s+resolved\s*=\s*await\s+params\b/.test(s)) {
    s = s.replace(/\bparams\.locale\b/g, "resolved.locale");
  }

  // Also for generateMetadata: if it uses params.locale but no resolved, add resolved there too
  if (/export\s+async\s+function\s+generateMetadata\(\{\s*params\s*\}:\s*\{\s*params:\s*Promise<Params>\s*\}\)/.test(s)) {
    if (!/generateMetadata[\s\S]*?\bconst\s+resolved\s*=\s*await\s+params\b/.test(s)) {
      s = s.replace(
        /(export\s+async\s+function\s+generateMetadata\(\{\s*params\s*\}:\s*\{\s*params:\s*Promise<Params>\s*\}\)\s*:\s*Promise<Metadata>\s*\{\s*)/m,
        "$1\n  const resolved = await params;\n"
      );
      s = s.replace(/\bparams\.locale\b/g, "resolved.locale");
    }
  }

  if (s !== before) {
    fs.writeFileSync(file, s, "utf8");
    return true;
  }
  return false;
}

const files = walk(ROOT).filter((p) => p.endsWith("page.tsx"));
let changed = 0;

for (const f of files) {
  try {
    const did = fixFile(f);
    if (did) changed++;
  } catch (e) {
    console.error("[fix-next16-params] Failed:", f, e?.message || e);
  }
}

console.log(`[fix-next16-params] Done. Changed ${changed} files out of ${files.length}.`);
