import { fonts as v6Fonts } from "@tamagui/config/v6";

// Móvil: cada peso es una familia distinta (las registra useFonts en apps/mobile/App.tsx).
export const fonts = {
  ...v6Fonts,
  heading: {
    ...v6Fonts.heading,
    family: "BricolageGrotesque_700Bold",
    weight: { ...v6Fonts.heading.weight, 0: "700" },
    face: {
      700: { normal: "BricolageGrotesque_700Bold" },
      800: { normal: "BricolageGrotesque_800ExtraBold" },
    },
  },
};
