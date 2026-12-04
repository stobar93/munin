import { createAnimations } from "@tamagui/animations-css";
import { motionPresets } from "./motion";

// Web: transiciones CSS puras, sin JavaScript por cuadro.
export const animations = createAnimations(motionPresets);
