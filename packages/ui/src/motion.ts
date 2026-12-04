/**
 * Movimiento de Munin, compartido por web (CSS) y móvil (Reanimated).
 * Reglas (skills emil-design-eng y animate-expo en .claude/skills):
 * - Nunca ease-in en UI: salida fuerte (ease-out) para entrar y responder.
 * - Respuesta a un toque: 100–160 ms. Cambios pequeños de estado: ~200 ms.
 * - Solo una entrada orquestada al cargar; el resto responde a lo que hace la persona.
 * - Solo se animan transform y opacity (y colores en estados de foco/hover).
 */
export const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
export const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

export const motionPresets = {
  /** Retroalimentación al presionar (scale 0.97). */
  press: { type: "timing", duration: 140, easing: EASE_OUT },
  /** Cambios pequeños: foco, hover, color, aparición de un mensaje. */
  quick: { type: "timing", duration: 200, easing: EASE_OUT },
  /** Algo que se desplaza sobre la pantalla (el indicador de la pestaña). */
  move: { type: "timing", duration: 240, easing: EASE_IN_OUT },
  /** La entrada de la página al cargar, una sola vez. */
  enter: { type: "timing", duration: 420, easing: EASE_OUT },
} as const;

/** Retraso entre los elementos de la entrada inicial (ms). */
export const STAGGER = 70;
