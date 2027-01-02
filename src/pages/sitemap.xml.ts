import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { policies } from "../lib/policies";

// Built from the files in this folder plus the notes and policies, so new
// ones are included automatically.
const pages = Object.keys(import.meta.glob("./**/*.astro"));

export const GET: APIRoute = async () => {
  const notes = await getCollection("notes");

  const paths = pages
    .map((file) =>
      file
        .replace(/^\.\//, "/")
        .replace(/\.astro$/, "")
        .replace(/\/index$/, "/"),
    )
    // Mockups are drafts, so they stay out
    .filter(
      (path) =>
        !/^\/(404|500)$/.test(path) &&
        !path.includes("[") &&
        !path.startsWith("/mockups"),
    )
    .concat(notes.map((note) => `/notes/${note.id}`))
    .concat(Object.values(policies).map(({ slug }) => `/${slug}`))
    .sort();

  const urls = paths.map(
    (path) => `  <url><loc>https://bensoyka.com${path}</loc></url>`,
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
};
