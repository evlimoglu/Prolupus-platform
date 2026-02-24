import { SITE } from "@/lib/seo/site";

export const runtime = "nodejs";

async function check(url: string) {
  try {
    const res = await fetch(url, { method: "GET" });
    const ct = res.headers.get("content-type") ?? "";
    // OG endpoint returns binary; measure bytes instead of UTF-8 chars.
    const length = ct.startsWith("image/") ? (await res.arrayBuffer()).byteLength : (await res.text()).length;
    return {
      url,
      ok: res.ok,
      status: res.status,
      contentType: ct,
      length,
    };
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    return {
      url,
      ok: false,
      status: 0,
      contentType: "",
      length: 0,
      error: message,
    };
  }
}

export async function GET(_request: Request) {
  const base = SITE.url.replace(/\/$/, "");

  const targets = [
    `${base}/robots.txt`,
    `${base}/sitemap-index.xml`,
    `${base}/sitemap-core.xml`,
    `${base}/sitemap-authority.xml`,
    `${base}/api/og?title=Prolupus&desc=Radio%20Recording%20Architecture`,
  ];

  const results = await Promise.all(targets.map(check));

  const summary = {
    base,
    timestamp: new Date().toISOString(),
    allOk: results.every((r) => r.ok),
    results,
  };

  return new Response(JSON.stringify(summary, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
