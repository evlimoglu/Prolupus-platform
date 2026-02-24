import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = path.join(ROOT, "src", "app", "[locale]");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// Patch generateMetadata blocks that use "resolved." but don't declare it inside that block.
function patchFile(src) {
  if (!src.includes("generateMetadata")) return { changed: false, out: src };

  // Capture generateMetadata block body (best-effort, stops at first "\n}" that closes function at column 0 or 1-2 spaces)
  // We do multiline non-greedy.
  const re = /export\s+async\s+function\s+generateMetadata\s*\([\s\S]*?\)\s*(?::\s*Promise<Metadata>)?\s*\{\s*([\s\S]*?)\n\}/g;

  let changed = false;
  let out = src;

  // Replace using function callback to patch each match safely
  out = out.replace(re, (full, body) => {
    // Only patch if body uses resolved. and does NOT declare resolved in this function
    const uses = /\bresolved\./.test(body);
    if (!uses) return full;

    const hasDecl = /\b(const|let|var)\s+resolved\s*=/.test(body);
    if (hasDecl) return full;

    // Find indentation from first non-empty line in body
    const m = body.match(/^[ \t]*/m);
    const indent = m?.[0] ?? "  ";

    // Inject at very top of function body, after possible "use server" (rare) or leading comments
    const injected = `${indent}const resolved = await params;\n`;

    changed = true;
    return full.replace(body, injected + body);
  });

  return { changed, out };
}

function main() {
  if (!fs.existsSync(BASE)) {
    console.error("Target dir not found:", BASE);
    process.exit(1);
  }

  const files = walk(BASE).filter((f) => f.endsWith(".ts") || f.endsWith(".tsx"));

  let touched = 0;
  for (const f of files) {
    const before = fs.readFileSync(f, "utf8");
    const { changed, out } = patchFile(before);
    if (changed) {
      fs.writeFileSync(f, out, "utf8");
      touched++;
      console.log("patched:", path.relative(ROOT, f));
    }
  }
  console.log(`done. patched ${touched} file(s).`);
}

main();
