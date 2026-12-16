import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Short, standalone pages at /notes/[slug]. Keep these as plain Markdown so the
// folder can move to its own repo later.
const notes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

export const collections = { notes };
