// Guiones de los videos de la guía de Comando. Es la fuente de verdad: de aquí salen las voces (una por escena,
// public/voz/<video>-<n>.mp3), los subtítulos y el montaje. La versión para leer está en docs/guia/guiones-videos.md.
// Las imágenes son capturas de la demostración (apps/web/public/guia), con datos ficticios.

/** Acercamiento de la cámara sobre la captura: punto de interés (0 a 1) y zoom final. */
export type Foco = { x: number; y: number; zoom: number };

export type Escena = {
  /** Captura (sin .jpg) de apps/web/public/guia. Si son dos, la segunda entra a mitad de la escena. */
  imagenes: string[];
  /** Título corto que aparece abajo a la izquierda. */
  titulo: string;
  /** Lo que dice la voz y muestran los subtítulos. */
  texto: string;
  foco?: Foco;
};

export type Guion = {
  id: string;
  titulo: string;
  subtitulo: string;
  formato: "horizontal" | "vertical";
  escenas: Escena[];
};

/** Cómo se pronuncia lo que se escribe distinto (solo para la voz; los subtítulos muestran el texto tal cual). */
export const PRONUNCIACION: [RegExp, string][] = [
  [/E-14/g, "E catorce"],
];

export const GUIONES: Guion[] = [
  {
    id: "comando-en-cinco-minutos",
    titulo: "Comando en cinco minutos",
    subtitulo: "La guía para el candidato y la gerencia",
    formato: "horizontal",
    escenas: [
      { imagenes: ["mapa"], titulo: "Comando", foco: { x: 0.4, y: 0.45, zoom: 1.15 },
        texto: "Su campaña tiene gente en cada vereda, votos en juego en cada municipio y un día E que no da segundas oportunidades. Comando lo junta todo en un solo lugar. Le mostramos cómo, en cinco minutos." },
      { imagenes: ["equipo"], titulo: "Un rol para cada persona", foco: { x: 0.35, y: 0.4, zoom: 1.25 },
        texto: "Cada persona entra con su propio usuario y su rol: gerencia, candidato, coordinación, líderes, testigos y operadores de llamadas. Cada uno ve solo lo que le toca. Un líder no ve la base de otro, y un coordinador solo ve sus zonas." },
      { imagenes: ["hoy"], titulo: "Hoy", foco: { x: 0.35, y: 0.55, zoom: 1.2 },
        texto: "La gerencia empieza el día en Hoy. Aquí está lo que espera una decisión: planillas por revisar, actas por aprobar, solicitudes que vencen. Y a la derecha, los avisos de lo que se sale de lo normal." },
      { imagenes: ["resumen-candidata"], titulo: "La vista del candidato", foco: { x: 0.4, y: 0.35, zoom: 1.25 },
        texto: "El candidato tiene su propia vista: cómo vamos frente a la meta, dónde está la oportunidad y qué se decidió hoy. Sin listas de personas: solo lo que necesita para decidir." },
      { imagenes: ["app-lider-registrar", "app-lider-envios"], titulo: "La app del líder",
        texto: "En tierra, el líder registra a su gente desde el celular, siempre con la autorización de cada persona. Si no hay señal, todo queda guardado en el teléfono y se envía solo al volver la conexión, una sola vez." },
      { imagenes: ["planillas"], titulo: "Planillas en papel, sin digitar", foco: { x: 0.75, y: 0.5, zoom: 1.4 },
        texto: "¿Su equipo todavía trabaja en papel? Imprima planillas con código QR. El líder les toma una foto, la inteligencia artificial las digita y una persona revisa cada fila antes de aprobar. Sin días de digitación." },
      { imagenes: ["importar"], titulo: "Su base, sin duplicados", foco: { x: 0.25, y: 0.3, zoom: 1.35 },
        texto: "La base que ya tiene en Excel entra revisada fila por fila: sin duplicados y sin nadie que no haya autorizado el uso de sus datos." },
      { imagenes: ["lideres"], titulo: "El índice de cada líder", foco: { x: 0.6, y: 0.4, zoom: 1.25 },
        texto: "Cada líder tiene un índice de cero a cien: qué parte de sus registros se comprobó, si tiene repetidos, si cumple sus tareas y cuánto avanza frente a su meta. Así reconoce a quien trabaja bien y acompaña a quien se está quedando." },
      { imagenes: ["mapa"], titulo: "El mapa de la campaña", foco: { x: 0.3, y: 0.35, zoom: 1.3 },
        texto: "El mapa es la sala de situación. Cruza la base que ya tiene en cada municipio con los votos que hay en juego, y de ahí sale la acción para cada zona: dónde consolidar, dónde crecer, a dónde mandar brigadas." },
      { imagenes: ["asesor"], titulo: "El Asesor IA", foco: { x: 0.86, y: 0.45, zoom: 1.6 },
        texto: "Y el Asesor IA responde en sus palabras. ¿Dónde actúo esta semana? Contesta en segundos, dice de qué datos salió cada cifra y propone tareas. Nada se ejecuta hasta que la gerencia las aprueba. Y nunca recibe listas de personas: solo cifras agregadas." },
      { imagenes: ["reuniones"], titulo: "Reuniones y actas", foco: { x: 0.45, y: 0.5, zoom: 1.3 },
        texto: "Cada reunión con líderes y comunidades queda con su acta. Los compromisos se vuelven tareas, y las actas, en la memoria de lo que pidió cada territorio." },
      { imagenes: ["llamadas", "mensajes"], titulo: "Mensajes y llamadas", foco: { x: 0.4, y: 0.35, zoom: 1.2 },
        texto: "Para contactar a la base: mensajes por SMS y correo, y colas de llamadas, solo a quienes autorizaron y respetando cada baja. WhatsApp, siempre de persona a persona, desde el teléfono de cada quien." },
      { imagenes: ["dia-e"], titulo: "El simulacro", foco: { x: 0.9, y: 0.12, zoom: 1.5 },
        texto: "Antes de la elección, ensaye. El simulacro pone a prueba toda la jornada con sus testigos reales durante una hora, y al terminar borra todo lo de práctica." },
      { imagenes: ["dia-e", "app-testigo-e14"], titulo: "El día E", foco: { x: 0.45, y: 0.55, zoom: 1.25 },
        texto: "El día E, el semáforo muestra cada mesa: con testigo, con novedades, con E-14. Cada testigo reporta desde su app, aun sin señal, y una persona revisa cada E-14 contra su foto. Así obtiene la consolidación privada de su campaña." },
      { imagenes: ["cuentas", "cumplimiento"], titulo: "Cuentas y cumplimiento", foco: { x: 0.45, y: 0.4, zoom: 1.2 },
        texto: "Y detrás de todo, el respaldo: el libro de cuentas con los códigos del CNE y su tope de gastos, y el cumplimiento de la ley de datos personales, con plazos y la huella de cada exportación." },
      { imagenes: ["mapa"], titulo: "Comando", foco: { x: 0.5, y: 0.5, zoom: 1.08 },
        texto: "Comando. Su campaña, en un solo lugar. Pruébelo hoy en la demostración y, si tiene dudas, toque el botón de ayuda en cualquier pantalla." },
    ],
  },
  {
    id: "clip-hoy",
    titulo: "Empiece el día en Hoy",
    subtitulo: "Para la gerencia y el candidato",
    formato: "horizontal",
    escenas: [
      { imagenes: ["hoy"], titulo: "Hoy", foco: { x: 0.3, y: 0.45, zoom: 1.25 },
        texto: "Cada mañana, la gerencia abre Comando y encuentra en una sola pantalla lo que espera una decisión: planillas por revisar, actas por aprobar y solicitudes que vencen. Cada pendiente lleva directo a donde se resuelve." },
      { imagenes: ["hoy"], titulo: "Los avisos", foco: { x: 0.8, y: 0.88, zoom: 1.7 },
        texto: "A la derecha, los avisos: zonas por debajo de su meta, compromisos vencidos, registros repetidos entre líderes y gastos cerca del tope." },
      { imagenes: ["resumen-candidata"], titulo: "La vista del candidato", foco: { x: 0.45, y: 0.45, zoom: 1.25 },
        texto: "Y el candidato ve lo suyo: cómo vamos frente a la meta, dónde está la oportunidad y qué se decidió hoy. Si «Para hoy» está vacío, la campaña está al día." },
    ],
  },
  {
    id: "clip-mapa-y-asesor",
    titulo: "El mapa y el Asesor IA",
    subtitulo: "Para la gerencia y el candidato",
    formato: "horizontal",
    escenas: [
      { imagenes: ["mapa"], titulo: "El mapa", foco: { x: 0.4, y: 0.45, zoom: 1.25 },
        texto: "El mapa cruza dos cosas que casi nunca se miran juntas: la base que ya tiene en cada municipio y los votos que hay en juego. De ese cruce sale la acción para cada zona." },
      { imagenes: ["asesor"], titulo: "Pregúntele al Asesor IA", foco: { x: 0.86, y: 0.3, zoom: 1.7 },
        texto: "Pregúntele al Asesor IA en sus palabras: ¿dónde actúo esta semana? Responde en segundos, con la fuente de cada cifra, y propone tareas." },
      { imagenes: ["asesor"], titulo: "Usted aprueba", foco: { x: 0.86, y: 0.58, zoom: 1.8 },
        texto: "Usted decide: nada se ejecuta hasta que pulsa «Aprobar tarea». Y el Asesor nunca ve listas de personas, solo cifras agregadas." },
    ],
  },
  {
    id: "clip-planillas",
    titulo: "Planillas en papel, sin digitar",
    subtitulo: "Para la gerencia y la coordinación",
    formato: "horizontal",
    escenas: [
      { imagenes: ["planillas"], titulo: "Planillas con código QR", foco: { x: 0.25, y: 0.85, zoom: 1.5 },
        texto: "En muchos municipios el registro se hace en papel. Con Comando, cada planilla sale impresa con su código QR y el texto de autorización que firma la gente." },
      { imagenes: ["app-lider-planilla"], titulo: "El líder toma la foto",
        texto: "El líder le toma una foto con su celular, aun sin señal." },
      { imagenes: ["planillas"], titulo: "Una persona revisa", foco: { x: 0.35, y: 0.35, zoom: 1.5 },
        texto: "La inteligencia artificial digita la hoja y marca lo dudoso. Una persona compara cada fila con la foto y aprueba. Días de digitación, en minutos." },
    ],
  },
  {
    id: "clip-dia-e",
    titulo: "El simulacro y el día E",
    subtitulo: "Para la gerencia y la coordinación",
    formato: "horizontal",
    escenas: [
      { imagenes: ["dia-e"], titulo: "Ensaye antes", foco: { x: 0.9, y: 0.12, zoom: 1.5 },
        texto: "El día de la elección no hay tiempo para aprender. Por eso, antes, Comando le deja ensayar: un simulacro de una hora con sus testigos reales." },
      { imagenes: ["dia-e"], titulo: "El semáforo", foco: { x: 0.45, y: 0.55, zoom: 1.3 },
        texto: "El día E, el semáforo muestra cada mesa en verde, ámbar o rojo: si llegó el testigo, si hay novedades, si llegó el E-14." },
      { imagenes: ["dia-e"], titulo: "E-14 revisados", foco: { x: 0.88, y: 0.75, zoom: 1.6 },
        texto: "Cada E-14 lo revisa una persona contra su foto. El resultado es la consolidación privada de su campaña, lista para contrastar con el preconteo." },
    ],
  },
  {
    id: "clip-lider",
    titulo: "Líder: registre a su gente",
    subtitulo: "Para los líderes",
    formato: "vertical",
    escenas: [
      { imagenes: ["app-lider-hoy"], titulo: "Su día",
        texto: "Usted es líder de la campaña. En su celular, Comando le muestra cuánta gente ha registrado y lo que tiene pendiente." },
      { imagenes: ["app-lider-registrar"], titulo: "Registrar con autorización",
        texto: "Para registrar a alguien, escriba su nombre, léale el texto de autorización y marque para qué autoriza. Deje la prueba: la foto del formato firmado o su aceptación en la pantalla. Sin autorización, no se guarda." },
      { imagenes: ["app-lider-gente"], titulo: "Mi gente",
        texto: "En Mi gente ve el estado de cada persona y le escribe por WhatsApp desde su propio teléfono. Usted revisa el mensaje y lo envía." },
      { imagenes: ["app-lider-envios"], titulo: "Sin señal, sin problema",
        texto: "¿Sin señal? Siga trabajando. Todo queda guardado en el teléfono y se envía solo cuando vuelve la conexión." },
    ],
  },
  {
    id: "clip-testigo",
    titulo: "Testigo: su mesa el día E",
    subtitulo: "Para los testigos",
    formato: "vertical",
    escenas: [
      { imagenes: ["app-testigo-mesa"], titulo: "Llegue a su mesa",
        texto: "Usted es testigo de la campaña. El día de la elección, al llegar a su mesa, toque «Ya estoy en la mesa»." },
      { imagenes: ["app-testigo-novedad"], titulo: "Reporte novedades",
        texto: "Si algo pasa, reporte una novedad: elija el tipo, escriba qué vio, sin nombres de votantes, y envíela. No confronte a nadie." },
      { imagenes: ["app-testigo-e14"], titulo: "La foto del E-14",
        texto: "Al cierre, tome la foto del E-14: de frente, completo y legible. Si no hay señal, se envía sola cuando vuelva. Gracias por cuidar el voto." },
    ],
  },
];

/** Nombre del archivo de voz de una escena. */
export const archivoVoz = (video: string, n: number) => `voz/${video}-${String(n + 1).padStart(2, "0")}.mp3`;
