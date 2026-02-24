function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export type RssItem = {
  title: string;
  link: string;
  description: string;
  pubDateISO: string; // ISO
};

export function rssXml({
  title,
  description,
  link,
  items,
}: {
  title: string;
  description: string;
  link: string;
  items: RssItem[];
}) {
  const itemXml = items
    .map((it) => {
      return (
        `<item>` +
        `<title>${esc(it.title)}</title>` +
        `<link>${esc(it.link)}</link>` +
        `<guid>${esc(it.link)}</guid>` +
        `<description>${esc(it.description)}</description>` +
        `<pubDate>${new Date(it.pubDateISO).toUTCString()}</pubDate>` +
        `</item>`
      );
    })
    .join("");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0"><channel>` +
    `<title>${esc(title)}</title>` +
    `<description>${esc(description)}</description>` +
    `<link>${esc(link)}</link>` +
    itemXml +
    `</channel></rss>`
  );
}
