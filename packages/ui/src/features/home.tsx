"use client";

import type { ReactNode } from "react";
import { Separator, YStack } from "tamagui";
import { Caption, Screen } from "../components";
import { enterProps } from "../enter";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";

export interface HomeViewProps {
  /** El formulario conectado por cada app (Server Action en web, API en móvil). */
  scanForm: ReactNode;
}

/**
 * Pantalla de inicio completa, igual en web y móvil. Solo presentación:
 * cada app le pasa su `ScanForm` ya conectado.
 */
export function HomeView({ scanForm }: HomeViewProps) {
  return (
    <Screen>
      <YStack
        gap={{ default: "8", lg: "16" }}
        flexDirection={{ default: "column", lg: "row" }}
        items={{ default: "stretch", lg: "center" }}
      >
        <YStack flex={{ lg: 1 }}>
          <Hero />
        </YStack>
        <YStack {...enterProps(3)} flex={{ lg: 1 }} maxW={{ lg: 460 }}>
          {scanForm}
        </YStack>
      </YStack>
      <Separator borderColor="border-color" />
      <HowItWorks />
      <Caption>Munin te ayuda a ejercer tu derecho de Habeas Data en Colombia.</Caption>
    </Screen>
  );
}
