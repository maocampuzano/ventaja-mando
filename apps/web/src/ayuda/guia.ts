// Guía de uso de Comando para el candidato y la gerencia (docs/guia/README.md).
// Una sola fuente para la página de Ayuda del panel, el PDF de la guía y, más adelante, los guiones de los videos.
// Los textos son propios de Comando (regla 9: nada copiado de otros productos) y las pantallas son de la demostración,
// con datos ficticios. Las cifras de la guía (tiempos, umbrales, pesos) son las del código: si cambian allá, cambian aquí.

/** La demostración publicada: ahí se practica sin tocar datos reales. */
export const URL_DEMO = (import.meta.env.VITE_URL_DEMO as string | undefined) || "https://demo.ventaja-mando-prueba.pages.dev";
/** El PDF de la guía, servido por el panel (lo genera `npm run guia:pdf`). */
export const ARCHIVO_PDF = "guia/comando-guia-candidato-y-gerencia.pdf";

export type Parte = { id: string; titulo: string; entrada: string };

export type Paso = { titulo: string; texto: string };

/** Un bloque de profundidad dentro de un capítulo: texto, lista o tabla. */
export type Seccion = {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  tabla?: { columnas: string[]; filas: string[][] };
};

/** Diagramas propios de la guía (se dibujan en PaginaGuia.tsx). */
export type Diagrama = "flujo-base" | "flujo-dia-e";

export type Capitulo = {
  id: string;
  parte: string;
  titulo: string;
  /** Una frase: para qué le sirve a la campaña. Abre el capítulo y el clip de video. */
  promesa: string;
  /** Quién usa esta pantalla. */
  roles: string;
  /** Dónde está en el menú. */
  ruta: string;
  /** Su papel en la campaña: por qué existe este módulo y qué decisión ayuda a tomar. */
  papel?: string;
  /** Captura en apps/web/public/guia/<pantalla>.jpg (apps/web/guia/pantallas.ts). Los capítulos de conceptos no llevan. */
  pantalla?: string;
  /** Enlace a la misma pantalla en la demostración: #rol-vista. Vacío si no hay una pantalla que practicar. */
  practicar: string;
  diagrama?: Diagrama;
  pasos: Paso[];
  secciones?: Seccion[];
  /** «Lo que dice la ley» o la regla de la casa que esta pantalla hace cumplir. */
  ley?: string;
  /** Un consejo de uso, corto. */
  consejo?: string;
};

export const PARTES: Parte[] = [
  { id: "conocer", titulo: "Conozca Comando", entrada: "Qué es, quién hace qué y por dónde viaja la información, antes de tocar una pantalla." },
  { id: "empezar", titulo: "Empezar", entrada: "Entrar, ubicarse y poner la campaña en marcha el mismo día." },
  { id: "base", titulo: "Construir la base", entrada: "El equipo, la gente que se suma y cómo se comprueba cada registro." },
  { id: "territorio", titulo: "Leer el territorio", entrada: "Dónde está la base, dónde están los votos y qué hacer esta semana." },
  { id: "contactar", titulo: "Coordinar y contactar", entrada: "Reuniones, mensajes y llamadas, siempre con autorización." },
  { id: "diae", titulo: "Día E", entrada: "Ensayar con un simulacro y, el día de la elección, testigos en las mesas, novedades y E-14 revisados." },
  { id: "administrar", titulo: "Cuentas y cumplimiento", entrada: "El libro de la campaña, los datos personales y la configuración." },
];

const DEMO = (rol: string, vista: string) => `#${rol}-${vista}`;

