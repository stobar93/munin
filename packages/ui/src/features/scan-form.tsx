"use client";

import { useState } from "react";
import type { IdentifierKind, ScanState } from "@munin/core";
import { Input, Spinner } from "tamagui";
import { Body, Card, PrimaryButton, Row } from "../components";

const KINDS: { kind: IdentifierKind; label: string; placeholder: string }[] = [
  { kind: "email", label: "Correo", placeholder: "tu@correo.com" },
  { kind: "phone", label: "Teléfono", placeholder: "310 123 4567" },
  { kind: "cedula", label: "Cédula", placeholder: "1.020.304.050" },
];

export interface ScanFormProps {
  /** Se llama al enviar. Cada app decide cómo escanear (Server Action en web, API en móvil). */
  onScan: (kind: IdentifierKind, value: string) => void;
  /** Resultado del último escaneo, controlado por la app que envuelve el formulario. */
  state: ScanState;
  pending?: boolean;
}

/**
 * Formulario de escaneo compartido entre web y móvil. Solo presentación:
 * guarda lo que el usuario escribe y delega el escaneo a `onScan`.
 */
export function ScanForm({ onScan, state, pending = false }: ScanFormProps) {
  const [kind, setKind] = useState<IdentifierKind>("email");
  const [value, setValue] = useState("");
  const current = KINDS.find((k) => k.kind === kind)!;

  const submit = () => {
    if (!pending) onScan(kind, value);
  };

  return (
    <Card>
      <Row>
        {KINDS.map((k) => (
          <PrimaryButton
            key={k.kind}
            size="sm"
            opacity={k.kind === kind ? 1 : 0.5}
            aria-pressed={k.kind === kind}
            onPress={() => setKind(k.kind)}
          >
            {k.label}
          </PrimaryButton>
        ))}
      </Row>
      <Input
        value={value}
        onChangeText={setValue}
        onSubmitEditing={submit}
        placeholder={current.placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        aria-label={`${current.label} a buscar`}
      />
      <PrimaryButton onPress={submit} disabled={pending}>
        {pending ? <Spinner /> : "Buscar mis datos"}
      </PrimaryButton>
      {state.status === "error" && <Body color="red">{state.message}</Body>}
      {state.status === "done" && (
        <Body>
          Escaneo de {state.masked} listo: {state.result.findings.length} hallazgos. (Los
          detectores llegan en la fase 1.)
        </Body>
      )}
    </Card>
  );
}
