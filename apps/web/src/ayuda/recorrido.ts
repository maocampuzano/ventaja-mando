// La lógica de la ayuda en pantalla, sin componentes (AyudaEnPantalla.tsx los dibuja): qué capítulo explica cada
// pantalla, si la persona ya vio el recorrido de bienvenida y los pasos del recorrido según su rol.
import type { Capitulo } from "./guia";
import { GUIAS } from "./guias";

/** El capítulo de la guía que explica cada pantalla del panel. «ayuda» no tiene: ya es la guía. */
export const CAPITULO_DE_VISTA: Record<string, string> = {
  hoy: "hoy", resumen: "candidata", mando: "mapa",
  lideres: "lideres", equipo: "equipo", importar: "importar", formularios: "formularios", planillas: "planillas", reuniones: "reuniones",
  mensajes: "mensajes", llamadas: "llamadas", llamar: "llamadas",
  finanzas: "cuentas", diae: "dia-e", datos: "cumplimiento", ajustes: "ajustes",
  // En la demo, el panel muestra el celular del líder y la mesa del testigo: su capítulo está en la guía de cada uno.
  bandeja: "lider-hoy", mimesa: "testigo-mesa",
};

/** Busca un capítulo en las tres guías y dice de cuál es. */
export function capituloPorId(id: string): { capitulo: Capitulo; guia: keyof typeof GUIAS } | undefined {
  for (const guia of Object.keys(GUIAS) as (keyof typeof GUIAS)[]) {
    const capitulo = GUIAS[guia].capitulos.find((c) => c.id === id);
    if (capitulo) return { capitulo, guia };
  }
  return undefined;
}

const LLAVE_RECORRIDO = "comando-recorrido";

/** Si esta persona ya vio (o saltó) el recorrido en este navegador. «todos» lo apaga para todos (pruebas y capturas). */
export function recorridoVisto(usuarioId: string): boolean {
  try {
    const v = localStorage.getItem(LLAVE_RECORRIDO);
    if (v === "todos") return true;
    return (JSON.parse(v ?? "[]") as string[]).includes(usuarioId);
  } catch { return false; }
}

export function marcarRecorrido(usuarioId: string) {
  try {
    const v = localStorage.getItem(LLAVE_RECORRIDO);
    if (v === "todos") return;
    const vistos = new Set<string>(JSON.parse(v ?? "[]"));
    vistos.add(usuarioId);
    localStorage.setItem(LLAVE_RECORRIDO, JSON.stringify([...vistos]));
  } catch { /* sin almacenamiento: el recorrido vuelve a salir la próxima vez */ }
}

export type PasoRecorrido = { objetivo?: string; titulo: string; texto: string };

/** Los pasos del recorrido según el rol. «objetivo» es el data-recorrido del elemento que se resalta. */
export function pasosDelRecorrido(rol: string, nombre: string, nombreRol: string, secciones: string[]): PasoRecorrido[] {
  const primerNombre = nombre.trim().split(/\s+/)[0] || nombre;
  const lista = secciones.filter((s) => s !== "Ayuda");
  const enumerar = lista.length > 1 ? `${lista.slice(0, -1).join(", ")} y ${lista[lista.length - 1]}` : lista.join("");
  const inicio: Record<string, PasoRecorrido> = {
    candidato: {
      objetivo: "seccion-hoy", titulo: "Su resumen del día",
      texto: "En Hoy ve en una sola vista cómo va la campaña: la base verificada, el avance por zona, las reuniones y las cuentas. El mapa y el día E están a un toque.",
    },
    coordinador: {
      objetivo: "seccion-hoy", titulo: "Sus zonas, cada día",
      texto: "Usted ve solo las zonas que coordina. Hoy le dice qué validar y a qué líderes acompañar; en Mi gente están sus líderes, sus planillas y sus reuniones.",
    },
  };
  return [
    {
      titulo: `Le damos la bienvenida, ${primerNombre}`,
      texto: "En cinco pasos le mostramos dónde está cada cosa. Puede saltar el recorrido y repetirlo cuando quiera desde Ayuda.",
    },
    {
      objetivo: "secciones", titulo: "Sus secciones",
      texto: `El menú va por lo que usted hace: ${enumerar}. Ve solo lo que le toca como ${nombreRol.toLowerCase()}. Dentro de cada sección, las pestañas de arriba llevan a cada pantalla.`,
    },
    inicio[rol] ?? {
      objetivo: "seccion-hoy", titulo: "Empiece cada día en Hoy",
      texto: "Hoy reúne lo pendiente: registros por validar, planillas por revisar, novedades y tareas. En «Mapa y asesor» ve la base por zona y el Asesor IA le propone tareas que usted aprueba.",
    },
    {
      objetivo: "ayuda-pantalla", titulo: "Ayuda en cada pantalla",
      texto: "Este botón abre la explicación de la pantalla en la que está: para qué sirve en la campaña, el paso a paso y lo que dice la ley, sin salir de ella.",
    },
    {
      objetivo: "tema", titulo: "Modo sala",
      texto: "Pone todo el panel en oscuro, para la sala de la campaña o un televisor. El mapa y el día E siempre se ven así.",
    },
    {
      objetivo: "seccion-ayuda", titulo: "La guía completa",
      texto: "En Ayuda está la guía con todos los capítulos, el PDF y las guías para sus líderes y testigos. Desde allí puede repetir este recorrido.",
    },
  ];
}

