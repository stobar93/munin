import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { maskIdentifier, parseIdentifier, type IdentifierKind } from "@munin/core";
import { Body, Card, Input, PrimaryButton, Row, Screen, Subtitle, Title, UIProvider } from "@munin/ui";

const KINDS: { kind: IdentifierKind; label: string }[] = [
  { kind: "email", label: "Correo" },
  { kind: "phone", label: "Teléfono" },
  { kind: "cedula", label: "Cédula" },
];

export default function App() {
  const [kind, setKind] = useState<IdentifierKind>("email");
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const onScan = () => {
    // Fase 3: aquí se llamará a la API de la web (el escaneo corre en el servidor).
    const parsed = parseIdentifier(kind, value);
    setMessage(parsed.ok ? `Listo para escanear ${maskIdentifier(parsed.identifier)}` : parsed.error);
  };

  return (
    <SafeAreaProvider>
    <UIProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Screen>
          <Title>Munin</Title>
          <Subtitle>¿Dónde están tus datos personales?</Subtitle>
          <Card>
            <Row>
              {KINDS.map((k) => (
                <PrimaryButton key={k.kind} size="sm" opacity={k.kind === kind ? 1 : 0.5} onPress={() => setKind(k.kind)}>
                  {k.label}
                </PrimaryButton>
              ))}
            </Row>
            <Input value={value} onChangeText={setValue} placeholder="Escribe tu dato" autoCapitalize="none" />
            <PrimaryButton onPress={onScan}>Buscar mis datos</PrimaryButton>
            {message && <Body>{message}</Body>}
          </Card>
        </Screen>
      </SafeAreaView>
      <StatusBar style="auto" />
    </UIProvider>
    </SafeAreaProvider>
  );
}
