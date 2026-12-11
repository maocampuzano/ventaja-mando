// Las tres guías de Comando: gerencia y candidato (panel), líder (app en el celular) y testigo (app de Android).
// Comparten formato: PaginaGuia.tsx las dibuja en pantalla y en papel, y `npm run guia:pdf` imprime una PDF por guía.
import { ARCHIVO_PDF, CAPITULOS, PARTES, URL_DEMO, type Capitulo, type Parte } from "./guia";
import { CAPITULOS_LIDER, PARTES_LIDER } from "./guiaLider";
import { CAPITULOS_TESTIGO, PARTES_TESTIGO } from "./guiaTestigo";

/** La app del líder y del testigo en modo demostración (datos ficticios): ahí practican. */
export const URL_APP_DEMO = (import.meta.env.VITE_URL_APP_DEMO as string | undefined) || "https://app-demo.ventaja-mando-prueba.pages.dev";
/** La tarjeta de bolsillo del testigo para el día E (una página). */
export const ARCHIVO_TARJETA = "guia/comando-tarjeta-testigo-dia-e.pdf";

export type IdGuia = "gerencia" | "lider" | "testigo";

export type GuiaDef = {
  id: IdGuia;
  titulo: string;
  subtitulo: string;
  archivo: string;
  /** Captura de la portada (public/guia/<portada>.jpg). */
  portada: string;
  /** Las capturas son de celular: van angostas, al lado del texto. */
  celular: boolean;
  partes: Parte[];
  capitulos: Capitulo[];
  lead: string;
  practica: string;
  cierre?: { titulo: string; pasos: { titulo: string; texto: string }[]; texto: string };
};

export const GUIAS: Record<IdGuia, GuiaDef> = {
  gerencia: {
    id: "gerencia",
    titulo: "Guía de Comando",
    subtitulo: "Para el candidato y la gerencia de campaña",
    archivo: ARCHIVO_PDF,
    portada: "mapa",
    celular: false,
    partes: PARTES,
    capitulos: CAPITULOS,
    lead: "Primero, cómo está pensado Comando: los roles, el recorrido de la información y las cifras. Después, cada módulo: su papel en la campaña, dónde está, qué hacer paso a paso, los detalles que importan y qué exige la ley.",
    practica: "Cada capítulo trae un enlace para practicar en esa misma demostración.",
    cierre: {
      titulo: "Su primera semana con Comando",
      pasos: [
        { titulo: "Día 1", texto: "Fije el tope de gastos del CNE e invite a sus coordinadores." },
        { titulo: "Día 2", texto: "Importe la base que ya tiene y revise lo que no entró." },
        { titulo: "Día 3", texto: "Imprima las primeras planillas con su código QR y entréguelas a los líderes." },
        { titulo: "Día 4", texto: "Cree el formulario de visita y la primera cola de llamadas." },
        { titulo: "Día 5", texto: "Pregúntele al Asesor IA dónde actuar y apruebe la primera tarea." },
        { titulo: "Antes del día E", texto: "Haga un simulacro con todos los testigos." },
      ],
      texto: "¿Necesita ayuda? Escriba a soporte de Comando. Esta guía se actualiza con cada versión: la más reciente está siempre en Ayuda, dentro del panel.",
    },
  },
  lider: {
    id: "lider",
    titulo: "Guía del líder",
    subtitulo: "Su gente, su meta y su trabajo en tierra, desde el celular",
    archivo: "guia/comando-guia-lider.pdf",
    portada: "app-lider-hoy",
    celular: true,
    partes: PARTES_LIDER,
    capitulos: CAPITULOS_LIDER,
    lead: "Todo lo que necesita para trabajar con Comando desde su celular: entrar, registrar a su gente con su autorización, escanear planillas, escribirles y trabajar sin señal.",
    practica: "Para practicar, abra la demostración, entre con lider@demo.co y cualquier contraseña.",
    cierre: {
      titulo: "Su primer día con Comando",
      pasos: [
        { titulo: "Instale", texto: "Abra el enlace de su invitación, entre con señal e instale la app en la pantalla de inicio." },
        { titulo: "Registre", texto: "Registre a tres personas de su lista, con su autorización." },
        { titulo: "Escanee", texto: "Tome la foto de una planilla firmada." },
        { titulo: "Revise", texto: "Mire en «Mi gente» que todo quedó enviado." },
      ],
      texto: "¿Dudas? Pregúntele a su coordinador. Él ve su trabajo en el panel y puede ayudarle.",
    },
  },
  testigo: {
    id: "testigo",
    titulo: "Guía del testigo",
    subtitulo: "Su mesa el día de la elección, con o sin señal",
    archivo: "guia/comando-guia-testigo.pdf",
    portada: "app-testigo-mesa",
    celular: true,
    partes: PARTES_TESTIGO,
    capitulos: CAPITULOS_TESTIGO,
    lead: "Cómo preparar la app antes del día E y qué hacer en la mesa: avisar que llegó, reportar novedades y enviar la foto del E-14, aunque no haya señal.",
    practica: "Para practicar, abra la demostración, entre con testigo@demo.co y cualquier contraseña.",
  },
};

/** El enlace para practicar un capítulo: la pantalla del panel en la demo, o la app del líder y del testigo. */
export function enlacePractica(c: Capitulo): string {
  if (!c.practicar) return "";
  return c.practicar === "app" ? URL_APP_DEMO : `${URL_DEMO}/${c.practicar}`;
}

/** Qué guía imprimir según la dirección (?guia=imprimir&cual=lider). */
export function guiaDeLaDireccion(busqueda: string): GuiaDef {
  const cual = new URLSearchParams(busqueda).get("cual");
  return cual === "lider" || cual === "testigo" ? GUIAS[cual] : GUIAS.gerencia;
}
