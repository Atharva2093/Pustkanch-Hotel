import { site } from "@/data/site";

// Latest uploads (YouTube returns the newest 15) from the channel's public RSS feed, read at build time.
// Any failure returns [] so the build never breaks; the live playlist player still shows new uploads.
export async function channelUploads() {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtube.channelId}`, { cache: "force-cache" });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      platform: "youtube",
      id: e.match(/<yt:videoId>([^<]+)/)?.[1],
      title: decode(e.match(/<title>([^<]*)/)?.[1] ?? ""),
      channel: "Pustakanch Hotel",
      date: e.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1],
      short: /\/shorts\//.test(e),
    })).filter((v) => v.id);
  } catch {
    return [];
  }
}

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// Channel uploads + the curated list, without duplicates, newest first.
export function mergeVideos(uploads, curated) {
  const seen = new Set();
  return [...uploads, ...curated]
    .filter((v) => { const k = `${v.platform}-${v.id}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}
