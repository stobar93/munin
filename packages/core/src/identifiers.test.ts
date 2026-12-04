import { test } from "node:test";
import assert from "node:assert/strict";
import { maskIdentifier, parseCedula, parseColombianPhone, parseEmail } from "./identifiers.ts";

test("normaliza correos", () => {
  assert.deepEqual(parseEmail("  Ana@Correo.COM "), { ok: true, identifier: { kind: "email", value: "ana@correo.com" } });
  assert.equal(parseEmail("no-es-correo").ok, false);
});

test("normaliza teléfonos colombianos a E.164", () => {
  const r = parseColombianPhone("+57 310 123 4567");
  assert.ok(r.ok && r.identifier.value === "+573101234567");
  assert.ok(parseColombianPhone("601 234 5678").ok);
  assert.equal(parseColombianPhone("12345").ok, false);
});

test("valida cédulas", () => {
  const r = parseCedula("1.020.304.050");
  assert.ok(r.ok && r.identifier.value === "1020304050");
  assert.equal(parseCedula("12a45").ok, false);
});

test("enmascara identificadores", () => {
  assert.equal(maskIdentifier({ kind: "email", value: "ana@correo.com" }), "an***@correo.com");
  assert.equal(maskIdentifier({ kind: "cedula", value: "1020304050" }), "102*****50");
});
