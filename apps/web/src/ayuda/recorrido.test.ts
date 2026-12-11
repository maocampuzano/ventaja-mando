import { beforeEach, describe, expect, it } from "vitest";
import { CAPITULO_DE_VISTA, capituloPorId, marcarRecorrido, pasosDelRecorrido, recorridoVisto } from "./recorrido";

describe("ayuda en pantalla", () => {
  it("cada pantalla con botón «?» apunta a un capítulo que existe", () => {
    for (const [vista, id] of Object.entries(CAPITULO_DE_VISTA)) expect(capituloPorId(id), `${vista} → ${id}`).toBeDefined();
    expect(capituloPorId("lider-hoy")?.guia).toBe("lider");
    expect(capituloPorId("testigo-mesa")?.guia).toBe("testigo");
  });

  it("el recorrido tiene seis pasos, saluda por el primer nombre y cambia según el rol", () => {
    const gerente = pasosDelRecorrido("gerente", "Ana María Ruiz", "Gerente", ["Hoy", "Mi gente", "Ayuda"]);
    expect(gerente).toHaveLength(6);
    expect(gerente[0].titulo).toBe("Le damos la bienvenida, Ana");
    expect(gerente[1].texto).toContain("Hoy y Mi gente");
    expect(gerente[1].texto).not.toContain("Ayuda");
    expect(pasosDelRecorrido("candidato", "Laura", "Candidato", ["Hoy"])[2].titulo).toBe("Su resumen del día");
    expect(pasosDelRecorrido("coordinador", "Coordinadora", "Coordinador", ["Hoy"])[2].titulo).toBe("Sus zonas, cada día");
  });
});

describe("recorrido visto", () => {
  const memoria = new Map<string, string>();
  beforeEach(() => {
    memoria.clear();
    globalThis.localStorage = {
      getItem: (k: string) => memoria.get(k) ?? null,
      setItem: (k: string, v: string) => void memoria.set(k, v),
      removeItem: (k: string) => void memoria.delete(k),
      clear: () => memoria.clear(), key: () => null, length: 0,
    } as Storage;
  });

  it("se recuerda por persona", () => {
    expect(recorridoVisto("u1")).toBe(false);
    marcarRecorrido("u1");
    expect(recorridoVisto("u1")).toBe(true);
    expect(recorridoVisto("u2")).toBe(false);
  });

  it("«todos» lo apaga para cualquiera y un valor dañado no rompe el panel", () => {
    memoria.set("comando-recorrido", "todos");
    expect(recorridoVisto("u9")).toBe(true);
    marcarRecorrido("u9");
    expect(memoria.get("comando-recorrido")).toBe("todos");
    memoria.set("comando-recorrido", "{dañado");
    expect(recorridoVisto("u1")).toBe(false);
  });
});
