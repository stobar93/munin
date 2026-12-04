import { createAnimations } from "@tamagui/animations-reanimated";
import { motionPresets } from "./motion";

// Móvil: Reanimated corre las animaciones en el hilo de UI.
// Respeta "Reducir movimiento" del sistema (ReduceMotion.System es el valor por defecto).
export const animations = createAnimations(motionPresets);
