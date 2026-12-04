import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { maskIdentifier, parseIdentifier, type IdentifierKind, type ScanState } from "@munin/core";
import { ScanForm, Screen, Subtitle, Title, UIProvider } from "@munin/ui";

export default function App() {
  const [state, setState] = useState<ScanState>({ status: "idle" });

  // Fase 3: aquí se llamará a la API del backend (el escaneo corre en el servidor).
  // Por ahora solo valida en el dispositivo.
  const onScan = (kind: IdentifierKind, value: string) => {
    const parsed = parseIdentifier(kind, value);
    const now = new Date().toISOString();
    setState(
      parsed.ok
        ? {
            status: "done",
            masked: maskIdentifier(parsed.identifier),
            result: { startedAt: now, finishedAt: now, findings: [] },
          }
        : { status: "error", message: parsed.error },
    );
  };

  return (
    <SafeAreaProvider>
      <UIProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <Screen>
            <Title>Munin</Title>
            <Subtitle>¿Dónde están tus datos personales?</Subtitle>
            <ScanForm onScan={onScan} state={state} />
          </Screen>
        </SafeAreaView>
        <StatusBar style="auto" />
      </UIProvider>
    </SafeAreaProvider>
  );
}
