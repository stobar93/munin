import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { maskIdentifier, parseIdentifier, type IdentifierKind, type ScanState } from "@munin/core";
import { HomeView, palette, ScanForm, ScrollView, UIProvider } from "@munin/ui";

export default function App() {
  const [state, setState] = useState<ScanState>({ status: "idle" });
  // Misma fuente de titulares que la web (packages/ui/assets/fonts).
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_700Bold: require("@munin/ui/assets/fonts/BricolageGrotesque_700Bold.ttf"),
    BricolageGrotesque_800ExtraBold: require("@munin/ui/assets/fonts/BricolageGrotesque_800ExtraBold.ttf"),
  });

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

  // Mientras cargan las fuentes se mantiene la pantalla de inicio (evita el salto de tipografía).
  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <UIProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: palette.niebla }}>
          <ScrollView keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic">
            <HomeView scanForm={<ScanForm onScan={onScan} state={state} />} />
          </ScrollView>
        </SafeAreaView>
        <StatusBar style="dark" />
      </UIProvider>
    </SafeAreaProvider>
  );
}
