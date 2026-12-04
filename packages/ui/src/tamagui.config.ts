import { createV6Config } from "@tamagui/config/v6";
import { tokens as themeTokens } from "@tamagui/themes";
import { createTamagui } from "tamagui";
import { animations } from "./animations";
import { fonts } from "./fonts";
import { scales, themes } from "./theme";

const base = createV6Config({ themes, colorTokens: themeTokens.color, scales });

export const tamaguiConfig = createTamagui({ ...base, fonts, animations });

export type AppConfig = typeof tamaguiConfig;

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default tamaguiConfig;
