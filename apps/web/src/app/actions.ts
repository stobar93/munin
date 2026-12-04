"use server";

import {
  maskIdentifier,
  parseIdentifier,
  type IdentifierKind,
  type ScanState,
} from "@munin/core";

const KINDS: readonly IdentifierKind[] = ["email", "phone", "cedula"];

/**
 * Server action del escaneo. Corre solo en el servidor, así las llaves de APIs
 * y los datos del usuario nunca pasan por el navegador más de lo necesario.
 * Fase 1: aquí se conectarán los detectores (HIBP, búsquedas, directorios CO...).
 */
export async function scan(kind: IdentifierKind, value: string): Promise<ScanState> {
  // Los argumentos de una Server Action vienen del cliente: se validan siempre.
  if (!KINDS.includes(kind)) return { status: "error", message: "Elige qué quieres buscar" };

  const parsed = parseIdentifier(kind, String(value));
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const now = new Date().toISOString();
  return {
    status: "done",
    masked: maskIdentifier(parsed.identifier),
    result: { startedAt: now, finishedAt: now, findings: [] },
  };
}
