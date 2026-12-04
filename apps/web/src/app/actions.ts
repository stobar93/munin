"use server";

import { maskIdentifier, parseIdentifier, type IdentifierKind, type ScanResult } from "@munin/core";

export type ScanState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; masked: string; result: ScanResult };

/**
 * Server action del escaneo. Corre solo en el servidor, así las llaves de APIs
 * y los datos del usuario nunca pasan por el navegador más de lo necesario.
 * Fase 1: aquí se conectarán los detectores (HIBP, búsquedas, directorios CO...).
 */
export async function scan(_prev: ScanState, formData: FormData): Promise<ScanState> {
  const kind = formData.get("kind") as IdentifierKind | null;
  const value = String(formData.get("value") ?? "");
  if (!kind) return { status: "error", message: "Elige qué quieres buscar" };

  const parsed = parseIdentifier(kind, value);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const now = new Date().toISOString();
  return {
    status: "done",
    masked: maskIdentifier(parsed.identifier),
    result: { startedAt: now, finishedAt: now, findings: [] },
  };
}
