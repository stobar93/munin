"use client";

import { YStack } from "tamagui";
import { Subtitle, Title } from "../components";
import { enterProps } from "../enter";
import { MuninLogo } from "./munin-mark";

/** Encabezado de la página de inicio. Solo presentación. */
export function Hero() {
  return (
    <YStack gap="6" maxW={560}>
      <YStack {...enterProps(0)}>
        <MuninLogo />
      </YStack>
      <YStack gap="4">
        <Title {...enterProps(1)}>Mira dónde están tus datos y pide que los borren.</Title>
        <Subtitle {...enterProps(2)}>
          Busca tu correo, teléfono o cédula. Te mostramos en qué sitios aparecen y te ayudamos a
          pedir su eliminación con la Ley 1581 de 2012 (Habeas Data).
        </Subtitle>
      </YStack>
    </YStack>
  );
}
