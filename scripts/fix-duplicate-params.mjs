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
  const bak = file + ".bak.dupparams." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));

let changed = 0;
let flagged = 0;

for (const file of files) {
  const s0 = fs.readFileSync(file, "utf8");
  const matches = [...s0.matchAll(/\btype\s+Params\s*=\s*\{[\s\S]*?\}\s*;/g)];

  if (matches.length <= 1) continue;
  flagged++;

  // Strategy: keep the LAST Params type (usually the most specific: includes slug/market/etc)
  // Remove all earlier Params definitions.
  let s = s0;
  for (let i = 0; i < matches.length - 1; i++) {
    s = s.replace(matches[i][0], "");
  }

  // clean up extra blank lines introduced
  s = s.replace(/\n{3,}/g, "\n\n");

  if (s !== s0) {
    backup(file, s0);
    fs.writeFileSync(file, s, "utf8");
    changed++;
    console.log("[fixed dup Params]", file.replace(process.cwd() + path.sep, ""));
  }
}

console.log(`[fix-duplicate-params] flagged=${flagged} changed=${changed} pages`);
