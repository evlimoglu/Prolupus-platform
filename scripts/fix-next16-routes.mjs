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
  const bak = file + ".bak.next16routefix." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

const methods = ["GET","POST","PUT","PATCH","DELETE","HEAD","OPTIONS"];
const methodRe = new RegExp(`export\\s+async\\s+function\\s+(${methods.join("|")})\\s*\\(([^)]*)\\)`, "g");

function fixSig(sig) {
  // We want: (request: Request, { params }: { params: Promise<{...}> })
  // If it already has { params }: { params: Promise<...> } keep.
  if (/params\s*:\s*Promise</.test(sig)) return sig;

  // Case: (request, context: { params: { ... } })
  sig = sig.replace(/context\s*:\s*\{\s*params\s*:\s*\{([\s\S]*?)\}\s*\}/m, `{ params }: { params: Promise<{${RegExp.$1}}> }`);

  // Case: (_req, { params }: { params: { ... } })
  sig = sig.replace(/\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{([\s\S]*?)\}\s*\}/m, `{ params }: { params: Promise<{${RegExp.$1}}> }`);

  // Case: second arg exists but unknown -> force generic record
  if (sig.split(",").length < 2) {
    // only one arg -> add context
    sig = sig.replace(/\)\s*$/, `, { params }: { params: Promise<Record<string, string>> })`);
  } else {
    // has second arg, but not matched above -> replace whole second arg with generic
    const parts = sig.split(",");
    const first = parts[0].trim();
    sig = `${first}, { params }: { params: Promise<Record<string, string>> }`;
  }

  return sig;
}

function ensureResolved(body) {
  if (!/\bparams\./.test(body)) return body;
  if (/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(body)) return body;
  // insert after first {
  return body.replace(/\{\s*\n/, "{\n  const resolved = await params;\n");
}

function replaceParams(body) {
  if (!/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(body)) return body;
  return body.replace(/\bparams\./g, "resolved.");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "route.ts"));
let changed = 0;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Fix signatures
  s = s.replace(methodRe, (m, method, args) => {
    const fixed = fixSig(args);
    return `export async function ${method}(${fixed})`;
  });

  // Ensure resolved inside any handler that uses params.
  // crude but effective: for each handler block, add resolved if params. used
  if (/\bexport\s+async\s+function\s+(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/.test(s)) {
    // best-effort: add resolved near start of file functions if params. appears
    s = s.replace(
      /(export\s+async\s+function\s+(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)[\s\S]*?\{)/g,
      (m) => ensureResolved(m)
    );
    s = replaceParams(s);
  }

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
  }
}

console.log(`[fix-next16-routes] changed ${changed} / ${files.length} route.ts files`);
