"use client";

import { Button, H1, H3, Paragraph, styled, XStack, YStack } from "tamagui";

/**
 * Componentes de Munin compartidos entre web (Next.js) y móvil (Expo).
 * Se construyen sobre Tamagui v3: en web generan DOM + CSS, en nativo vistas de React Native.
 * Nota: Tamagui v3 usa tokens sin "$" (ej. "4", "color-11") y solo shorthands (p, bg, items...).
 */

export const Screen = styled(YStack, {
  grow: 1,
  gap: "6",
  p: "6",
  bg: "background",
  maxW: 720,
  w: "100%",
  self: "center",
});

export const Title = styled(H1, { color: "color", fontSize: "4xl" });
export const Subtitle = styled(H3, { color: "color-11", fontSize: "xl" });
export const Body = styled(Paragraph, { color: "color-11" });

export const Card = styled(YStack, {
  p: "4",
  gap: "2",
  rounded: "4",
  borderWidth: 1,
  borderColor: "border-color",
  bg: "color-2",
});

export const Row = styled(XStack, { gap: "3", items: "center", flexWrap: "wrap" });

export const PrimaryButton = styled(Button, {
  bg: "accent-background",
  color: "accent-color",
});
