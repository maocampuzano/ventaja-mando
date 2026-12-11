// Pantallas que fotografía la guía de uso: con qué rol de la demostración se entra y a qué vista se va. La dirección
// usa el enlace directo de la demo (#rol-vista), el mismo que la guía ofrece como «Practicar en la demo».
export type PantallaGuia = {
  /** Nombre del archivo de la captura (apps/web/public/guia/<id>.jpg) y referencia desde los capítulos. */
  id: string;
  rol: "gerente" | "candidato" | "coordinador" | "lider" | "testigo" | "operador";
  vista: string;
  /** Opcional: la pregunta que se le hace al Asesor IA antes de la foto, para mostrarlo respondiendo. */
  preguntaAsesor?: string;
};

export const PANTALLAS: PantallaGuia[] = [
  { id: "hoy", rol: "gerente", vista: "hoy" },
  { id: "resumen-candidata", rol: "candidato", vista: "resumen" },
  { id: "mapa", rol: "gerente", vista: "mando" },
  { id: "asesor", rol: "gerente", vista: "mando", preguntaAsesor: "¿Dónde actúo esta semana?" },
  { id: "lideres", rol: "gerente", vista: "lideres" },
  { id: "equipo", rol: "gerente", vista: "equipo" },
  { id: "importar", rol: "gerente", vista: "importar" },
  { id: "formularios", rol: "gerente", vista: "formularios" },
  { id: "planillas", rol: "gerente", vista: "planillas" },
  { id: "reuniones", rol: "gerente", vista: "reuniones" },
  { id: "mensajes", rol: "gerente", vista: "mensajes" },
  { id: "llamadas", rol: "gerente", vista: "llamadas" },
  { id: "llamar", rol: "operador", vista: "llamar" },
  { id: "cuentas", rol: "gerente", vista: "finanzas" },
  { id: "dia-e", rol: "gerente", vista: "diae" },
  { id: "cumplimiento", rol: "gerente", vista: "datos" },
  { id: "ajustes", rol: "gerente", vista: "ajustes" },
  { id: "coordinadora", rol: "coordinador", vista: "hoy" },
  { id: "ingreso", rol: "gerente", vista: "" },
];
