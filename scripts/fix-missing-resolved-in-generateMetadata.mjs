import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIR = path.join(ROOT, "src", "app", "[locale]");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function patchOneFile(source) {
  if (!source.includes("generateMetadata")) return { changed: false, out: source };

  // Match "export async function generateMetadata ... {"
  // Works for:
  // - export async function generateMetadata({ params }: { params: Promise<Params>; }): Promise<Metadata> {
  // - export async function generateMetadata({ params }) {
  // - export async function generateMetadata({ params }: any): Promise<Metadata> {
  const re = /export\s+async\s+function\s+generateMetadata\s*\([\s\S]*?\)\s*(?::\s*Promise<Metadata>)?\s*\{/g;

  let out = source;
  const matches = [...out.matchAll(re)];
  if (!matches.length) return { changed: false, out };

  let changed = false;

  // Patch from end so indexes don't shift
  for (let i = matches.length - 1; i >= 0; i--) {
    const m = matches[i];
    const funcStart = m.index;
    const bracePos = funcStart + m[0].length; // position right after "{"

    // Look at the beginning of the function body (first ~1200 chars)
    const head = out.slice(bracePos, bracePos + 1200);

    const usesResolved = /\bresolved\./.test(head);
    if (!usesResolved) continue;

    const hasResolvedDecl =
      /\b(const|let|var)\s+resolved\s*=/.test(head) ||
      /\bawait\s+Promise\.resolve\s*\(\s*params\s*\)/.test(head);

    if (hasResolvedDecl) continue;

    // Determine indentation by scanning next non-empty line
    const after = out.slice(bracePos);
    const nextLineMatch = after.match(/^\s*\n([ \t]*)\S/m);
    const indent = nextLineMatch?.[1] ?? "  ";

    const injection = `\n${indent}const resolved = await params;`;

    out = out.slice(0, bracePos) + injection + out.slice(bracePos);
    changed = true;
  }

  return { changed, out };
}

function main() {
  if (!fs.existsSync(TARGET_DIR)) {
    console.error("Target dir not found:", TARGET_DIR);
    process.exit(1);
  }

  const files = walk(TARGET_DIR).filter((f) => f.endsWith(".ts") || f.endsWith(".tsx"));

  let touched = 0;
  for (const f of files) {
    const before = fs.readFileSync(f, "utf8");
    const { changed, out } = patchOneFile(before);
    if (changed) {
      fs.writeFileSync(f, out, "utf8");
      touched++;
      console.log("patched:", path.relative(ROOT, f));
    }
  }

  console.log(`done. patched ${touched} file(s).`);
}

main();
