import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.join(process.cwd(), "src", "app");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function sha1(s) {
  return crypto.createHash("sha1").update(s).digest("hex");
}

function backupOnce(file, before) {
  const bakDir = path.join(process.cwd(), ".codemod-bak");
  if (!fs.existsSync(bakDir)) fs.mkdirSync(bakDir);
  const key = file.replace(process.cwd(), "").replaceAll(path.sep, "__").replace(/^__/, "");
  const bak = path.join(bakDir, `${key}.${new Date().toISOString().replace(/[:.]/g, "-")}.bak`);
  fs.writeFileSync(bak, before, "utf8");
}

function replacePropsSig(s) {
  // Handles:
  // ({ params }: { params: { ... } })
  // ({ params } : { params : { ... } })
  // Also matches Params type: { params: Params } -> Promise<Params> (only when Params is object-ish is unknown; we still wrap)
  s = s.replace(
    /\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{\s*([\s\S]*?)\s*\}\s*\}\s*\)/gm,
    (_m, inner) => `({ params }: { params: Promise<{ ${inner} }> })`
  );

  // Handles: ({ params }: { params: Params })
  s = s.replace(
    /\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*([A-Za-z0-9_<>,\s]+)\s*\}\s*\)/gm,
    (_m, typeName) => `({ params }: { params: Promise<${typeName.trim()}> })`
  );

  return s;
}

function ensureResolvedInsertForFunction(s, fnName) {
  // Find async function blocks with ({ params } ...) and ensure `const resolved = await params;`
  // We insert right after the opening { of the function body.
  const re = new RegExp(
    `(export\\s+(?:default\\s+)?async\\s+function\\s+${fnName}\\s*\\(\\s*\\{\\s*params\\s*\\}[^\\)]*\\)\\s*\\{)`,
    "g"
  );

  s = s.replace(re, (m) => {
    // If already has await params right after, leave it; we’ll add later pass if needed
    return m;
  });

  // Now insert after the first { of any matching async function signature that takes params: Promise<...>
  const re2 = new RegExp(
    `(export\\s+(?:default\\s+)?async\\s+function\\s+${fnName}\\s*\\(\\s*\\{\\s*params\\s*\\}\\s*:\\s*\\{\\s*params\\s*:\\s*Promise<[^>]+>\\s*\\}\\s*\\)\\s*\\{)`,
    "g"
  );

  s = s.replace(re2, (m) => {
    return m + `\n  const resolved = await params;\n`;
  });

  return s;
}

function ensureResolvedForAnyAsyncParamsFn(s) {
  // 1) Convert prop signatures broadly
  s = replacePropsSig(s);

  // 2) For any async function that now has Promise params, ensure resolved insertion once.
  // We avoid double-inserting by checking if "const resolved = await params" already exists in file.
  if (!/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(s)) {
    // default export named function
    s = s.replace(
      /(export\s+default\s+async\s+function\s+[A-Za-z0-9_]+\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*Promise<[\s\S]*?>\s*\}\s*\)\s*\{)/m,
      "$1\n  const resolved = await params;\n"
    );

    // generateMetadata
    s = s.replace(
      /(export\s+async\s+function\s+generateMetadata\s*\(\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*Promise<[\s\S]*?>\s*\}\s*\)\s*\{)/m,
      "$1\n  const resolved = await params;\n"
    );
  }

  // 3) If file has resolved insert, rewrite params. -> resolved.
  if (/\bconst\s+resolved\s*=\s*await\s+params\s*;/.test(s)) {
    s = s.replace(/\bparams\./g, "resolved.");
  }

  return s;
}

function fixFile(file) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  // Only page.tsx
  if (!file.endsWith(path.sep + "page.tsx")) return false;

  // Only touch if it mentions params or generateMetadata; otherwise skip
  if (!/\bparams\b/.test(s) && !/generateMetadata/.test(s)) return false;

  s = ensureResolvedForAnyAsyncParamsFn(s);

  if (sha1(s) !== sha1(before)) {
    backupOnce(file, before);
    fs.writeFileSync(file, s, "utf8");
    return true;
  }
  return false;
}

const files = walk(ROOT).filter((p) => p.endsWith(path.sep + "page.tsx"));

let totalChanged = 0;

// Run multiple passes to reach a fixpoint
for (let pass = 1; pass <= 6; pass++) {
  let changedThisPass = 0;
  for (const f of files) {
    try {
      if (fixFile(f)) changedThisPass++;
    } catch (e) {
      console.error("[fix-next16-params-hammer] Failed:", f, e?.message || e);
    }
  }
  totalChanged += changedThisPass;
  console.log(`[fix-next16-params-hammer] pass ${pass}: changed ${changedThisPass}`);
  if (changedThisPass === 0) break;
}

console.log(`[fix-next16-params-hammer] Done. Total file-changes across passes: ${totalChanged}. Files scanned: ${files.length}`);
