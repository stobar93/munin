"use client";

import { Text, XStack, YStack } from "tamagui";
import { Body, SectionTitle } from "../components";

// Es una secuencia real (buscar, ver, pedir), por eso los pasos van numerados.
const STEPS = [
  {
    title: "Buscamos",
    body: "Revisamos filtraciones conocidas, buscadores y directorios públicos de Colombia.",
  },
  {
    title: "Te mostramos",
    body: "Ves cada sitio donde aparece tu dato, siempre enmascarado.",
  },
  {
    title: "Pedimos que lo borren",
    body: "Preparamos la solicitud de eliminación según la Ley 1581 y le hacemos seguimiento.",
  },
] as const;

export function HowItWorks() {
  return (
    <YStack gap="6" aria-label="Cómo funciona">
      <SectionTitle>Cómo funciona</SectionTitle>
      <YStack gap={{ default: "6", md: "8" }} flexDirection={{ default: "column", md: "row" }}>
        {STEPS.map((step, i) => (
          <XStack key={step.title} gap="4" flex={{ md: 1 }} items="flex-start">
            <YStack w={36} h={36} rounded={18} bg="iris-2" items="center" justify="center">
              <Text fontFamily="heading" fontWeight="800" fontSize="base" color="iris-10">
                {i + 1}
              </Text>
            </YStack>
            <YStack gap="1" flex={1}>
              <Text fontWeight="600" fontSize="lg" color="color">
                {step.title}
              </Text>
              <Body>{step.body}</Body>
            </YStack>
          </XStack>
        ))}
      </YStack>
    </YStack>
  );
}
