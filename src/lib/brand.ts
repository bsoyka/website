// My brand colors and fonts, which this project's theme reads from here. They
// live in the brand repo (bsoyka/bsoyka) as assets/brand.json, so changing them
// there rebuilds this site. If they can't be loaded, the build stops and the last
// deploy stays up.
interface Brand {
  colors: Record<
    | "primary"
    | "secondary"
    | "dark"
    | "paper"
    | "sand"
    | "mist"
    | "peach"
    | "ember",
    { name: string; hex: string }
  >;
  roles: Record<
    | "page"
    | "card"
    | "cool"
    | "warm"
    | "field"
    | "line"
    | "ink"
    | "muted"
    | "link"
    | "accent",
    { light: string; dark: string }
  >;
  photographyColors: { name: string; light: string; dark: string }[];
  fonts: Record<"display" | "sans", { name: string; weights: number[] }>;
}

const url = "https://assets.bensoyka.com/brand.json";
const response = await fetch(url);
if (!response.ok) throw new Error(`Couldn't load ${url}: ${response.status}`);
const brand: Brand = await response.json();

export const { colors, photographyColors, fonts } = brand;

// A role's light color can be the name of a brand color, like "paper"
const resolve = (color: string) =>
  color in colors ? colors[color as keyof Brand["colors"]].hex : color;

/** What each part of a page uses, in light and dark mode */
export const roles = Object.fromEntries(
  Object.entries(brand.roles).map(([key, { light, dark }]) => [
    key,
    { light: resolve(light), dark: resolve(dark) },
  ]),
) as Brand["roles"];

/** Where one of my brand fonts is published, like /font/ibm-plex-sans-400.woff2 */
export const fontUrl = (font: keyof Brand["fonts"], weight: number) => {
  const name = fonts[font].name.toLowerCase().replaceAll(" ", "-");
  return `https://assets.bensoyka.com/font/${name}-${weight}.woff2`;
};

const fontFace = (font: keyof Brand["fonts"], weight: number) => `@font-face {
  font-family: "${fonts[font].name}";
  font-weight: ${weight};
  font-display: swap;
  src: url("${fontUrl(font, weight)}") format("woff2");
}`;

/** Loads the weights this site uses */
export const fontFaces = [
  fontFace("display", 700),
  ...[400, 500, 600, 700].map((weight) => fontFace("sans", weight)),
].join("\n");

const declare = (theme: "light" | "dark", indent: string) =>
  Object.entries(roles)
    .map(([key, role]) => `${indent}--${key}: ${role[theme]};`)
    .join("\n");

/** CSS variables for every color and role, which follow the device's theme */
export const cssVariables = `:root {
  color-scheme: light dark;
${Object.entries(colors)
  .map(([key, { hex }]) => `  --brand-${key}: ${hex};`)
  .join("\n")}

${declare("light", "  ")}
}

@media (prefers-color-scheme: dark) {
  :root {
${declare("dark", "    ")}
  }
}`;
