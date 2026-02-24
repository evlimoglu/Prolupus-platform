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
  const bak = file + ".bak.asyncfix." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));

let changed = 0;
let flagged = 0;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Only touch files that now have "await params" somewhere
  if (!/\bawait\s+params\b/.test(s)) continue;
  flagged++;

  // Case 1: export default function X(...) { ... await params ... }
  s = s.replace(
    /export\s+default\s+function\s+([A-Za-z0-9_]+)\s*\(/g,
    "export default async function $1("
  );

  // Case 2: export default function (...) { ... }  (anonymous default)
  s = s.replace(
    /export\s+default\s+function\s*\(/g,
    "export default async function ("
  );

  // Case 3: export default async already? (do nothing)
  // Our replacements won't affect "export default async function" anyway.

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
  }
}

console.log(`[make-default-pages-async] Files with await params: ${flagged}. Changed: ${changed}.`);
