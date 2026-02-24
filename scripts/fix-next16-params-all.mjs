import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "app");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function backup(file, content) {
  const bak = file + ".bak." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

function fixParamsType(sig) {
  // Turns: { params: { ... } }  ->  { params: Promise<{ ... }> }
  // Works for any object type inside params, not just locale.
  return sig.replace(/params:\s*\{([\s\S]*?)\}/g, (_m, inner) => `params: Promise<{${inner}}>` );
}

function ensureResolvedInFunction(body, fnNameRegex) {
  // Insert `const resolved = await params;` right after the first `{` of the function body
  // only if it references params and doesn't already await params.
  if (!/\bparams\b/.test(body)) return body;
  if (/\bawait\s+params\b/.test(body)) return body;

  const m = body.match(fnNameRegex);
  if (!m) return body;

  const idx = body.indexOf(m[0]);
  if (idx === -1) return body;

  // find first { after the match
  const brace = body.indexOf("{", idx + m[0].length - 1);
  if (brace === -1) return body;

  // insert after brace
  return body.slice(0, brace + 1) + "\n  const resolved = await params;\n" + body.slice(brace + 1);
}

function fixFile(file) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Only touch files that look like Next app pages
  if (!/export\s+default\s+async\s+function/.test(s) && !/export\s+default\s+function/.test(s)) {
    // Some pages may export const Page = ...; still can have generateMetadata;
    // but our reported errors are default export functions. Skip otherwise.
  }

  // 1) Fix generateMetadata signature if present: { params }: { params: { ... } } -> Promise
  s = s.replace(
    /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{[\s\S]*?\}\s*\}\s*\)\s*:\s*Promise<Metadata>\s*\{/g,
    (m) => fixParamsType(m.replace(/\{\s*params:\s*\{([\s\S]*?)\}\s*\}/, "{ params: { $1 } }"))
      .replace(/\{\s*params:\s*\{([\s\S]*?)\}\s*\}/, "{ params: Promise<{ $1 }> }")
  );

  // Also handle generateMetadata typed without explicit Promise<Metadata>
  s = s.replace(
    /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{[\s\S]*?\}\s*\}\s*\)\s*\{/g,
    (m) => m.replace(/\{\s*params:\s*\{([\s\S]*?)\}\s*\}/, "{ params: Promise<{ $1 }> }")
  );

  // 2) Fix default export function signature (most cases)
  s = s.replace(
    /export\s+default\s+async\s+function\s+([A-Za-z0-9_]+)\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{[\s\S]*?\}\s*\}\s*\)\s*\{/g,
    (m, name) => m
      .replace(/export\s+default\s+async\s+function\s+[A-Za-z0-9_]+/, `export default async function ${name}`)
      .replace(/\{\s*params:\s*\{([\s\S]*?)\}\s*\}/, "{ params: Promise<{ $1 }> }")
  );

  // Some pages use: export default async function Page({ params }: { params: { ... } }) {
  s = s.replace(
    /export\s+default\s+async\s+function\s+([A-Za-z0-9_]+)\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*\{[\s\S]*?\}\s*\}\s*\)\s*\)/g,
    (m) => m.replace(/\{\s*params:\s*\{([\s\S]*?)\}\s*\}/, "{ params: Promise<{ $1 }> }")
  );

  // 3) Ensure `const resolved = await params;` in page default export if it uses params
  s = ensureResolvedInFunction(
    s,
    /export\s+default\s+async\s+function\s+[A-Za-z0-9_]+\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*Promise<\{[\s\S]*?\}>\s*\}\s*\)\s*\{/m
  );

  // 4) Ensure resolved in generateMetadata if it uses params
  s = ensureResolvedInFunction(
    s,
    /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params:\s*Promise<\{[\s\S]*?\}>\s*\}\s*\)[\s\S]*?\{/m
  );

  // 5) If we introduced resolved, rewrite params. -> resolved.
  if (/\bconst\s+resolved\s*=\s*await\s+params\b/.test(s)) {
    s = s.replace(/\bparams\./g, "resolved.");
  }

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    return true;
  }
  return false;
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));
let changed = 0;

for (const f of files) {
  try {
    if (fixFile(f)) changed++;
  } catch (e) {
    console.error("[fix-next16-params-all] Failed:", f, e?.message || e);
  }
}

console.log(`[fix-next16-params-all] Done. Changed ${changed} files out of ${files.length}.`);
