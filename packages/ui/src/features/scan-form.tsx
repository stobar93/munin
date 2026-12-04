"use client";

import { useState } from "react";
import type { IdentifierKind, ScanState } from "@munin/core";
import { AnimatePresence, Button, Label, Spinner, Text, XStack, YStack } from "tamagui";
import { Body, Caption, Field, Panel, PrimaryButton } from "../components";

const KINDS = [
  {
    kind: "email",
    label: "Correo",
    fieldLabel: "Tu correo",
    placeholder: "tu@correo.com",
    keyboardType: "email-address",
    inputMode: "email",
    autoComplete: "email",
  },
  {
    kind: "phone",
    label: "Teléfono",
    fieldLabel: "Tu número de celular",
    placeholder: "310 123 4567",
    keyboardType: "phone-pad",
    inputMode: "tel",
    autoComplete: "tel",
  },
  {
    kind: "cedula",
    label: "Cédula",
    fieldLabel: "Tu número de cédula",
    placeholder: "1.020.304.050",
    keyboardType: "number-pad",
    inputMode: "numeric",
    autoComplete: "off",
  },
] as const satisfies readonly {
  kind: IdentifierKind;
  label: string;
  fieldLabel: string;
  placeholder: string;
  keyboardType: string;
  inputMode: string;
  autoComplete: string;
}[];

const FIELD_ID = "munin-dato";
const TRACK_PADDING = 4;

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
  const [trackWidth, setTrackWidth] = useState(0);
  const index = KINDS.findIndex((k) => k.kind === kind);
  const current = KINDS[index] ?? KINDS[0];
  const segmentWidth = trackWidth > 0 ? (trackWidth - TRACK_PADDING * 2) / KINDS.length : 0;

  const submit = () => {
    if (!pending) onScan(kind, value);
  };

  return (
    <Panel>
      <YStack gap="3">
        <Text fontWeight="600" fontSize="base" color="color">
          ¿Qué quieres buscar?
        </Text>
        {/* Selector segmentado: el indicador se desliza al elegir (240 ms, ease-in-out). */}
        <XStack
          role="group"
          aria-label="Tipo de dato"
          position="relative"
          bg="color-3"
          rounded={14}
          p={TRACK_PADDING}
          onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        >
          {segmentWidth > 0 && (
            <YStack
              position="absolute"
              t={TRACK_PADDING}
              b={TRACK_PADDING}
              l={TRACK_PADDING}
              w={segmentWidth}
              rounded={10}
              bg="color-1"
              boxShadow="0 1px 2px rgba(23, 22, 43, 0.08), 0 2px 8px -2px rgba(23, 22, 43, 0.10)"
              transition="move"
              x={index * segmentWidth}
              aria-hidden
            />
          )}
          {KINDS.map((k) => {
            const selected = k.kind === kind;
            return (
              <Button
                key={k.kind}
                flex={1}
                h={40}
                rounded={10}
                bg="transparent"
                borderWidth={0}
                aria-pressed={selected}
                onPress={() => setKind(k.kind)}
                transition="press"
                scale={{ default: 1, press: 0.97 }}
                outlineColor="iris-7"
                outlineStyle="solid"
                outlineWidth={{ default: 0, "focus-visible": 2 }}
              >
                <Button.Text
                  fontWeight={selected ? "600" : "500"}
                  fontSize="sm"
                  color={selected ? "color" : "color-9"}
                >
                  {k.label}
                </Button.Text>
              </Button>
            );
          })}
        </XStack>
      </YStack>

      <YStack gap="2">
        <Label htmlFor={FIELD_ID} fontSize="sm" fontWeight="600" color="color-10" lineHeight="20px">
          {current.fieldLabel}
        </Label>
        <Field
          id={FIELD_ID}
          value={value}
          onChangeText={setValue}
          onSubmitEditing={submit}
          placeholder={current.placeholder}
          keyboardType={current.keyboardType}
          inputMode={current.inputMode}
          autoComplete={current.autoComplete}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        <Caption>Lo usamos solo para este escaneo y te lo mostramos enmascarado.</Caption>
      </YStack>

      <PrimaryButton
        onPress={submit}
        disabled={pending}
        aria-busy={pending}
        icon={pending ? <Spinner color="accent-color" /> : undefined}
      >
        {pending ? "Buscando…" : "Buscar mis datos"}
      </PrimaryButton>

      <YStack aria-live="polite">
        <AnimatePresence>
          {state.status === "error" && (
            <ResultBox key={`error-${state.message}`} tone="alerta">
              <Text color="alerta-9" fontSize="base" lineHeight="22px" fontWeight="500">
                {state.message}
              </Text>
            </ResultBox>
          )}
          {state.status === "done" && (
            <ResultBox key={`done-${state.masked}-${state.result.finishedAt}`} tone="brillo">
              <Text color="brillo-10" fontSize="base" lineHeight="22px" fontWeight="600">
                {state.result.findings.length === 0
                  ? `Escaneo listo para ${state.masked}`
                  : `Encontramos ${state.masked} en ${state.result.findings.length} sitios`}
              </Text>
              {state.result.findings.length === 0 && (
                <Body fontSize="sm" lineHeight="20px">
                  Aún no hay fuentes conectadas, por eso no hay hallazgos. Los detectores llegan en
                  la fase 1.
                </Body>
              )}
            </ResultBox>
          )}
        </AnimatePresence>
      </YStack>
    </Panel>
  );
}

/** Caja de resultado: entra desde 6 px abajo y 0.98 de escala, nunca desde cero. */
function ResultBox({ tone, children }: { tone: "alerta" | "brillo"; children: React.ReactNode }) {
  return (
    <YStack
      gap="1"
      p="4"
      rounded={14}
      bg={`${tone}-1`}
      borderWidth={1}
      borderColor={`${tone}-3`}
      transition="quick"
      opacity={{ default: 1, enter: 0, exit: 0 }}
      y={{ default: 0, enter: 6 }}
      scale={{ default: 1, enter: 0.98, exit: 0.98 }}
    >
      {children}
    </YStack>
  );
}
