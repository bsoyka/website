const FEED_URL = "https://medium.com/feed/@bsoyka";

export interface Post {
  title: string;
  link: string;
  date: string;
}

// Shown if the feed can't be reached, so a Medium outage never breaks a build.
const FALLBACK_POSTS: Post[] = [
  {
    title: "Building a Backup System for the Worst Day Possible",
    link: "https://bsoyka.medium.com/building-a-backup-system-for-the-worst-day-possible-8a62a847d239",
    date: "July 2026",
  },
  {
    title: "You Don’t Need To Wait for Digital Spring Cleaning",
    link: "https://medium.com/emporium/you-dont-need-to-wait-for-digital-spring-cleaning-b8c60124af64",
    date: "January 2026",
  },
  {
    title: "How This Tiny Company Is Taking Over the Python Ecosystem",
    link: "https://python.plainenglish.io/how-this-tiny-company-is-taking-over-the-python-ecosystem-b063f0383ba5",
    date: "January 2026",
  },
];

const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&amp;": "&",
};

function readTag(item: string, tag: string): string {
  const raw = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1];
  if (!raw) throw new Error(`Feed item has no <${tag}>`);

  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  if (cdata) return cdata[1].trim();

  return raw
    .replace(/&(?:lt|gt|quot|#39|apos|amp);/g, (entity) => ENTITIES[entity])
    .trim();
}

/** Get the newest posts from Medium, which lists them newest first. */
export async function getLatestPosts(count: number): Promise<Post[]> {
  try {
    const response = await fetch(FEED_URL, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const xml = await response.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
    if (items.length === 0) throw new Error("Feed has no items");

    return items.slice(0, count).map(([, item]) => {
      const link = new URL(readTag(item, "link"));
      link.search = ""; // Drop Medium's RSS tracking parameters

      return {
        title: readTag(item, "title"),
        link: link.href,
        date: new Date(readTag(item, "pubDate")).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
          timeZone: "America/Chicago",
        }),
      };
    });
  } catch (error) {
    console.warn("Using fallback posts, Medium feed failed:", error);
    return FALLBACK_POSTS.slice(0, count);
  }
}
