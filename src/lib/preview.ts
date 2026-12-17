import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { colors, fonts } from "./brand";

// Draws link preview images during the build. The photos are always the newest
// ones in the brand repo (bsoyka/bsoyka), so a new photo needs a new build.
const photos = {
  portrait: "https://assets.bensoyka.com/photo/casual.jpg?s=1024",
  headshot: "https://assets.bensoyka.com/photo/professional.jpg?s=256",
};

const size = { width: 1200, height: 630 };

const downloads = new Map<string, Promise<Buffer>>();

const getPhoto = (name: keyof typeof photos) => {
  const download =
    downloads.get(name) ??
    fetch(photos[name]).then(async (response) => {
      if (!response.ok) {
        throw new Error(`Couldn't load the ${name}: HTTP ${response.status}`);
      }
      return Buffer.from(await response.arrayBuffer());
    });
  downloads.set(name, download);
  return download;
};

/** Changes with the photos, so that apps don't keep showing an old preview */
export const photoVersion = async () =>
  createHash("sha256")
    .update(await getPhoto("portrait"))
    .update(await getPhoto("headshot"))
    .digest("hex")
    .slice(0, 8);

const require = createRequire(import.meta.url);
const font = (file: string) =>
  readFile(require.resolve(`@fontsource/${file}-normal.woff`));

type Node = { type: string; props: Record<string, unknown> };

const element = (
  style: Record<string, unknown>,
  ...children: (Node | string)[]
): Node => ({
  type: "div",
  props: {
    style: { display: "flex", ...style },
    children: children.length === 1 ? children[0] : children,
  },
});

const photo = async (
  name: keyof typeof photos,
  style: Record<string, unknown>,
): Promise<Node> => ({
  type: "img",
  props: {
    src: `data:image/jpeg;base64,${(await getPhoto(name)).toString("base64")}`,
    style: { objectFit: "cover", ...style },
  },
});

const bar = () =>
  element({
    width: 132,
    height: 13,
    flexShrink: 0,
    borderRadius: 13,
    backgroundColor: colors.secondary.hex,
  });

const title = (text: string, fontSize: number) =>
  element(
    {
      fontFamily: fonts.display.name,
      fontWeight: 700,
      fontSize,
      lineHeight: 1.02,
      letterSpacing: "-0.025em",
    },
    text,
  );

const draw = async (content: Node) => {
  const svg = await satori(content as never, {
    ...size,
    fonts: [
      {
        name: fonts.display.name,
        weight: 700,
        data: await font(
          "bricolage-grotesque/files/bricolage-grotesque-latin-700",
        ),
      },
      {
        name: fonts.sans.name,
        weight: 400,
        data: await font("ibm-plex-sans/files/ibm-plex-sans-latin-400"),
      },
      {
        name: fonts.sans.name,
        weight: 600,
        data: await font("ibm-plex-sans/files/ibm-plex-sans-latin-600"),
      },
    ],
  });
  return new Resvg(svg).render().asPng();
};

const base = {
  ...size,
  boxSizing: "border-box",
  color: colors.dark.hex,
  fontFamily: fonts.sans.name,
};

export const homePreview = async () =>
  draw(
    element(
      { ...base, backgroundColor: "#ffffff" },
      element(
        {
          flex: 1,
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          gap: 32,
          boxSizing: "border-box",
        },
        title("Ben Soyka", 122),
        bar(),
        element(
          { fontSize: 37, lineHeight: 1.3 },
          "Computer science, photography, and plenty of side quests",
        ),
        element(
          { fontSize: 30, fontWeight: 600, color: colors.primary.hex },
          "bensoyka.com",
        ),
      ),
      await photo("portrait", { width: 456, height: 630 }),
    ),
  );

export const notePreview = async (name: string, summary: string) =>
  draw(
    element(
      {
        ...base,
        backgroundColor: colors.paper.hex,
        flexDirection: "column",
        justifyContent: "center",
        padding: 72,
        gap: 32,
      },
      title(name, name.length > 60 ? 72 : 88),
      bar(),
      element({ fontSize: 37, lineHeight: 1.3 }, summary),
      element(
        { alignItems: "center", gap: 20, fontSize: 30, fontWeight: 600 },
        await photo("headshot", {
          width: 100,
          height: 100,
          borderRadius: 55,
          border: `5px solid ${colors.secondary.hex}`,
        }),
        "A note by Ben Soyka",
      ),
    ),
  );
