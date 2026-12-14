import test from "node:test";
import assert from "node:assert/strict";
import { toCSV } from "../src/services/export.ts";

test("CSV UTF-8 con comas, comillas y fórmulas escapadas", () => {
  const csv = toCSV([{Nombre:'Año, "PC"', Valor:42}, {Nombre:"=2+2",Valor:0}]);
  assert.equal(csv, '\uFEFF"Nombre","Valor"\r\n"Año, ""PC""","42"\r\n"\'=2+2","0"');
});
