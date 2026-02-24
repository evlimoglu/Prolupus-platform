import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = path.join(ROOT, "src");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (["node_modules", ".next", ".git", ".codemod-bak"].includes(ent.name)) continue;
      out.push(...walk(path.join(dir, ent.name)));
      continue;
    }
    if (/\.(ts|tsx|mjs|js)$/.test(ent.name)) out.push(path.join(dir, ent.name));
  }
  return out;
}

function patchGenerateMetadata(block) {
  if (!/\bresolved\./.test(block)) return { changed: false, out: block };

  // has any resolved declaration?
  const hasDecl = /\b(const|let|var)\s+resolved\s*=/.test(block);

  let out = block;

  if (!hasDecl) {
    // insert right after first function body opening brace
    out = out.replace(/\{\s*\n/, "{\n  const resolved = await Promise.resolve(params);\n");
  }

  // dedupe resolved declarations, normalize to Promise.resolve(params)
  const lines = out.split("\n");
  let seen = false;
  for (let i = 0; i < lines.length; i++) {
    if (/\bconst\s+resolved\s*=/.test(lines[i])) {
      if (!seen) {
        lines[i] = "  const resolved = await Promise.resolve(params);";
        seen = true;
      } else {
        lines[i] = "";
      }
    }
  }
  out = lines.filter((l, idx, arr) => !(l === "" && arr[idx - 1] === "")).join("\n");

  // normalize indentation (best-effort)
  out = out
    .replace(/^[\t ]*(const\s+resolved\s*=)/m, "  $1")
    .replace(/^[\t ]*(const\s+rawLocale\s*=)/m, "  $1")
    .replace(/^[\t ]*(const\s+locale\s*=)/m, "  $1");

  return { changed: out !== block, out };
}

function patchFile(src) {
  let changed = false;
  let out = src;

  // cosmetic: remove accidental leading spaces before export generateMetadata
  out = out.replace(/^\s+export\s+async\s+function\s+generateMetadata/m, (m) => m.trimStart());

  // patch all generateMetadata blocks
  const re =
    /export\s+async\s+function\s+generateMetadata\s*\([\s\S]*?\)\s*(?::\s*Promise<Metadata>)?\s*\{[\s\S]*?\n\}/g;

  out = out.replace(re, (block) => {
    const p = patchGenerateMetadata(block);
    if (p.changed) changed = true;
    return p.out;
  });

  // Route handler edge-case: resolved used but never declared (ctx.params)
  if (/\bresolved\./.test(out) && !/\b(const|let|var)\s+resolved\s*=/.test(out)) {
    out = out.replace(
      /(export\s+async\s+function\s+GET\s*\(\s*[^)]*ctx[^)]*\)\s*\{\s*\n)/,
      "$1  const resolved = await Promise.resolve(ctx.params);\n"
    );
    if (out !== src) changed = true;
  }

  return { changed, out };
}

function main() {
  if (!fs.existsSync(BASE)) {
    console.error("Target dir not found:", BASE);
    process.exit(1);
  }

  const files = walk(BASE);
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
