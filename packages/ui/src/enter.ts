import { STAGGER } from "./motion";

/**
 * Entrada orquestada de la página: aparece con opacidad y 10 px hacia arriba,
 * escalonada por `step`. Es el único movimiento que no causa la persona.
 */
export const enterProps = (step: number) =>
  ({
    transition: { preset: "enter", delay: step * STAGGER },
    opacity: { default: 1, enter: 0 },
    y: { default: 0, enter: 10 },
  }) as const;
