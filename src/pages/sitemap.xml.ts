import type { APIRoute } from "astro";

// Built from the files in this folder, so new pages are included automatically.
const pages = Object.keys(import.meta.glob("./**/*.astro"));

export const GET: APIRoute = () => {
  const urls = pages
    .map((file) =>
      file
        .replace(/^\.\//, "/")
        .replace(/\.astro$/, "/")
        .replace(/\/index\/$/, "/"),
    )
    .filter((path) => !/^\/(404|500)\/$/.test(path) && !path.includes("["))
    .sort()
    .map((path) => `  <url><loc>https://bensoyka.com${path}</loc></url>`);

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
