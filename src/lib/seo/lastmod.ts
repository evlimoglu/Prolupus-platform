import fs from "node:fs";
import path from "node:path";

/**
 * Returns YYYY-MM-DD.
 * Uses content-map.json if present; otherwise falls back to today.
 */
export function computeSiteLastmod(): string {
  try {
    const p = path.join(process.cwd(), "content-map.json");
    if (!fs.existsSync(p)) {
      return new Date().toISOString().slice(0, 10);
    }
    const raw = fs.readFileSync(p, "utf8");
    const data = JSON.parse(raw);

    // Heuristic: scan for date-like strings under keys commonly used
    const candidates: string[] = [];

    const walk = (x: any) => {
      if (!x) return;
      if (typeof x === "string") {
        // ISO date or ISO datetime
        if (/^\d{4}-\d{2}-\d{2}/.test(x)) candidates.push(x.slice(0, 10));
        return;
      }
      if (Array.isArray(x)) {
        for (const v of x) walk(v);
        return;
      }
      if (typeof x === "object") {
        for (const [k, v] of Object.entries(x)) {
          if (k.toLowerCase().includes("lastmod") || k.toLowerCase().includes("updated") || k.toLowerCase().includes("date")) {
            walk(v);
          } else {
            walk(v);
          }
        }
      }
    };

    walk(data);

    const filtered = candidates
      .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort(); // lex sort works for YYYY-MM-DD

    return filtered.length ? filtered[filtered.length - 1] : new Date().toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}
