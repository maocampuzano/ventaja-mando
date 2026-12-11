import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { PANTALLAS } from "../../guia/pantallas";
import { CAPITULOS, PARTES } from "./guia";
import { GUIAS, enlacePractica } from "./guias";

const capturas = (id: string) => fileURLToPath(new URL(`../../public/guia/${id}.jpg`, import.meta.url));

describe("guía de uso", () => {
  it("cada capítulo tiene id único, una parte que existe y al menos dos pasos", () => {
    const ids = CAPITULOS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CAPITULOS) {
      expect(PARTES.some((p) => p.id === c.parte), c.id).toBe(true);
      expect(c.pasos.length, c.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("cada capítulo con pantalla la tiene en el programa de capturas y su imagen guardada", () => {
    for (const c of CAPITULOS.filter((x) => x.pantalla)) {
      expect(PANTALLAS.some((p) => p.id === c.pantalla), c.id).toBe(true);
      expect(existsSync(capturas(c.pantalla!)), `falta apps/web/public/guia/${c.pantalla}.jpg`).toBe(true);
    }
  });

  it("los capítulos de los módulos explican su papel en la campaña; los de conceptos traen profundidad", () => {
    for (const c of CAPITULOS.filter((x) => x.pantalla && x.parte !== "empezar" && x.parte !== "administrar")) {
      expect(c.papel, `${c.id} no explica su papel en la campaña`).toBeTruthy();
    }
    for (const c of CAPITULOS.filter((x) => x.parte === "conocer")) {
      expect(c.secciones?.length ?? 0, `${c.id} sin secciones`).toBeGreaterThan(0);
    }
  });

  it("la guía no usa la palabra «inflar» (decisión de Mauricio del 11/12/2026)", () => {
    expect(JSON.stringify(CAPITULOS).toLowerCase()).not.toMatch(/infla/);
  });

  it("el enlace «Practicar en la demo» lleva al mismo rol y pantalla que la captura", () => {
    for (const c of CAPITULOS.filter((x) => x.practicar && x.pantalla)) {
      const p = PANTALLAS.find((x) => x.id === c.pantalla)!;
      expect(c.practicar, c.id).toBe(`#${p.rol}-${p.vista}`);
    }
  });

  it("los textos no prometen lo que Comando no hace (WhatsApp masivo, bots, resultados oficiales)", () => {
    const todo = JSON.stringify(CAPITULOS).toLowerCase();
    expect(todo).not.toMatch(/bot de whatsapp|envío masivo por whatsapp|resultado oficial de la elección/);
  });

  it("las guías del líder y del testigo tienen sus capturas de la app y practican en la app de demostración", () => {
    for (const g of [GUIAS.lider, GUIAS.testigo]) {
      const ids = g.capitulos.map((c) => c.id);
      expect(new Set(ids).size, g.id).toBe(ids.length);
      for (const c of g.capitulos) {
        expect(g.partes.some((p) => p.id === c.parte), c.id).toBe(true);
        if (c.pantalla) expect(existsSync(capturas(c.pantalla)), `falta apps/web/public/guia/${c.pantalla}.jpg`).toBe(true);
        if (c.practicar) expect(enlacePractica(c), c.id).toMatch(/^https:\/\/app-demo\./);
      }
      expect(JSON.stringify(g.capitulos).toLowerCase()).not.toMatch(/infla|bot de whatsapp|resultado oficial de la elección/);
    }
  });
});
