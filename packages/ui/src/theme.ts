import { themes as baseThemes } from "@tamagui/config/v6";

/**
 * Paleta de Munin. Munin es el cuervo de la memoria: vuela sobre el mundo y vuelve
 * contando lo que vio. De ahí salen los colores:
 * - "niebla": fondo frío y claro, como el cielo por donde vuela.
 * - "plumaje": tinta azul violeta casi negra para el texto.
 * - "iris": el brillo violeta de las plumas de cuervo, color de acción.
 * - "brillo": verde azulado del mismo brillo, para lo que salió bien.
 * - "alerta": rojo para errores y datos expuestos.
 */
export const palette = {
  niebla: "#F3F4F8",
  superficie: "#FFFFFF",
  plumaje: "#17162B",
  iris: "#4A3AD9",
  brillo: "#0B7468",
  alerta: "#B3302A",
} as const;

type Scale = readonly [string, string, string, string, string, string, string, string, string, string, string, string];

const iris: Scale = ["#F8F7FF", "#F1EFFF", "#E5E1FE", "#D6D0FC", "#C2B9F8", "#A79CF1", "#8677E8", "#6656DF", "#4A3AD9", "#3F30C2", "#3326A0", "#1E1760"];
const brillo: Scale = ["#F2FBF9", "#E3F6F2", "#C9EDE5", "#A7E0D4", "#7BCDBD", "#4BB5A1", "#22998A", "#0F8577", "#0B7468", "#095F56", "#074A43", "#052E2A"];
const alerta: Scale = ["#FFF7F6", "#FEECEA", "#FCD9D5", "#F8BDB6", "#F19A90", "#E5756A", "#D6544A", "#C2362F", "#B3302A", "#8B2520", "#6B1C18", "#3F100E"];

const reversed = (s: Scale) => [...s].reverse() as unknown as Scale;

/** Escalas de 12 pasos: quedan como claves de tema `iris-1` … `iris-12`, etc. */
export const scales = {
  iris: { light: iris, dark: reversed(iris) },
  brillo: { light: brillo, dark: reversed(brillo) },
  alerta: { light: alerta, dark: reversed(alerta) },
};

/** Neutros fríos con un toque violeta, del más claro (1) al más oscuro (11). */
const lightOverrides = {
  "color-1": palette.superficie,
  "color-2": "#F7F7FB",
  "color-3": "#ECECF3",
  "color-4": "#E1E1EB",
  "color-5": "#D3D3E0",
  "color-6": "#BDBDCF",
  "color-7": "#9C9CB3",
  "color-8": "#76758F",
  "color-9": "#5A5973",
  "color-10": "#3E3D55",
  "color-11": "#4A4962",
  background: palette.niebla,
  "background-hover": palette.superficie,
  "background-press": "#ECECF3",
  "background-focus": palette.superficie,
  "background-active": palette.superficie,
  "border-color": "#E1E1EB",
  "border-color-hover": "#D3D3E0",
  "border-color-press": "#D3D3E0",
  "border-color-focus": palette.iris,
  color: palette.plumaje,
  "color-hover": palette.plumaje,
  "color-press": palette.plumaje,
  "color-focus": palette.plumaje,
  "placeholder-color": "#76758F",
  "outline-color": palette.iris,
  "shadow-color": "rgba(23, 22, 43, 0.08)",
  "accent-background": palette.iris,
  "accent-color": palette.superficie,
};

export const themes = {
  ...baseThemes,
  light: { ...baseThemes.light, ...lightOverrides },
};
