"use client";

import { useState, useTransition } from "react";
import type { IdentifierKind, ScanState } from "@munin/core";
import { ScanForm } from "@munin/ui";
import { scan } from "../actions";

/** Conecta el formulario compartido con la Server Action de Next. */
export function WebScanForm() {
  const [state, setState] = useState<ScanState>({ status: "idle" });
  const [pending, startTransition] = useTransition();

  const onScan = (kind: IdentifierKind, value: string) =>
    startTransition(async () => setState(await scan(kind, value)));

  return <ScanForm onScan={onScan} state={state} pending={pending} />;
}
