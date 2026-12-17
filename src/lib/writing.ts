import { getCollection } from "astro:content";
import { getLatestPosts } from "./medium";

/** The newest writing from both this site's notes and Medium, newest first */
export const getLatestWriting = async (count: number) => {
  const notes = (await getCollection("notes")).map(({ id, data }) => ({
    title: data.title,
    link: `/notes/${id}`,
    source: "Note",
    published: data.published,
    timeZone: "UTC", // Frontmatter dates are midnight UTC
  }));
  const posts = (await getLatestPosts(count)).map((post) => ({
    ...post,
    source: "Medium",
    timeZone: "America/Chicago",
  }));

  return [...notes, ...posts]
    .sort((a, b) => b.published.getTime() - a.published.getTime())
    .slice(0, count)
    .map(({ title, link, source, published, timeZone }) => ({
      title,
      link,
      source,
      date: published.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone,
      }),
    }));
};
