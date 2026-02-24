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
  const bak = file + ".bak.resolvedmeta." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

// Insert `const resolved = await params;` right after the opening { of generateMetadata
function patchGenerateMetadata(src) {
  const re = /export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*Promise<[\s\S]*?>\s*\}\s*\)\s*:\s*Promise<Metadata>\s*\{\s*/m;

  const m = src.match(re);
  if (!m) return { out: src, changed: false };

  // Extract generateMetadata block (best-effort by finding the first return buildMetadata / closing brace isn't trivial)
  // We'll just ensure the resolved line exists somewhere AFTER the match start.
  const idx = src.search(re);
  if (idx === -1) return { out: src, changed: false };

  // Find the start of function body "{"
  const bodyStart = idx + m[0].length;
  const head = src.slice(0, bodyStart);
  let tail = src.slice(bodyStart);

  const hasResolvedLineSoon =
    /^\s*const\s+resolved\s*=\s*await\s+params\s*;\s*/m.test(tail.slice(0, 400));

  const usesResolved = /\bresolved\./.test(tail.slice(0, 2000));
  if (!usesResolved) return { out: src, changed: false };
  if (hasResolvedLineSoon) return { out: src, changed: false };

  // Insert at the top of function body
  tail = `\n  const resolved = await params;\n` + tail;
  return { out: head + tail, changed: true };
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));
let changed = 0;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Only consider files where generateMetadata exists and resolved is referenced
  if (!/generateMetadata/.test(s)) continue;
  if (!/\bresolved\./.test(s)) continue;
  if (/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(s) && /generateMetadata[\s\S]*const\s+resolved\s*=\s*await\s+params/.test(s)) continue;

  const patched = patchGenerateMetadata(s);
  s = patched.out;

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
    console.log("[fixed]", file.replace(process.cwd() + path.sep, ""));
  }
}

console.log(`[fix-missing-resolved-in-metadata] changed ${changed} files`);
