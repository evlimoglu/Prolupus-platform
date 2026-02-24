import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "app");
const METHODS = ["GET","POST","PUT","PATCH","DELETE","HEAD","OPTIONS"];

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (["node_modules", ".next", ".git"].includes(ent.name)) continue;
      out.push(...walk(p));
    } else out.push(p);
  }
  return out;
}

function backup(file, content) {
  const bak = file + ".bak.routefix." + new Date().toISOString().replace(/[:.]/g, "-");
  fs.writeFileSync(bak, content, "utf8");
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "route.ts"));
let changed = 0;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  for (const m of METHODS) {
    const re = new RegExp(`export\\s+async\\s+function\\s+${m}\\s*\\(([^)]*)\\)`, "g");
    s = s.replace(re, (_mm, args) => {
      // if already Promise params, keep
      if (/params\s*:\s*Promise</.test(args)) return `export async function ${m}(${args})`;

      // normalize to: (request: Request, { params }: { params: Promise<Record<string,string>> })
      const parts = args.split(",");
      const first = (parts[0] || "_request: Request").trim() || "_request: Request";
      return `export async function ${m}(${first}, { params }: { params: Promise<Record<string, string>> })`;
    });
  }

  // If file uses resolved. but doesn't declare it, add at top of first handler body
  if (/\bresolved\./.test(s) && !/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(s)) {
    s = s.replace(/(export\s+async\s+function\s+(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)[\s\S]*?\{\s*\n)/m, `$1  const resolved = await params;\n`);
  }

  if (s !== before) {
    backup(file, before);
    fs.writeFileSync(file, s, "utf8");
    changed++;
  }
}

console.log(`[normalize-routes-once] changed ${changed} routes`);
