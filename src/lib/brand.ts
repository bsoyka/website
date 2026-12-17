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
