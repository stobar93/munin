import type { IdentifierKind } from "./identifiers.ts";

/** Tipo de fuente donde pueden aparecer datos personales. */
export type SourceCategory =
  | "breach" // filtraciones de datos (ej. Have I Been Pwned)
  | "search-engine" // resultados indexados (Google, Bing)
  | "people-search" // directorios / buscadores de personas
  | "public-registry" // registros públicos (RUES, SECOP, Rama Judicial...)
  | "social" // redes sociales
  | "data-broker" // bases comerciales / centrales de riesgo
  | "messaging"; // apps tipo identificador de llamadas

/** Cómo se solicita la eliminación en esa fuente (fase 2). */
export type RemovalMethod =
  | "habeas-data-email" // solicitud formal Ley 1581 al responsable
  | "web-form" // formulario de opt-out
  | "search-deindex" // solicitud de desindexación al buscador
  | "not-removable"; // registro público / legal: solo informativo

export interface SourceDefinition {
  id: string;
  name: string;
  url: string;
  category: SourceCategory;
  country: "CO" | "LATAM" | "GLOBAL";
  searchableBy: IdentifierKind[];
  removal: RemovalMethod;
  /** ¿Tiene API gratuita o se consulta manual/scraping? */
  access: "free-api" | "paid-api" | "manual" | "scraping";
  notes?: string;
}

export type FindingStatus = "found" | "not-found" | "error" | "manual-check";

export interface Finding {
  sourceId: string;
  identifierKind: IdentifierKind;
  status: FindingStatus;
  url?: string;
  /** Qué datos se encontraron (ej. "nombre, teléfono, dirección"). */
  exposedFields?: string[];
  detail?: string;
  checkedAt: string;
}

export interface ScanResult {
  startedAt: string;
  finishedAt: string;
  findings: Finding[];
}

/** Estado de un escaneo tal como lo muestra la UI (web y móvil). */
export type ScanState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; masked: string; result: ScanResult };
