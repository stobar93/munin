import { fonts as v6Fonts } from "@tamagui/config/v6";

// Web: la fuente la carga Next (next/font/local) y la expone en la variable --font-display.
export const fonts = {
  ...v6Fonts,
  heading: {
    ...v6Fonts.heading,
    family: 'var(--font-display), "Bricolage Grotesque", system-ui, sans-serif',
    weight: { ...v6Fonts.heading.weight, 0: "700" },
  },
};
