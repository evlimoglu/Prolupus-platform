import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "app");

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

function backup(file, content) {
  const bak = file + ".bak.next16fix." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

function hasResolved(s) {
  return /\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(s);
}

function ensureResolvedInDefaultExport(s) {
  // only if default export uses params. and doesn't have resolved
  if (!/\bexport\s+default\s+/.test(s)) return s;
  if (!/\bparams\./.test(s)) return s;
  if (hasResolved(s)) return s;

  // insert right after opening brace of default export function body
  const re = /(export\s+default\s+(?:async\s+)?function\s+[A-Za-z0-9_]*\s*\([^)]*\)\s*\{)/m;
  return s.replace(re, `$1\n  const resolved = await params;\n`);
}

function ensureResolvedInGenerateMetadata(s) {
  if (!/\bgenerateMetadata\b/.test(s)) return s;
  if (!/\bparams\./.test(s)) return s;
  if (hasResolved(s) && /generateMetadata[\s\S]*?const\s+resolved\s*=\s*await\s+params/.test(s)) return s;

  const re = /(export\s+async\s+function\s+generateMetadata\s*\([^)]*\)\s*\{)/m;
  return s.replace(re, `$1\n  const resolved = await params;\n`);
}

function makeDefaultExportAsyncIfAwait(s) {
  if (!/\bawait\s+params\b/.test(s)) return s;
  // export default function -> export default async function
  s = s.replace(/export\s+default\s+function\s+/g, "export default async function ");
  return s;
}

function wrapParamsTypeToPromise(s) {
  // default export: { params: { ... } } -> { params: Promise<{ ... }> }
  s = s.replace(
    /export\s+default\s+(async\s+)?function\s+([A-Za-z0-9_]*)\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{([\s\S]*?)\}\s*\}\s*\)/gm,
    (_m, a, name, inner) => `export default ${a || ""}function ${name}({ params }: { params: Promise<{${inner}}> })`
  );

  // anonymous default export function (...)
  s = s.replace(
    /export\s+default\s+(async\s+)?function\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{([\s\S]*?)\}\s*\}\s*\)/gm,
    (_m, a, inner) => `export default ${a || ""}function ({ params }: { params: Promise<{${inner}}> })`
  );

  // generateMetadata
  s = s.replace(
    /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{([\s\S]*?)\}\s*\}\s*\)/gm,
    (_m, inner) => `export async function generateMetadata({ params }: { params: Promise<{${inner}}> })`
  );

  return s;
}

function replaceParamsDotWithResolved(s) {
  if (!hasResolved(s)) return s;
  return s.replace(/\bparams\./g, "resolved.");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));
let changed = 0;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  s = wrapParamsTypeToPromise(s);
  s = ensureResolvedInDefaultExport(s);
  s = ensureResolvedInGenerateMetadata(s);
  s = makeDefaultExportAsyncIfAwait(s);
  s = replaceParamsDotWithResolved(s);

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
  }
}

console.log(`[fix-next16-pages] changed ${changed} / ${files.length} page.tsx files`);
