import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { homePreview, notePreview } from "../../lib/preview";

export const getStaticPaths = (async () => {
  const notes = await getCollection("notes");
  return [
    { params: { name: "home" }, props: {} },
    ...notes.map((note) => ({
      params: { name: note.id },
      props: { title: note.data.title, summary: note.data.summary },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const image = props.title
    ? await notePreview(props.title, props.summary)
    : await homePreview();

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/png" },
  });
};
