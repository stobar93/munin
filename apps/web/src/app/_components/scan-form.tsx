"use client";

import { useActionState, useState } from "react";
import type { IdentifierKind } from "@munin/core";
import { Body, Card, Input, PrimaryButton, Row, Spinner } from "@munin/ui";
import { scan, type ScanState } from "../actions";

const KINDS: { kind: IdentifierKind; label: string; placeholder: string }[] = [
  { kind: "email", label: "Correo", placeholder: "tu@correo.com" },
  { kind: "phone", label: "Teléfono", placeholder: "310 123 4567" },
  { kind: "cedula", label: "Cédula", placeholder: "1.020.304.050" },
];

export function ScanForm() {
  const [kind, setKind] = useState<IdentifierKind>("email");
  const [state, action, pending] = useActionState<ScanState, FormData>(scan, { status: "idle" });
  const current = KINDS.find((k) => k.kind === kind)!;

  return (
    <form action={action}>
      <Card>
        <Row>
          {KINDS.map((k) => (
            <PrimaryButton
              key={k.kind}
              size="sm"
              opacity={k.kind === kind ? 1 : 0.5}
              onPress={() => setKind(k.kind)}
            >
              {k.label}
            </PrimaryButton>
          ))}
        </Row>
        <input type="hidden" name="kind" value={kind} />
        <Input name="value" placeholder={current.placeholder} />
        <PrimaryButton type="submit" disabled={pending}>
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
    </form>
  );
}
