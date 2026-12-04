"use client";

import { Text, XStack, YStack } from "tamagui";

/** El ojo del cuervo: un círculo de tinta con el brillo violeta del iris. */
export function MuninMark({ size = 28 }: { size?: number }) {
  const iris = Math.round(size * 0.36);
  return (
    <YStack position="relative" w={size} h={size} rounded={size / 2} bg="color" aria-hidden>
      <YStack
        position="absolute"
        t={Math.round(size * 0.22)}
        r={Math.round(size * 0.2)}
        w={iris}
        h={iris}
        rounded={iris / 2}
        bg="iris-6"
      />
    </YStack>
  );
}

export function MuninLogo() {
  return (
    <XStack items="center" gap="2.5">
      <MuninMark />
      <Text fontFamily="heading" fontWeight="800" fontSize="xl" color="color" letterSpacing={-0.4}>
        Munin
      </Text>
    </XStack>
  );
}
