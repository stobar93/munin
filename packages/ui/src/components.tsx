"use client";

import { Button, H1, H2, Input, Paragraph, styled, Text, XStack, YStack } from "tamagui";

/**
 * Primitivas de Munin compartidas entre web (Next.js) y móvil (Expo).
 * Se construyen sobre Tamagui v3: en web generan DOM + CSS, en nativo vistas de React Native.
 * Nota: Tamagui v3 usa tokens sin "$" (ej. "4", "color-11") y solo shorthands (p, bg, items...).
 * Movimiento: presets de ./motion.ts ("press", "quick", "move", "enter").
 */

/** Contenedor de página: una columna legible, alineada a la izquierda. */
export const Screen = styled(YStack, {
  grow: 1,
  gap: { default: "10", md: "16" },
  px: { default: "5", md: "10" },
  pt: { default: "8", md: "12" },
  pb: "12",
  bg: "background",
  maxW: 1040,
  w: "100%",
  self: "center",
});

/** Titular principal, en Bricolage Grotesque. */
export const Title = styled(H1, {
  color: "color",
  fontFamily: "heading",
  fontWeight: "800",
  fontSize: { default: "4xl", md: "6xl" },
  lineHeight: { default: "42px", md: "62px" },
  letterSpacing: { default: -1, md: -2 },
});

export const SectionTitle = styled(H2, {
  color: "color",
  fontFamily: "heading",
  fontWeight: "700",
  fontSize: "2xl",
  lineHeight: "30px",
  letterSpacing: -0.5,
});

/** Se mantiene por compatibilidad: subtítulo de pantalla. */
export const Subtitle = styled(Paragraph, {
  color: "color-11",
  fontSize: "lg",
  lineHeight: "28px",
});

export const Body = styled(Paragraph, {
  color: "color-11",
  fontSize: "base",
  lineHeight: "24px",
});

export const Caption = styled(Text, {
  color: "color-8",
  fontSize: "sm",
  lineHeight: "20px",
});

/** Superficie elevada para el formulario. Sombra suave en web, borde fino en ambas. */
export const Panel = styled(YStack, {
  gap: "5",
  p: { default: "5", md: "7" },
  rounded: 20,
  bg: "color-1",
  borderWidth: 1,
  borderColor: "border-color",
  boxShadow: "0 1px 2px rgba(23, 22, 43, 0.04), 0 12px 32px -12px rgba(23, 22, 43, 0.12)",
});

/** Se mantiene por compatibilidad: tarjeta simple. */
export const Card = styled(YStack, {
  p: "4",
  gap: "2",
  rounded: 16,
  borderWidth: 1,
  borderColor: "border-color",
  bg: "color-1",
});

export const Row = styled(XStack, { gap: "3", items: "center", flexWrap: "wrap" });

/**
 * Botón principal. Al presionar se encoge a 0.97 en 140 ms: responde en el mismo
 * momento del toque, en web y en móvil.
 */
export const PrimaryButton = styled(Button, {
  bg: { default: "iris-9", hover: "iris-10", press: "iris-10" },
  color: "accent-color",
  borderWidth: 0,
  rounded: 14,
  h: 52,
  px: "6",
  fontWeight: "600",
  fontSize: "base",
  transition: "press",
  scale: { default: 1, press: 0.97 },
  outlineColor: "iris-7",
  outlineStyle: "solid",
  outlineOffset: 2,
  outlineWidth: { default: 0, "focus-visible": 3 },
  opacity: { default: 1, disabled: 0.7 },
});

/** Campo de texto grande, con anillo de foco animado. */
export const Field = styled(Input, {
  h: 56,
  px: "4",
  rounded: 14,
  fontSize: "lg",
  color: "color",
  bg: { default: "color-2", focus: "color-1" },
  borderWidth: 1,
  borderColor: { default: "border-color", hover: "border-color-hover", focus: "iris-9" },
  placeholderTextColor: "placeholder-color",
  transition: "quick",
  outlineWidth: 0,
});
