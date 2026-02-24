import path from "node:path";
import fs from "node:fs";
import { Project, SyntaxKind } from "ts-morph";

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

function isPromiseTypeText(t) {
  return /^Promise\s*</.test(t.trim()) || /\|\s*Promise\s*</.test(t);
}

function wrapInPromise(typeText) {
  const t = typeText.trim();
  if (isPromiseTypeText(t)) return t;
  return `Promise<${t}>`;
}

function ensureResolved(sourceFile, fn) {
  const body = fn.getBody?.();
  if (!body) return { inserted: false, replaced: 0 };

  // Find property accesses like params.foo
  const propAccesses = body.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
    .filter((x) => x.getExpression().getText() === "params");

  const elemAccesses = body.getDescendantsOfKind(SyntaxKind.ElementAccessExpression)
    .filter((x) => x.getExpression().getText() === "params");

  const needsResolved = propAccesses.length > 0 || elemAccesses.length > 0;

  if (!needsResolved) return { inserted: false, replaced: 0 };

  // If already has "const resolved = await params" anywhere, just replace access expressions
  const already = body.getText().includes("const resolved = await params");
  if (!already) {
    body.insertStatements(0, `const resolved = await params;`);
  }

  // Replace params.xxx -> resolved.xxx
  let replaced = 0;
  for (const p of propAccesses) {
    p.getExpression().replaceWithText("resolved");
    replaced++;
  }
  for (const e of elemAccesses) {
    e.getExpression().replaceWithText("resolved");
    replaced++;
  }

  return { inserted: !already, replaced };
}

function fixParamsTypeOnFn(fn) {
  const params = fn.getParameters?.();
  if (!params || params.length === 0) return { changed: false, touched: false };

  const p0 = params[0];
  const p0Type = p0.getTypeNode();
  if (!p0Type) return { changed: false, touched: false };

  const typeText = p0Type.getText();

  // We only care about signatures like: ({ params }: { params: {...} })
  // So we search within the type text for "params:" and wrap its right side in Promise<...>
  if (!/params\s*:/.test(typeText)) return { changed: false, touched: false };

  let newTypeText = typeText;

  // Case A: params: { ... }
  newTypeText = newTypeText.replace(/params\s*:\s*\{([\s\S]*?)\}/m, (_m, inner) => {
    const innerTxt = `{${inner}}`;
    return `params: ${wrapInPromise(innerTxt)}`;
  });

  // Case B: params: ParamsType (identifier / generic / etc)
  newTypeText = newTypeText.replace(/params\s*:\s*([A-Za-z0-9_<>,\s\[\]\|]+)\s*([;}]?)/m, (m, t, tail) => {
    const tt = t.trim();
    if (tt.startsWith("Promise<") || tt.includes("| Promise<")) return m; // already ok
    return `params: ${wrapInPromise(tt)}${tail || ""}`;
  });

  if (newTypeText !== typeText) {
    p0.setType(newTypeText);
    return { changed: true, touched: true };
  }

  return { changed: false, touched: true };
}

const project = new Project({
  tsConfigFilePath: fs.existsSync("tsconfig.json") ? "tsconfig.json" : undefined,
  skipAddingFilesFromTsConfig: false,
});

const files = walk(ROOT).filter((f) => f.endsWith(path.sep + "page.tsx"));
files.forEach((f) => project.addSourceFileAtPathIfExists(f));

let changedFiles = 0;

for (const sf of project.getSourceFiles()) {
  const filePath = sf.getFilePath();
  if (!filePath.endsWith(path.sep + "page.tsx")) continue;

  let changed = false;

  // Default export function declarations
  const fns = [
    ...sf.getFunctions().filter((fn) => fn.isDefaultExport()),
    ...sf.getFunctions().filter((fn) => fn.getName() === "generateMetadata"),
  ];

  // Also handle: export default async function Page(...) {} where ts-morph sees it as FunctionDeclaration default export
  for (const fn of fns) {
    const { changed: c1 } = fixParamsTypeOnFn(fn);
    if (c1) changed = true;

    // If params is Promise now, insert resolved + replace accesses
    const res = ensureResolved(sf, fn);
    if (res.inserted || res.replaced > 0) changed = true;
  }

  // Handle exported const generateMetadata = async (...) => {...} (rare)
  const vars = sf.getVariableDeclarations();
  for (const vd of vars) {
    const name = vd.getName();
    if (name !== "generateMetadata") continue;
    const init = vd.getInitializer();
    if (!init) continue;
    if (init.getKind() !== SyntaxKind.ArrowFunction) continue;
    const af = init;
    const { changed: c2 } = fixParamsTypeOnFn(af);
    if (c2) changed = true;
    const res = ensureResolved(sf, af);
    if (res.inserted || res.replaced > 0) changed = true;
  }

  if (changed) {
    // backup once per file (simple .bak next to file)
    const bak = filePath + ".bak.paramsfix";
    if (!fs.existsSync(bak)) fs.writeFileSync(bak, sf.getFullText(), "utf8");
    changedFiles++;
  }
}

await project.save();
console.log(`[codemod-next16-params-tsmorph] Completed. Changed files: ${changedFiles}`);
