import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// Built from the files in this folder plus the notes collection, so new pages
// and notes are included automatically.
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
    .filter((path) => !/^\/(404|500)$/.test(path) && !path.includes("["))
    .concat(notes.map((note) => `/notes/${note.id}`))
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
