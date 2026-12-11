import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { PANTALLAS } from "../../guia/pantallas";
import { CAPITULOS, PARTES } from "./guia";

const capturas = (id: string) => fileURLToPath(new URL(`../../../../docs/guia/capturas/${id}.png`, import.meta.url));

describe("guía de uso", () => {
  it("cada capítulo tiene id único, una parte que existe y al menos dos pasos", () => {
    const ids = CAPITULOS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CAPITULOS) {
      expect(PARTES.some((p) => p.id === c.parte), c.id).toBe(true);
      expect(c.pasos.length, c.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("cada capítulo tiene su pantalla en el programa de capturas y su imagen guardada", () => {
    for (const c of CAPITULOS) {
      expect(PANTALLAS.some((p) => p.id === c.pantalla), c.id).toBe(true);
      expect(existsSync(capturas(c.pantalla)), `falta docs/guia/capturas/${c.pantalla}.png`).toBe(true);
    }
  });

  it("el enlace «Practicar en la demo» lleva al mismo rol y pantalla que la captura", () => {
    for (const c of CAPITULOS.filter((x) => x.practicar)) {
      const p = PANTALLAS.find((x) => x.id === c.pantalla)!;
      expect(c.practicar, c.id).toBe(`#${p.rol}-${p.vista}`);
    }
  });

  it("los textos no prometen lo que Comando no hace (WhatsApp masivo, bots, resultados oficiales)", () => {
    const todo = JSON.stringify(CAPITULOS).toLowerCase();
    expect(todo).not.toMatch(/bot de whatsapp|envío masivo por whatsapp|resultado oficial de la elección/);
  });
});
