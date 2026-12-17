import { defineConfig, presetWebFonts, presetWind4 } from "unocss";
import { colors, cssVariables, fonts, roles } from "./src/lib/brand";

export default defineConfig({
  presets: [
    presetWind4(),
    presetWebFonts({
      provider: "bunny", // Privacy-friendly Google Fonts alternative
      fonts: {
        sans: { name: fonts.sans.name, weights: [...fonts.sans.weights] },
        display: {
          name: fonts.display.name,
          weights: [...fonts.display.weights],
        },
      },
    }),
  ],
  // For use in <style> blocks, such as var(--link)
  preflights: [{ getCSS: () => cssVariables }],
  theme: {
    colors: {
      ...Object.fromEntries(
        Object.entries(colors).map(([key, { hex }]) => [key, hex]),
      ),
      ...Object.fromEntries(
        Object.keys(roles).map((key) => [key, `var(--${key})`]),
      ),
    },
    font: {
      sans: "IBM Plex Sans, sans-serif",
      display: "Bricolage Grotesque, IBM Plex Sans, sans-serif",
    },
  },
  shortcuts: {
    "btn-primary":
      "p-2.5 bg-primary color-white rounded-lg hover:brightness-90 transition-[filter] duration-200",
    "btn-ember":
      "p-2.5 bg-ember color-white rounded-lg hover:brightness-90 transition-[filter] duration-200",
    "btn-icon":
      "inline-flex items-center justify-center w-11 h-11 bg-card color-ink rounded-full hover:bg-cool hover:color-link transition-colors duration-200",
    "btn-light":
      "inline-block p-2.5 bg-white color-dark font-medium rounded-lg hover:bg-mist transition-colors duration-200",
    "btn-primary-outline":
      "p-2.5 border border-link color-link rounded-lg hover:bg-link/10 transition-colors duration-200",
  },
});
