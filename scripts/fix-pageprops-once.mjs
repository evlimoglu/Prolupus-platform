import fs from "node:fs";
import path from "node:path";

const ROOTS = ["src", "app", "types", "."]
  .map((p) => path.join(process.cwd(), p))
  .filter((p) => fs.existsSync(p));

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      // skip heavy/irrelevant dirs
      if (ent.name === "node_modules" || ent.name === ".next" || ent.name === ".git") continue;
      out.push(...walk(p));
    } else {
      out.push(p);
    }
  }
  return out;
}

function backup(file, content) {
  const bak = file + ".bak.pageprops." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

const files = ROOTS.flatMap(walk).filter((f) => /\.(ts|tsx|d\.ts)$/.test(f));

let touched = 0;
let patched = 0;

for (const file of files) {
  let s;
  try {
    s = fs.readFileSync(file, "utf8");
  } catch {
    continue;
  }

  // Only consider files that define PageProps
  const defines =
    /\btype\s+PageProps\b/.test(s) ||
    /\binterface\s+PageProps\b/.test(s);

  if (!defines) continue;

  touched++;

  const before = s;

  // Replace the "params: Promise<any>" style with a tolerant union:
  // params: P | Promise<P>
  // Works for both type and interface forms (best-effort).
  s = s.replace(
    /\b(type|interface)\s+PageProps\s*(<[^>]*>)?\s*=?\s*\{\s*([\s\S]*?)\s*\}\s*;?/m,
    (m, kind, generics, body) => {
      const g = generics && generics.trim().length ? generics : "<P = any>";
      let newBody = body;

      // If params line exists, replace it; else add it.
      if (/\bparams\s*:/.test(newBody)) {
        newBody = newBody.replace(
          /\bparams\s*:\s*Promise\s*<\s*([^>]+)\s*>\s*;?/g,
          "params: $1 | Promise<$1>;"
        );

        // If someone used Promise<any> explicitly
        newBody = newBody.replace(
          /\bparams\s*:\s*Promise\s*<\s*any\s*>\s*;?/g,
          "params: P | Promise<P>;"
        );

        // If params is some non-promise object type, make it union too
        newBody = newBody.replace(
          /\bparams\s*:\s*([^;]+)\s*;?/g,
          (mm, t) => {
            const tt = t.trim();
            if (/^P(\s*\|\s*Promise<\s*P\s*>)?$/.test(tt)) return "params: P | Promise<P>;";
            if (/Promise\s*</.test(tt)) return `params: ${tt};`; // already promise/union
            return `params: ${tt} | Promise<${tt}>;`;
          }
        );
      } else {
        newBody = "params: P | Promise<P>;\n" + newBody;
      }

      // normalize spacing
      newBody = newBody
        .split("\n")
        .map((l) => l.trimEnd())
        .join("\n");

      if (kind === "type") {
        return `type PageProps${g} = {\n${newBody}\n};`;
      }
      return `interface PageProps${g} {\n${newBody}\n}`;
    }
  );

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    patched++;
    console.log("[patched]", file.replace(process.cwd() + path.sep, ""));
  }
}

if (touched === 0) {
  console.log("[fix-pageprops-once] No PageProps definition found. (Then errors are coming from another constraint.)");
} else {
  console.log(`[fix-pageprops-once] Found ${touched} PageProps definition file(s), patched ${patched}.`);
}
