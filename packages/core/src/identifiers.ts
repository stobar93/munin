/**
 * Identificadores personales que Munin busca en internet.
 * v1: correo, teléfono (Colombia) y cédula de ciudadanía.
 */
export type IdentifierKind = "email" | "phone" | "cedula";

export interface Identifier {
  kind: IdentifierKind;
  /** Valor normalizado (minúsculas, E.164, solo dígitos, etc.). */
  value: string;
}

export type ParseResult =
  | { ok: true; identifier: Identifier }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function parseEmail(input: string): ParseResult {
  const value = input.trim().toLowerCase();
  if (!EMAIL_RE.test(value)) return { ok: false, error: "Correo no válido" };
  return { ok: true, identifier: { kind: "email", value } };
}

/**
 * Normaliza un número colombiano a E.164 (+57XXXXXXXXXX).
 * Acepta celulares (10 dígitos, empiezan por 3) y fijos nacionales (60X + 7 dígitos).
 */
export function parseColombianPhone(input: string): ParseResult {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("57") && digits.length === 12) digits = digits.slice(2);
  const isMobile = /^3\d{9}$/.test(digits);
  const isLandline = /^60\d{8}$/.test(digits);
  if (!isMobile && !isLandline) return { ok: false, error: "Teléfono colombiano no válido" };
  return { ok: true, identifier: { kind: "phone", value: `+57${digits}` } };
}

/** Cédula de ciudadanía colombiana: entre 6 y 10 dígitos (se ignoran puntos y espacios). */
export function parseCedula(input: string): ParseResult {
  const value = input.replace(/[\s.,-]/g, "");
  if (!/^\d{6,10}$/.test(value)) return { ok: false, error: "Cédula no válida" };
  return { ok: true, identifier: { kind: "cedula", value } };
}

export function parseIdentifier(kind: IdentifierKind, input: string): ParseResult {
  switch (kind) {
    case "email":
      return parseEmail(input);
    case "phone":
      return parseColombianPhone(input);
    case "cedula":
      return parseCedula(input);
  }
}

/** Oculta parte del valor para mostrarlo o registrarlo sin exponerlo completo. */
export function maskIdentifier({ kind, value }: Identifier): string {
  if (kind === "email") {
    const [user = "", domain = ""] = value.split("@");
    return `${user.slice(0, 2)}***@${domain}`;
  }
  return `${value.slice(0, 3)}${"*".repeat(Math.max(value.length - 5, 0))}${value.slice(-2)}`;
}
