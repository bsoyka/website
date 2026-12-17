// My brand colors and fonts, which this project's theme reads from here. The
// website and the brand guide (brand.bensoyka.net) each have a copy of this
// file, so change both together.
export const colors = {
  primary: {
    name: "Blue",
    hex: "#2f62b5",
    use: "Links, buttons, icons, and solid cards with white text",
  },
  secondary: {
    name: "Teal",
    hex: "#2fa9b8",
    use: "Small accents, like the bar under a page's main title. Too light for text",
  },
  dark: {
    name: "Ink",
    hex: "#04080f",
    use: "Text",
  },
  paper: {
    name: "Paper",
    hex: "#f5f1ec",
    use: "Page backgrounds, behind white cards",
  },
  sand: {
    name: "Sand",
    hex: "#dcd1c1",
    use: "Borders and dividers",
  },
  mist: {
    name: "Mist",
    hex: "#d8f0f2",
    use: "Cool tint for a highlighted card",
  },
  peach: {
    name: "Peach",
    hex: "#fde7d6",
    use: "Warm tint for a highlighted card",
  },
  ember: {
    name: "Ember",
    hex: "#b84600",
    use: "The one warm accent. Use it once per page or design",
  },
} as const;

/** What each part of a page uses, in light and dark mode */
export const roles = {
  page: { light: colors.paper.hex, dark: "#0a0f18", use: "Page background" },
  card: { light: "#ffffff", dark: "#151d2a", use: "Cards" },
  cool: { light: colors.mist.hex, dark: "#10323a", use: "Cool tinted card" },
  warm: { light: colors.peach.hex, dark: "#3a2315", use: "Warm tinted card" },
  field: { light: "#ffffff", dark: "#4a2f1f", use: "Boxes on a warm card" },
  line: { light: colors.sand.hex, dark: "#263244", use: "Borders" },
  ink: { light: colors.dark.hex, dark: "#eef2f8", use: "Text" },
  muted: { light: "#4b5563", dark: "#a3afc0", use: "Secondary text" },
  link: { light: colors.primary.hex, dark: "#8db4f7", use: "Links and icons" },
  accent: { light: colors.secondary.hex, dark: "#43bfce", use: "Accents" },
} as const;

/** Ben Soyka Photography's colors, in the order of its logo */
export const photographyColors = [
  { name: "Purple", light: "#593779", dark: "#8d5fb7" },
  { name: "Blue", light: "#0a7596", dark: "#1cbeef" },
  { name: "Yellow", light: "#c09000", dark: "#ffc823" },
  { name: "Orange", light: "#bb4715", dark: "#ea7543" },
  { name: "Red", light: "#b2211e", dark: "#e14f4c" },
  { name: "Magenta", light: "#af1160", dark: "#eb3791" },
] as const;

export const fonts = {
  display: {
    name: "Bricolage Grotesque",
    weights: [700],
    use: "Titles and big numbers, always bold",
  },
  sans: {
    name: "IBM Plex Sans",
    weights: [300, 400, 500, 600, 700],
    use: "Everything else",
  },
} as const;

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