export const CAPITULOS: Capitulo[] = [
  // Conozca Comando -----------------------------------------------------------------------------------------------
  {
    id: "que-es",
    parte: "conocer",
    titulo: "Qué es Comando",
    promesa: "El centro de mando de su campaña: la gente en tierra, el territorio, el día E y la estrategia en un solo lugar.",
    roles: "Todo el equipo",
    ruta: "Panel web, app del líder y app del testigo",
    practicar: "",
    papel: "Una campaña suele llevar la base en hojas de Excel, los mensajes en grupos de WhatsApp, las cuentas en otro archivo y el día E en llamadas. Comando junta todo eso y lo conecta: lo que registra un líder en una vereda se ve el mismo día en el mapa de la gerencia, y lo que reporta un testigo desde su mesa llega en minutos al centro de mando.",
    pasos: [
      { titulo: "Un panel para quien dirige", texto: "La gerencia, la candidatura y la coordinación trabajan en el panel web, desde el computador o el celular. Cada rol ve un menú distinto." },
      { titulo: "Una app para quien está en tierra", texto: "El líder registra a su gente desde el celular, en una página que se instala como aplicación y funciona sin señal. El testigo usa una app de Android para su mesa el día E, también sin señal." },
      { titulo: "Un Asesor IA para decidir", texto: "Sobre las cifras de la campaña, el Asesor IA responde preguntas como «¿dónde actúo esta semana?» y propone tareas que la gerencia aprueba." },
    ],
    secciones: [
      {
        titulo: "Cuatro principios que Comando no negocia",
        lista: [
          "Nadie entra a la base sin autorización registrada: quién autorizó, para qué, por qué canal, cuándo y con qué prueba.",
          "WhatsApp es solo de persona a persona. No hay bots ni envíos masivos por WhatsApp: las políticas de WhatsApp no lo permiten para campañas.",
          "La IA trabaja con cifras agregadas, nunca con listas de personas, y todo lo que lee (planillas, E-14) lo revisa una persona antes de guardarse.",
          "Cada persona ve solo lo que le toca, y eso lo hace cumplir la base de datos, no solo la pantalla.",
        ],
      },
    ],
    consejo: "Estos principios también son su argumento ante la prensa, el abogado de la campaña y la autoridad electoral: Comando puede demostrar cómo se obtuvo cada dato.",
  },
  {
    id: "roles",
    parte: "conocer",
    titulo: "Los roles de la campaña",
    promesa: "Siete roles, cada uno con su espacio, sus permisos y lo que no puede ver.",
    roles: "Gerencia (asigna los roles)",
    ruta: "Mi gente → Equipo · Ajustes → Quién entra y con qué rol",
    practicar: "",
    papel: "En una campaña, la información de las personas es lo más delicado y lo más valioso. Los roles reparten el trabajo y, al mismo tiempo, limitan quién ve qué: un líder no puede ver la base de otro, un coordinador no ve otras zonas y la candidatura ve el panorama sin listas de nombres.",
    pasos: [
      { titulo: "La gerencia invita", texto: "Cada integrante entra por una invitación personal, con su rol y sus zonas. No hay usuarios compartidos." },
      { titulo: "Cada rol entra a su espacio", texto: "Al entrar, cada persona ve solo las secciones de su rol. Si alguien intenta abrir una pantalla que no le corresponde, la base de datos no le entrega la información." },
      { titulo: "Se ajusta en el camino", texto: "Si alguien cambia de función o sale de la campaña, la gerencia cambia su rol o lo desactiva. La administración es la única que puede nombrar o quitar gerentes." },
    ],
    secciones: [
      {
        titulo: "Quién hace qué",
        tabla: {
          columnas: ["Rol", "Qué hace", "Qué ve", "Dónde trabaja"],
          filas: [
            ["Administración", "Crea la campaña, nombra gerentes y responde por la cuenta.", "Todo, como la gerencia.", "Panel, con verificación en dos pasos."],
            ["Gerencia", "Dirige el día a día: equipo, base, mensajes, llamadas, cuentas, día E y cumplimiento.", "Toda la campaña.", "Panel, con verificación en dos pasos."],
            ["Candidato", "Sigue el avance, decide con el Asesor IA, revisa cuentas y el día E.", "Cifras de toda la campaña, sin listas de personas.", "Panel."],
            ["Coordinación", "Maneja sus municipios: sus líderes, planillas, reuniones y mesas.", "Solo sus zonas.", "Panel."],
            ["Líder", "Registra simpatizantes con su autorización, sube planillas, cumple tareas.", "Solo su propia gente.", "Celular, sin señal."],
            ["Testigo", "Reporta su mesa el día E: llegada, novedades y foto del E-14.", "Solo su mesa.", "App de Android, sin señal."],
            ["Operador de llamadas", "Llama a una persona a la vez con el guion de la campaña.", "Solo la persona que está llamando.", "Panel, pantalla «Llamar»."],
          ],
        },
      },
    ],
    ley: "La Ley 1581 de 2012 exige proteger los datos personales y dejar acceso solo a quien lo necesita. Los roles de Comando son esa regla puesta en práctica.",
  },
  {
    id: "flujo",
    parte: "conocer",
    titulo: "Cómo fluye la información",
    promesa: "Del registro en tierra a la decisión en la sala de situación, con cada paso comprobado.",
    roles: "Todo el equipo",
    ruta: "Todo Comando",
    practicar: "",
    diagrama: "flujo-base",
    papel: "Entender el recorrido de un dato evita la pregunta de siempre: «¿por qué esta cifra no coincide con mi Excel?». En Comando un registro pasa por estados, y cada cifra del panel dice en qué estado están las personas que cuenta.",
    pasos: [
      { titulo: "Se registra con autorización", texto: "La persona entra por una de cuatro puertas: el líder la registra en su celular, llega en una planilla de papel, viene en un Excel importado o llena un formulario. Sin autorización, no entra." },
      { titulo: "Viaja aunque no haya señal", texto: "Lo que el líder registra sin señal queda guardado en su teléfono y se envía solo al volver la conexión, una sola vez, sin duplicarse." },
      { titulo: "Entra «sin contactar»", texto: "Ya en la base, la persona queda «sin contactar». Comando revisa si está repetida con otro líder y lo avisa." },
      { titulo: "Se contacta y se comprueba", texto: "Una llamada, un mensaje o una visita la vuelven «contactada». Cuando la coordinación comprueba que la persona existe y apoya, queda «validada»; cuando se compromete a votar, «comprometida»." },
      { titulo: "Se convierte en decisión", texto: "Las cifras validadas alimentan el mapa, el índice de cada líder y el Asesor IA. El Asesor propone tareas; la gerencia las aprueba y vuelven a tierra como trabajo para los líderes." },
    ],
    secciones: [
      {
        titulo: "Los estados de una persona",
        tabla: {
          columnas: ["Estado", "Qué significa", "Cuenta en"],
          filas: [
            ["Sin contactar", "Entró a la base con su autorización; nadie ha hablado con ella todavía.", "Registrados"],
            ["Contactada", "Alguien de la campaña habló con ella (llamada, mensaje o visita).", "Registrados"],
            ["Validada", "La coordinación comprobó que existe y que apoya.", "Registrados y validados"],
            ["Comprometida", "Se comprometió a votar por la candidatura.", "Registrados, validados y comprometidos"],
            ["No interesada", "Dijo que no; no se le insiste.", "Registrados"],
          ],
        },
      },
      {
        titulo: "Y el día E",
        parrafos: [
          "El día de la elección la información viaja al revés: de las mesas al centro de mando. El testigo reporta su llegada, las novedades y la foto del E-14 desde su app, con o sin señal. En el panel, una persona revisa cada E-14 contra la foto. Con los E-14 revisados, Comando arma la consolidación privada de la campaña y compara, por mesa, lo que registró cada líder con los votos obtenidos.",
        ],
      },
    ],
    consejo: "Cuando alguien pregunte «¿cuántos tenemos?», responda con validados. Los registrados dicen cuánto se ha trabajado; los validados, con cuánto se puede contar.",
  },
  {
    id: "cifras",
    parte: "conocer",
    titulo: "Las cifras de Comando",
    promesa: "Qué significa cada número que verá en el panel.",
    roles: "Todo el equipo",
    ruta: "Hoy, Mapa y asesor, Líderes y Día E",
    practicar: "",
    pasos: [
      { titulo: "Lea siempre la cifra con su estado", texto: "Ningún número de Comando mezcla estados: registrados, validados y comprometidos se muestran por separado, uno debajo del otro." },
      { titulo: "Desconfíe de lo que no tiene fuente", texto: "Cada cifra del Asesor IA dice de qué datos salió. Si un número no trae su fuente, no lo use para decidir." },
    ],
    secciones: [
      {
        titulo: "Glosario",
        tabla: {
          columnas: ["Cifra", "Qué mide"],
          filas: [
            ["Registrados", "Todas las personas de la base con autorización, en cualquier estado."],
            ["Validados", "Las que la coordinación ya comprobó."],
            ["Comprometidos", "Las que se comprometieron a votar. Se comparan con la meta de votos."],
            ["Votos en juego", "Los votos de la última elección comparable en esa zona: el tamaño de la oportunidad."],
            ["Índice del líder", "De 0 a 100: calidad (35 %), limpieza (25 %), tareas cumplidas (20 %) y avance de su meta (20 %)."],
            ["Repetidos con otros líderes", "Personas que aparecen en las listas de más de un líder. Se cuentan una sola vez en los validados."],
            ["Semáforo del día E", "Verde: sin pendientes. Ámbar: atención. Rojo: actuar ya."],
            ["Consolidación privada", "La suma de los E-14 revisados por la campaña. No es el resultado oficial."],
          ],
        },
      },
    ],
  },

  // Empezar -------------------------------------------------------------------------------------------------------
  {
    id: "entrar",
    parte: "empezar",
    titulo: "Entrar a Comando",
    promesa: "Cada persona entra con su propio usuario y ve solo lo que le toca.",
    roles: "Todo el equipo",
    ruta: "Página de entrada",
    pantalla: "ingreso",
    practicar: "",
    pasos: [
      { titulo: "Entre con su correo", texto: "Escriba el correo con el que lo invitaron y su contraseña. Si todavía no tiene cuenta, pídale la invitación a la gerencia: sin invitación vigente no se puede crear un usuario." },
      { titulo: "Active la verificación en dos pasos", texto: "La gerencia y la administración entran siempre con un segundo código. La primera vez, Comando muestra un código QR: escanéelo con una app autenticadora (Google Authenticator, Microsoft Authenticator o similar) y escriba los seis números que aparecen. Desde ahí, cada ingreso pide el código del momento." },
      { titulo: "Pruebe antes con la demostración", texto: "En la página de entrada, «Véalo por dentro» abre una campaña inventada a la Gobernación del Caquetá. Elija un rol y recorra su espacio sin contraseña y sin tocar datos reales." },
      { titulo: "Siga el recorrido de bienvenida", texto: "La primera vez que entra al panel, un recorrido de seis pasos le muestra sus secciones, dónde empezar el día y el botón «?». Puede saltarlo y repetirlo cuando quiera desde Ayuda → «Repetir el recorrido»." },
      { titulo: "Pida ayuda en cada pantalla", texto: "Arriba a la derecha de cada pantalla, el botón «?» abre la explicación de esa pantalla (su papel en la campaña, el paso a paso y lo que dice la ley) sin salir de ella. «Ver en la guía completa» lo lleva al capítulo en Ayuda." },
    ],
    consejo: "Si cambia de celular, pase antes su app autenticadora al teléfono nuevo. Si lo pierde, escriba a soporte de Comando para restablecer el segundo paso.",
  },
  {
    id: "hoy",
    parte: "empezar",
    titulo: "Hoy: lo que hay que hacer",
    promesa: "Una sola pantalla dice qué está pendiente y qué merece atención hoy.",
    roles: "Gerencia y coordinación",
    ruta: "Hoy → Hoy",
    pantalla: "hoy",
    practicar: DEMO("gerente", "hoy"),
    papel: "Es la agenda de la gerencia. En vez de revisar pantalla por pantalla, Comando reúne lo que espera a una persona (aprobar, revisar, responder) y lo que se está saliendo de lo normal. La coordinación ve la misma pantalla, recortada a sus zonas.",
    pasos: [
      { titulo: "Ponga la campaña en marcha", texto: "Arriba aparece «Ponga su campaña en marcha»: siete pasos en orden (tope de gastos, coordinadores, base, planillas, formulario, Asesor IA y día E). Cada uno trae su botón y se marca solo cuando queda hecho. Cuando termine, puede ocultarlo." },
      { titulo: "Resuelva «Para hoy»", texto: "La lista trae lo que espera a una persona: planillas por revisar, actas por aprobar, solicitudes de titulares que vencen. Cada pendiente tiene un botón que lleva directo a la pantalla donde se resuelve." },
      { titulo: "Lea los avisos", texto: "A la derecha, los avisos señalan lo que conviene mirar: zonas por debajo del 25 % de su meta, compromisos de reuniones vencidos, registros que aparecen con más de un líder y gastos cerca del tope del CNE." },
    ],
    consejo: "Empiece cada mañana aquí. Si «Para hoy» está vacío, la campaña está al día.",
  },
  {
    id: "candidata",
    parte: "empezar",
    titulo: "La vista del candidato",
    promesa: "Todo lo importante en una pantalla, sin listas de personas.",
    roles: "Candidato o candidata",
    ruta: "Hoy → Hoy",
    pantalla: "resumen-candidata",
    practicar: DEMO("candidato", "resumen"),
    papel: "El candidato necesita decidir, no administrar. Su pantalla responde tres preguntas: cómo vamos frente a la meta, dónde está la oportunidad y qué se decidió hoy. Desde el menú también llega al mapa con el Asesor IA, a las reuniones, a las cuentas y al día E.",
    pasos: [
      { titulo: "Cómo vamos", texto: "El porcentaje de la meta de votos que ya está comprometido, con su barra. Debajo, la base: cuántos registros hay y cuántos ya comprobó la coordinación." },
      { titulo: "Dónde está la oportunidad", texto: "Las zonas donde hay muchos votos en juego y poca base todavía, con la acción sugerida para cada una." },
      { titulo: "Decisiones de hoy", texto: "Las tareas que la gerencia aprobó hoy, por ejemplo las que propuso el Asesor IA. El candidato ve las decisiones; la gerencia las ejecuta." },
    ],
    ley: "El candidato ve cifras agregadas y nunca listas de personas. Así se protege a la gente registrada y a la campaña.",
  },

  // Construir la base ---------------------------------------------------------------------------------------------
  {
    id: "equipo",
    parte: "base",
    titulo: "Armar el equipo",
    promesa: "Cada integrante entra con su rol y sus zonas, y nadie ve más de lo que necesita.",
    roles: "Gerencia",
    ruta: "Mi gente → Equipo",
    pantalla: "equipo",
    practicar: DEMO("gerente", "equipo"),
    papel: "La estructura de la campaña (gerencia, coordinadores por municipio, líderes, testigos y operadores) vive aquí. Lo que se configure en Equipo decide qué ve cada persona en todo Comando: las zonas de un coordinador recortan su mapa, su lista de líderes, sus planillas y sus mesas del día E.",
    pasos: [
      { titulo: "Invite a alguien", texto: "En «Invitar a alguien» escriba el correo, elija el rol (candidato, coordinador, líder, testigo u operador de llamadas), marque sus zonas y diga en cuántos días vence la invitación. Pulse «Crear invitación»." },
      { titulo: "Entregue el enlace", texto: "Comando arma el enlace de la invitación. Cópielo o envíelo por WhatsApp desde su propio teléfono. Solo esa persona, con ese correo, puede usarlo." },
      { titulo: "Revise quién está", texto: "«Quién está» muestra a cada integrante con su rol y sus zonas. Las invitaciones que nadie ha aceptado quedan en «Invitaciones pendientes», donde también se pueden anular." },
    ],
    ley: "Los permisos los hace cumplir la base de datos, no solo la pantalla: un coordinador no puede ver otra zona aunque lo intente.",
    consejo: "Invite primero a los coordinadores: cada uno se encarga después de los líderes de sus municipios.",
  },
  {
    id: "lideres",
    parte: "base",
    titulo: "Líderes y su índice",
    promesa: "Saber qué líderes trabajan bien y por qué, con cifras que se pueden comprobar.",
    roles: "Gerencia y coordinación",
    ruta: "Mi gente → Líderes",
    pantalla: "lideres",
    practicar: DEMO("gerente", "lideres"),
    papel: "Los líderes son la estructura de tierra y también el mayor riesgo de cifras engañosas, por listas compartidas o registros sin comprobar. El índice permite reconocer a quien trabaja bien y acompañar a quien se está quedando, con argumentos que el propio líder puede ver.",
    pasos: [
      { titulo: "Lea el índice", texto: "Cada líder tiene un índice de 0 a 100 que suma cuatro cosas: calidad (qué parte de sus registros se validó, 35 %), limpieza (pocos repetidos con otros líderes, 25 %), tareas cumplidas (20 %) y avance frente a su meta (20 %)." },
      { titulo: "Empiece por los más bajos", texto: "«Ver primero los más bajos» ordena la lista para revisar a quienes necesitan apoyo. Al abrir un líder se ve su zona, su meta y el detalle de cada componente." },
      { titulo: "Escríbale", texto: "Si el líder tiene celular registrado, desde su ficha se abre su WhatsApp con un mensaje listo. Lo envía usted, desde su teléfono." },
    ],
    secciones: [
      {
        titulo: "Después de la elección: cumplimiento contra el E-14",
        parrafos: [
          "Con los E-14 revisados, Comando compara, mesa por mesa, los apoyos que cada líder registró con los votos que obtuvo la candidatura en esas mesas. Solo se muestra cuando hay al menos 3 mesas con E-14 revisado y 10 apoyos: con menos, la comparación podría insinuar cómo votó alguien.",
          "Es un indicador agregado: no identifica votos individuales ni prueba que el resultado se deba al líder.",
        ],
      },
    ],
    consejo: "Un índice bajo no prueba nada indebido: puede ser una lista compartida con otro líder o tareas sin cerrar. Hable con el líder antes de sacar conclusiones.",
  },
  {
    id: "importar",
    parte: "base",
    titulo: "Traer la base que ya tiene",
    promesa: "Su Excel entra revisado fila por fila, sin duplicados y con la autorización de cada persona.",
    roles: "Gerencia y coordinación",
    ruta: "Mi gente → Importar",
    pantalla: "importar",
    practicar: DEMO("gerente", "importar"),
    papel: "Casi toda campaña arranca con una base heredada: listas de campañas anteriores, de líderes o de eventos. Importarla bien el primer día evita meses de duplicados y, sobre todo, evita guardar datos sin autorización, que es el error que más expone a una campaña.",
    pasos: [
      { titulo: "Prepare el archivo", texto: "Sirve un Excel o un CSV con una fila de encabezados. Lo obligatorio es el nombre y si la persona autorizó el uso de sus datos. Celular, zona, cédula y lo demás son opcionales." },
      { titulo: "Revise antes de guardar", texto: "Comando reconoce las columnas solo y muestra qué filas entran, cuáles no y por qué: sin autorización, cédula repetida, posible duplicado. Corrija lo que haga falta." },
      { titulo: "Importe y lea el resultado", texto: "Al confirmar, el resumen dice cuántas personas nuevas entraron, cuántas ya estaban y cuáles rechazó la base." },
    ],
    ley: "Nadie entra a la base sin autorización registrada (Ley 1581 de 2012): una fila sin autorización no se importa. La cédula se guarda cifrada.",
  },
  {
    id: "planillas",
    parte: "base",
    titulo: "Planillas en papel, sin digitar",
    promesa: "De la caja de planillas escritas a mano a registros revisados, con una foto.",
    roles: "Gerencia, coordinación y líderes",
    ruta: "Mi gente → Planillas",
    pantalla: "planillas",
    practicar: DEMO("gerente", "planillas"),
    papel: "En muchos municipios el registro se sigue haciendo en papel. Digitarlo cuesta días y errores. Con las planillas de Comando, el papel trae su código, el líder toma la foto y la IA hace la digitación; una persona solo revisa y aprueba.",
    pasos: [
      { titulo: "Imprima la planilla de cada líder", texto: "Elija el líder, cuántas hojas y para qué autoriza cada persona. Cada hoja trae un código QR que dice de qué lote y de qué líder es, y el texto de autorización que firma la gente." },
      { titulo: "El líder toma la foto", texto: "Desde su celular, el líder escanea la hoja diligenciada. Si no hay señal, la foto queda guardada y se envía sola al volver la conexión." },
      { titulo: "Revise y apruebe", texto: "La IA lee la foto y marca en ámbar lo dudoso y en rojo lo repetido o lo que no se puede registrar. Una persona compara cada fila con la foto, corrige y aprueba la hoja. Solo entonces entran los registros, como «sin contactar», con la foto como prueba de su autorización." },
    ],
    ley: "La firma en la planilla es la prueba de la autorización. Una fila sin firma no se registra, y lo que lee la IA siempre lo revisa una persona.",
    consejo: "El texto de autorización de la planilla es todavía un borrador: no la use con personas reales hasta que lo apruebe el abogado de la campaña.",
  },
  {
    id: "formularios",
    parte: "base",
    titulo: "Formularios de visita",
    promesa: "Las mismas preguntas para todo el equipo en tierra.",
    roles: "Gerencia",
    ruta: "Mi gente → Formularios",
    pantalla: "formularios",
    practicar: DEMO("gerente", "formularios"),
    papel: "Si cada líder pregunta distinto, las respuestas no se pueden sumar. El formulario fija las preguntas de la visita (necesidades del barrio, interés en participar, temas que preocupan) para que la campaña pueda comparar zonas.",
    pasos: [
      { titulo: "Cree el formulario", texto: "Pulse «Nuevo formulario», póngale nombre y agregue las preguntas que el equipo hace en cada visita." },
      { titulo: "Mírelo como lo verá el equipo", texto: "La vista previa muestra el formulario tal como lo llena el líder. Guárdelo cuando esté claro." },
      { titulo: "Actualícelo cuando haga falta", texto: "Con «Editar» cambia las preguntas. Cada vez que guarda, el formulario sube de versión, así se sabe con cuál se hizo cada visita." },
    ],
    ley: "Un formulario no pregunta por quién va a votar la persona ni por su opinión política, ni pide la cédula: la base no lo permite.",
  },

  // Leer el territorio --------------------------------------------------------------------------------------------
  {
    id: "mapa",
    parte: "territorio",
    titulo: "El mapa de la campaña",
    promesa: "Ver dónde está la base, dónde están los votos y qué hacer en cada zona.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Hoy → Mapa y asesor",
    pantalla: "mapa",
    practicar: DEMO("gerente", "mando"),
    papel: "Es la sala de situación. Cruza dos cosas que casi nunca se miran juntas: la base que la campaña ya tiene en cada municipio y los votos que hay en juego allí. De ese cruce sale la acción sugerida para cada zona, y ahí se decide a dónde mandar brigadas, pauta o la agenda del candidato.",
    pasos: [
      { titulo: "La base, verificada", texto: "Arriba a la izquierda: cuántos registrados, cuántos validados y cuántos comprometidos, frente a la meta de votos." },
      { titulo: "Elija qué mirar", texto: "Cambie entre «Qué hacer en cada zona», «Simpatizantes validados», «Avance frente a la meta» y «Cobertura de testigos». Al tocar un municipio se abre su ficha." },
      { titulo: "Dónde actuar hoy", texto: "Abajo, las zonas donde conviene actuar primero, con la acción sugerida y sus porcentajes de base y de votos en juego." },
    ],
    secciones: [
      {
        titulo: "Cómo decide Comando la acción de cada zona",
        tabla: {
          columnas: ["Acción", "Cuándo aparece"],
          filas: [
            ["Enviar brigada", "Hay muchos votos en juego (o atención digital) y poca base en tierra."],
            ["Subir pauta", "Hay estructura en tierra pero poca visibilidad digital. Solo con pauta conectada."],
            ["Territorio de oportunidad", "Mucho potencial sin pauta ni tierra: pide un plan conjunto. Solo con pauta conectada."],
            ["Mantener el ritmo", "Tierra y votos en juego están parejos."],
          ],
        },
        parrafos: ["Mientras la campaña no conecte sus cuentas de pauta digital, Comando solo propone «enviar brigada» o «mantener», y sus textos no hablan de pauta."],
      },
    ],
    consejo: "Use el mapa en «modo sala» en el televisor de la sede: la reunión de seguimiento semanal se hace frente a él.",
  },
  {
    id: "asesor",
    parte: "territorio",
    titulo: "El Asesor IA: qué hace y qué no",
    promesa: "Un estratega que conoce las cifras de su campaña y responde en segundos, sin ver nunca una lista de personas.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Hoy → Mapa y asesor → Asesor IA",
    pantalla: "asesor",
    practicar: DEMO("gerente", "mando"),
    papel: "Convierte las cifras del panel en recomendaciones concretas. En vez de leer tablas, la gerencia pregunta en sus palabras y recibe una respuesta corta, con las fuentes y, si aplica, hasta tres tareas propuestas para aprobar con un clic.",
    pasos: [
      { titulo: "Pregunte en sus palabras", texto: "Use las preguntas sugeridas («¿Dónde actúo esta semana?», «¿Qué líderes debo revisar?», «¿Cómo vamos frente a la meta?», «¿Qué pidieron en las reuniones?») o escriba la suya." },
      { titulo: "Lea la respuesta con sus fuentes", texto: "El Asesor responde en menos de 150 palabras y dice de qué datos salió cada cifra. Los pronósticos vienen como escenarios, con su supuesto: «si el ritmo se mantiene…»." },
      { titulo: "Apruebe lo que le sirva", texto: "Si recomienda una acción, la propone como tarea (brigada, llamadas, revisión de líderes o pauta). Nada se ejecuta hasta que usted pulsa «Aprobar tarea»; al aprobarla queda guardada en la campaña." },
    ],
    secciones: [
      {
        titulo: "Lo que el Asesor puede consultar",
        tabla: {
          columnas: ["Herramienta", "Qué le entrega"],
          filas: [
            ["Resumen de la campaña", "Meta de votos, registrados, validados, comprometidos, líderes, pauta y fecha de la elección."],
            ["Zonas", "Cifras por municipio y la acción sugerida de cada uno, ordenadas por el criterio que haga falta."],
            ["Índice de líderes", "El índice y sus componentes, con los líderes como «L-03», nunca con su nombre."],
            ["Reuniones", "Por zona: reuniones de los últimos 30 días, actas, compromisos vencidos y los temas que más salieron."],
            ["Proponer tarea", "Deja una tarea propuesta para que la gerencia la apruebe. No ejecuta nada."],
          ],
        },
      },
      {
        titulo: "Lo que el Asesor no hace",
        lista: [
          "No recibe nombres, cédulas ni teléfonos de nadie: solo cifras agregadas por zona o por líder.",
          "No envía mensajes, no llama, no cambia datos ni ejecuta tareas por su cuenta.",
          "No ve más allá del alcance de quien pregunta: a un coordinador le responde solo con sus zonas.",
          "No da resultados como seguros ni sugiere condicionar ayudas, empleo o beneficios al voto.",
          "No consulta puestos de votación con cédulas de terceros.",
        ],
      },
      {
        titulo: "Cupo y costo",
        parrafos: [
          "Cada campaña tiene un cupo mensual de IA (por defecto, 10 dólares). La gerencia ve el gasto del mes; si se agota, el Asesor avisa y la gerencia puede pedir una ampliación. En la demostración responde un modelo simulado, con los mismos datos y herramientas.",
        ],
      },
    ],
    ley: "Regla de Comando: la IA nunca recibe listas de personas. Por eso sus respuestas se pueden compartir en una reunión sin exponer a nadie.",
    consejo: "Pregunte cosas que se puedan comprobar en el panel. Si una respuesta le sorprende, abra la zona o el líder en el mapa y mire la cifra usted mismo.",
  },

  // Coordinar y contactar -----------------------------------------------------------------------------------------
  {
    id: "reuniones",
    parte: "contactar",
    titulo: "Reuniones y actas",
    promesa: "Cada reunión con su acta, y las actas como memoria de lo que pidió cada territorio.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Mi gente → Reuniones",
    pantalla: "reuniones",
    practicar: DEMO("gerente", "reuniones"),
    papel: "Lo que se habla con líderes y comunidades se suele perder en libretas. Aquí queda escrito, aprobado y buscable: sirve para preparar la próxima visita del candidato, para el programa de gobierno y para cumplir lo que se prometió.",
    pasos: [
      { titulo: "Programe la reunión", texto: "«Nueva reunión»: qué se va a hacer, tipo (con líderes, comunitaria, sectorial o de equipo), fecha, lugar, zona y quiénes asisten del equipo. De la comunidad solo se anota cuántas personas fueron." },
      { titulo: "Escriba el acta", texto: "Después de la reunión, escriba el resumen, los temas, los acuerdos y los compromisos con su responsable y fecha. Si tiene notas o una foto del acta en papel, la IA puede proponer el borrador; usted lo revisa." },
      { titulo: "Apruebe y busque", texto: "Al aprobar el acta, cada compromiso se vuelve una tarea. En «Base de conocimiento» puede buscar, por ejemplo, «qué pidieron en Solano»." },
    ],
    ley: "Un compromiso no puede ofrecer dinero, mercados ni empleo (art. 390 del Código Penal): Comando lo rechaza y explica por qué. Las actas se guardan sin teléfonos, correos ni números de documento.",
  },
  {
    id: "mensajes",
    parte: "contactar",
    titulo: "Mensajes por SMS y correo",
    promesa: "Escribirle a la base sin arriesgar a la campaña.",
    roles: "Gerencia",
    ruta: "Contactar → Mensajes",
    pantalla: "mensajes",
    practicar: DEMO("gerente", "mensajes"),
    papel: "Es el canal masivo de la campaña: invitaciones a eventos, recordatorios, cierres. Está hecho para que nunca le llegue un mensaje a quien no lo autorizó o pidió no recibir más, que es lo que lleva a quejas y sanciones.",
    pasos: [
      { titulo: "Arme el envío", texto: "«Nuevo envío»: nombre interno, canal (SMS o correo), el texto y a quién va, por zonas, líderes y estado del contacto. Antes de guardar, Comando dice cuántas personas lo recibirán." },
      { titulo: "Apruebe", texto: "Un envío se guarda primero como borrador. Revíselo con calma y apruébelo: al aprobar quedan fijos los destinatarios y ya no se cambian." },
      { titulo: "Envíe por lotes", texto: "Se envía por lotes y solo en horario permitido. Antes de cada lote, Comando vuelve a verificar la autorización y las bajas, y nadie recibe el mismo mensaje dos veces." },
    ],
    ley: "Solo reciben mensajes quienes autorizaron el contacto y no se han dado de baja. Cada mensaje trae un enlace para dejar de recibirlos. WhatsApp no se usa para envíos masivos: es solo de persona a persona.",
  },
  {
    id: "llamadas",
    parte: "contactar",
    titulo: "Llamadas",
    promesa: "Un equipo de llamadas ordenado: una persona a la vez, con guion y sin repetir.",
    roles: "Gerencia y operadores de llamadas",
    ruta: "Contactar → Llamadas · el operador entra a «Llamar»",
    pantalla: "llamadas",
    practicar: DEMO("gerente", "llamadas"),
    papel: "Las llamadas convierten registros en contactos y contactos en validados. Con colas por objetivo (confirmar datos, invitar a un evento) la campaña sabe cuánto falta y cómo le está yendo, y el operador nunca ve la base completa.",
    pasos: [
      { titulo: "Cree la cola", texto: "«Nueva cola»: nombre, a quién se llama (zonas, líderes, estado del contacto) y el guion. Asigne los operadores." },
      { titulo: "El operador llama", texto: "El operador entra a «Llamar» y ve una sola persona a la vez, con su número y el guion. Llama desde su teléfono y registra cómo le fue." },
      { titulo: "Siga el avance", texto: "La cola muestra el avance y los resultados del día. Puede pausarla o cerrarla." },
    ],
    secciones: [
      {
        titulo: "Qué pasa con cada resultado",
        tabla: {
          columnas: ["Resultado", "Qué hace Comando"],
          filas: [
            ["Contestó y habló", "Llamada hecha. Si estaba «sin contactar», queda «contactada»."],
            ["Aceptó la invitación", "Igual: llamada hecha y persona contactada."],
            ["Pidió que la llamen después", "Vuelve a la cola mañana."],
            ["No contestó", "Vuelve a la cola en 2 horas, hasta 3 intentos."],
            ["Número equivocado", "Sale de la cola."],
            ["No quiere que la vuelvan a contactar", "Sale de la cola y queda dada de baja en todos los canales."],
          ],
        },
      },
    ],
    ley: "Si alguien pide no volver a ser contactado, sale de la cola y queda dado de baja en todos los canales. El guion nunca pregunta por quién va a votar.",
  },

  // Día E ---------------------------------------------------------------------------------------------------------
  {
    id: "simulacro",
    parte: "diae",
    titulo: "El simulacro del día E",
    promesa: "Ensayar la jornada completa con los testigos reales, sin que nada de la práctica se mezcle con la elección.",
    roles: "Gerencia (lo inicia y lo termina); coordinación y testigos participan",
    ruta: "Día E → Iniciar simulacro",
    pantalla: "dia-e",
    practicar: DEMO("gerente", "diae"),
    diagrama: "flujo-dia-e",
    papel: "El día de la elección no hay tiempo para aprender. El simulacro deja ensayar, con el equipo real y sus celulares, todo lo que pasará ese día: que cada testigo instale su app, entre, reporte su llegada, envíe novedades y suba la foto del E-14, y que el centro de mando sepa atenderlo. Lo que falle en el simulacro se corrige antes, no el día E.",
    pasos: [
      { titulo: "Prepárelo una semana antes", texto: "Confirme que cada testigo tiene su usuario, la app instalada y su mesa asignada. Acuerde una hora con todos y diga quién atenderá en el centro de mando." },
      { titulo: "Inicie el simulacro", texto: "En Día E, la gerencia pulsa «Iniciar simulacro». Aparece el aviso «Simulacro en curso» y desde ese momento todo lo que se reporte queda marcado como prueba. La jornada simulada dura 60 minutos: empieza al iniciar y «cierra» una hora después." },
      { titulo: "Los testigos reportan", texto: "Cada testigo, desde su app, pulsa «Ya estoy en la mesa», envía al menos una novedad y, después del cierre simulado, toma la foto de un E-14 de práctica. Pídales que lo hagan también sin señal, para comprobar que se envía solo." },
      { titulo: "El centro de mando atiende", texto: "La coordinación y la gerencia siguen el semáforo, asignan un responsable a cada novedad, la atienden y revisan cada E-14 contra su foto, como lo harán el día de la elección." },
      { titulo: "Termine y revise", texto: "Al terminar, la gerencia pulsa «Terminar simulacro». Comando borra las novedades y actas de prueba, devuelve a los testigos a «confirmado» y dice cuánto se borró. Revise qué mesas quedaron en rojo y por qué." },
    ],
    secciones: [
      {
        titulo: "Qué información recoge el simulacro",
        tabla: {
          columnas: ["Dato", "Para qué sirve en el ensayo"],
          filas: [
            ["Mesas con testigo", "Cuántas mesas tienen testigo asignado y cuántos ya reportaron llegada."],
            ["Hora de llegada", "Quién llegó a tiempo: a los 30 minutos sin llegar la mesa pasa a ámbar y a los 60, a rojo."],
            ["Novedades", "Tipo, prioridad y tiempo de atención de cada una; si se escalaron por demora."],
            ["E-14 recibidos y revisados", "Si la foto llegó, si se leyó bien y cuánto tardó la revisión."],
            ["Semáforo por mesa", "El estado de cada mesa en cada momento, igual que el día de la elección."],
          ],
        },
      },
      {
        titulo: "Reglas del simulacro",
        lista: [
          "Solo la gerencia o la administración lo inician y lo terminan, y queda en la auditoría.",
          "Hay un solo simulacro a la vez por campaña.",
          "El día de la elección no se puede iniciar: ese día todo es real.",
          "Lo reportado en el simulacro no se mezcla con los datos reales y se borra al terminarlo. Las fotos de prueba quedan en el almacenamiento privado hasta la limpieza.",
          "Durante el simulacro no se muestra el cumplimiento de los líderes contra el E-14.",
        ],
      },
    ],
    consejo: "Haga dos simulacros: uno con pocos testigos para ajustar el procedimiento y otro, días antes de la elección, con todo el equipo.",
  },
  {
    id: "dia-e",
    parte: "diae",
    titulo: "El día de la elección",
    promesa: "Ver en vivo qué mesas tienen testigo, qué novedades hay y qué E-14 llegaron.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Día E",
    pantalla: "dia-e",
    practicar: DEMO("gerente", "diae"),
    papel: "Es el centro de mando de la jornada. Su trabajo es que ninguna mesa quede sin testigo, que ninguna novedad grave quede sin atender y que cada E-14 llegue y se revise. Al final, deja la consolidación privada de la campaña para contrastarla con el preconteo.",
    pasos: [
      { titulo: "Siga el semáforo", texto: "Cada puesto muestra sus mesas en rojo (actuar ya), ámbar (atención) o verde. Arriba: mesas con testigo, E-14 recibidos y revisados, y novedades pendientes. «Ver solo las mesas que piden atención» filtra lo urgente." },
      { titulo: "Atienda las novedades", texto: "Las novedades llegan con su prioridad. Asigne un responsable de la gerencia o la coordinación, márquela atendida o ciérrela. Si no se atiende a tiempo, Comando la escala." },
      { titulo: "Revise cada E-14", texto: "El testigo sube la foto desde la app, incluso sin señal. Una persona del centro de mando compara los números con la foto y confirma la revisión, o descarta la foto si no sirve. Solo los E-14 revisados cuentan." },
      { titulo: "Cierre la jornada", texto: "Con los E-14 revisados, la consolidación privada y el cumplimiento de los líderes quedan listos para el análisis posterior." },
    ],
    secciones: [
      {
        titulo: "Cuándo se pone roja o ámbar una mesa",
        tabla: {
          columnas: ["Situación", "Ámbar", "Rojo"],
          filas: [
            ["Testigo que no llega (desde la apertura, 8:00 a. m.)", "30 minutos", "60 minutos"],
            ["E-14 que no llega (desde el cierre, 4:00 p. m.)", "60 minutos", "120 minutos"],
            ["Novedad", "Abierta", "Prioridad alta, o sin atender a tiempo"],
            ["Mesa sin testigo asignado", "—", "Siempre"],
          ],
        },
      },
      {
        titulo: "Tiempos de atención de las novedades",
        tabla: {
          columnas: ["Prioridad", "Ejemplos que reporta el testigo", "Se escala a los"],
          filas: [
            ["Alta", "Testigo no admitido por el jurado, posible compra de votos, alteración del orden público", "15 minutos"],
            ["Media", "Fila larga con votantes yéndose, falta material de la mesa, otra", "45 minutos"],
            ["Baja", "Avisos informativos (el reporte de apertura de la mesa no se escala)", "120 minutos"],
          ],
        },
      },
    ],
    ley: "Es la consolidación privada de la campaña: no es un resultado oficial ni reemplaza el preconteo o el escrutinio. El E-14 siempre lo revisa una persona antes de sumarse.",
    consejo: "Ponga una persona solo para revisar E-14 desde las 4:00 p. m.: es el cuello de botella de la tarde.",
  },

  // Cuentas y cumplimiento ----------------------------------------------------------------------------------------
  {
    id: "cuentas",
    parte: "administrar",
    titulo: "Cuentas de la campaña",
    promesa: "El libro de ingresos y gastos al día, con los códigos del CNE.",
    roles: "Gerencia (el candidato puede consultarlo)",
    ruta: "Cuentas",
    pantalla: "cuentas",
    practicar: DEMO("gerente", "finanzas"),
    papel: "La rendición de cuentas es obligatoria y un error ahí puede costar la elección. Llevar el libro al día, con el código del formulario 5B en cada movimiento y su soporte, evita la carrera del final y avisa a tiempo si los gastos se acercan al tope legal.",
    pasos: [
      { titulo: "Fije el tope", texto: "Escriba el tope de gastos que fijó el CNE para su cargo. Comando avisa cuando los gastos pasan del 80 % y del 95 %." },
      { titulo: "Registre cada movimiento", texto: "«Registrar movimiento»: ingreso o gasto, código del formulario 5B, fecha, concepto, quién aporta o a quién se le paga, y el soporte. Nada anónimo." },
      { titulo: "Entréguele al contador", texto: "«Exportar para el contador» arma la plantilla en Excel. El resumen por código se ve igual que en el formulario 5B." },
    ],
    ley: "El informe oficial se presenta en Cuentas Claras. Comando lleva el libro de la campaña y prepara la información, pero no lo reemplaza.",
  },
  {
    id: "cumplimiento",
    parte: "administrar",
    titulo: "Cumplimiento y datos personales",
    promesa: "Responder por los datos de la gente, con plazos y huella de todo.",
    roles: "Gerencia",
    ruta: "Cumplimiento",
    pantalla: "cumplimiento",
    practicar: DEMO("gerente", "datos"),
    papel: "Es el respaldo legal de la campaña. Si alguien pregunta quién autorizó, qué pidió un ciudadano o quién se llevó una lista, la respuesta está aquí, con fecha y responsable.",
    pasos: [
      { titulo: "Mire el estado", texto: "Arriba: qué parte de la base tiene autorización vigente, solicitudes de titulares abiertas, exportaciones recientes y si la opinión política individual está apagada." },
      { titulo: "Atienda las solicitudes", texto: "Cuando alguien pide conocer, corregir o borrar sus datos, o revocar su autorización, regístrelo aquí. Comando calcula el plazo legal en días hábiles y avisa antes de que venza." },
      { titulo: "Exporte con marca", texto: "Solo salen personas con autorización para la finalidad elegida, sin cédula. Cada archivo lleva una marca con su referencia y queda en la auditoría." },
      { titulo: "Revise la auditoría", texto: "Quién hizo qué y cuándo, sin mostrar teléfonos, correos ni cédulas." },
    ],
    ley: "Ley 1581 de 2012: 10 días hábiles para consultas y 15 para reclamos, prorrogables una vez. La opinión política es un dato sensible: está apagada salvo que la campaña la active con autorización especial, y la auditoría nunca la guarda.",
  },
  {
    id: "ajustes",
    parte: "administrar",
    titulo: "Ajustes",
    promesa: "Los datos de la campaña, el tope de gastos y la apariencia del panel.",
    roles: "Gerencia",
    ruta: "Ajustes",
    pantalla: "ajustes",
    practicar: DEMO("gerente", "ajustes"),
    pasos: [
      { titulo: "La campaña", texto: "Candidatura, cargo, día de la elección y meta de votos. Se definen al crear la campaña; para corregirlos se escribe a soporte de Comando." },
      { titulo: "Quién entra y con qué rol", texto: "Un resumen de lo que ve cada rol y el acceso directo a Equipo para invitar o cambiar a alguien." },
      { titulo: "Modo sala", texto: "El mapa y el día E van siempre en oscuro. Si lo prefiere, ponga todo el panel en «modo sala», por ejemplo para el televisor de la sede." },
    ],
  },
];
