import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { policies } from "./lib/policies";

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

// My policies live in their own repo, so this site always builds with the latest
// versions. If one can't be loaded, the build stops and the last deploy stays up.
const policyPages = defineCollection({
  loader: {
    name: "policy-repo",
    load: async ({ store, parseData, renderMarkdown, generateDigest }) => {
      for (const id of Object.keys(policies)) {
        const url = `https://raw.githubusercontent.com/bsoyka/policy/main/${id}.md`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Couldn't load ${url}: ${response.status}`);
        }
        const text = await response.text();

        // The page shows the title and any date itself, so take them off the top
        const top = text.match(/^# (.+)\n+(?:_Last updated: (.+)_\n+)?/);
        if (!top) throw new Error(`${id}.md doesn't start with a title`);
        const [{ length }, title, updated] = top;
        const body = text.slice(length);

        const data = await parseData({ id, data: { title, updated } });
        const rendered = await renderMarkdown(body);
        store.set({ id, data, body, rendered, digest: generateDigest(text) });
      }
    },
  },
  schema: z.object({ title: z.string(), updated: z.string().optional() }),
});

export const collections = { notes, policies: policyPages };
