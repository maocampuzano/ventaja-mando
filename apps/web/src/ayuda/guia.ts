// Guía de uso de Comando para el candidato y la gerencia (fase 1 de la guía, docs/guia/README.md).
// Una sola fuente para la página de Ayuda del panel, el PDF de la guía y, más adelante, los guiones de los videos.
// Los textos son propios de Comando (regla 9: nada copiado de otros productos) y las pantallas son de la demostración,
// con datos ficticios.

/** La demostración publicada: ahí se practica sin tocar datos reales. */
export const URL_DEMO = (import.meta.env.VITE_URL_DEMO as string | undefined) || "https://demo.ventaja-mando-prueba.pages.dev";
/** El PDF de la guía, servido por el panel (lo genera `npm run guia:pdf`). */
export const ARCHIVO_PDF = "guia/comando-guia-candidato-y-gerencia.pdf";

export type Parte = { id: string; titulo: string; entrada: string };

export type Paso = { titulo: string; texto: string };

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
  /** Captura en apps/web/public/guia/<pantalla>.jpg (apps/web/guia/pantallas.ts). */
  pantalla: string;
  /** Enlace a la misma pantalla en la demostración: #rol-vista. */
  practicar: string;
  pasos: Paso[];
  /** «Lo que dice la ley» o la regla de la casa que esta pantalla hace cumplir. */
  ley?: string;
  /** Un consejo de uso, corto. */
  consejo?: string;
};

export const PARTES: Parte[] = [
  { id: "empezar", titulo: "Empezar", entrada: "Entrar, ubicarse y poner la campaña en marcha el mismo día." },
  { id: "base", titulo: "Construir la base", entrada: "El equipo, la gente que se suma y cómo se comprueba cada registro." },
  { id: "territorio", titulo: "Leer el territorio", entrada: "Dónde está la base, dónde están los votos y qué hacer esta semana." },
  { id: "contactar", titulo: "Coordinar y contactar", entrada: "Reuniones, mensajes y llamadas, siempre con autorización." },
  { id: "diae", titulo: "Día E", entrada: "Testigos en las mesas, novedades y E-14 revisados por una persona." },
  { id: "administrar", titulo: "Cuentas y cumplimiento", entrada: "El libro de la campaña, los datos personales y la configuración." },
];

const DEMO = (rol: string, vista: string) => `#${rol}-${vista}`;

export const CAPITULOS: Capitulo[] = [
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
    pasos: [
      { titulo: "Ponga la campaña en marcha", texto: "Arriba aparece «Ponga su campaña en marcha»: siete pasos en orden (tope de gastos, coordinadores, base, planillas, formulario, Asesor IA y día E). Cada uno trae su botón y se marca solo cuando queda hecho. Cuando termine, puede ocultarlo." },
      { titulo: "Resuelva «Para hoy»", texto: "La lista trae lo que espera a una persona: planillas por revisar, actas por aprobar, solicitudes de titulares que vencen. Cada pendiente tiene un botón que lleva directo a la pantalla donde se resuelve." },
      { titulo: "Lea los avisos", texto: "A la derecha, los avisos señalan lo que conviene mirar: zonas por debajo de su meta, compromisos vencidos, registros que aparecen con más de un líder o gastos cerca del tope del CNE." },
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
    pasos: [
      { titulo: "Cómo vamos", texto: "El porcentaje de la meta de votos que ya está comprometido, con su barra. Debajo, la base: cuántos registros hay y cuántos ya comprobó la coordinación." },
      { titulo: "Dónde está la oportunidad", texto: "Las zonas donde hay muchos votos en juego y poca base todavía, con la acción sugerida para cada una." },
      { titulo: "Decisiones de hoy", texto: "Las tareas que la gerencia aprobó hoy, por ejemplo las que propuso el Asesor IA. El candidato ve las decisiones; la gerencia las ejecuta." },
    ],
    ley: "El candidato ve cifras agregadas y nunca listas de personas. Así se protege a la gente registrada y a la campaña.",
  },
  {
    id: "equipo",
    parte: "base",
    titulo: "Armar el equipo",
    promesa: "Cada integrante entra con su rol y sus zonas, y nadie ve más de lo que necesita.",
    roles: "Gerencia",
    ruta: "Mi gente → Equipo",
    pantalla: "equipo",
    practicar: DEMO("gerente", "equipo"),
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
    pasos: [
      { titulo: "Lea el índice", texto: "Cada líder tiene un índice de 0 a 100 que suma cuatro cosas: calidad (cuántos de sus registros se validaron), limpieza (pocos repetidos con otros líderes), tareas cumplidas y avance frente a su meta." },
      { titulo: "Empiece por los más bajos", texto: "«Ver primero los más bajos» ordena la lista para revisar a quienes necesitan apoyo. Al abrir un líder se ve su zona, su meta y el detalle de cada componente." },
      { titulo: "Escríbale", texto: "Desde la ficha del líder puede abrir su WhatsApp con un mensaje listo. Lo envía usted, desde su teléfono." },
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
    pasos: [
      { titulo: "Prepare el archivo", texto: "Sirve un Excel o un CSV con una fila de encabezados. Lo obligatorio es el nombre y si la persona autorizó el uso de sus datos. Celular, zona, cédula y lo demás son opcionales." },
      { titulo: "Revise antes de guardar", texto: "Comando reconoce las columnas solo y muestra qué filas entran, cuáles no y por qué: sin autorización, cédula repetida, posible duplicado. Corrija lo que haga falta." },
      { titulo: "Importe y lea el resultado", texto: "Al confirmar, el resumen dice cuántas personas nuevas entraron, cuántas ya estaban y cuáles rechazó la base." },
    ],
    ley: "Nadie entra a la base sin autorización registrada (Ley 1581 de 2012): una fila sin autorización no se importa.",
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
    pasos: [
      { titulo: "Imprima la planilla de cada líder", texto: "Elija el líder, cuántas hojas y para qué autoriza cada persona. Cada hoja trae un código QR que dice de qué lote y de qué líder es, y el texto de autorización que firma la gente." },
      { titulo: "El líder toma la foto", texto: "Desde su celular, el líder escanea la hoja diligenciada. Si no hay señal, la foto queda guardada y se envía sola al volver la conexión." },
      { titulo: "Revise y apruebe", texto: "La IA lee la foto y marca en ámbar lo dudoso y en rojo lo repetido. Una persona compara cada fila con la foto, corrige y aprueba la hoja. Solo entonces entran los registros." },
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
    pasos: [
      { titulo: "Cree el formulario", texto: "Pulse «Nuevo formulario», póngale nombre y agregue las preguntas que el equipo hace en cada visita." },
      { titulo: "Mírelo como lo verá el equipo", texto: "La vista previa muestra el formulario tal como lo llena el líder. Guárdelo cuando esté claro." },
      { titulo: "Actualícelo cuando haga falta", texto: "Con «Editar» cambia las preguntas. Cada vez que guarda, el formulario sube de versión, así se sabe con cuál se hizo cada visita." },
    ],
    ley: "Un formulario no pregunta por quién va a votar la persona ni por su opinión política, ni pide la cédula: la base no lo permite.",
  },
  {
    id: "mapa",
    parte: "territorio",
    titulo: "El mapa y el Asesor IA",
    promesa: "Ver dónde está la base, dónde están los votos y qué hacer esta semana.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Hoy → Mapa y asesor",
    pantalla: "mapa",
    practicar: DEMO("gerente", "mando"),
    pasos: [
      { titulo: "La base, sin inflar", texto: "Arriba a la izquierda: cuántos registrados, cuántos validados y cuántos comprometidos, frente a la meta de votos." },
      { titulo: "Elija qué mirar", texto: "Cambie entre «Qué hacer en cada zona», «Simpatizantes validados», «Avance frente a la meta» y «Cobertura de testigos». Al tocar un municipio se abre su ficha." },
      { titulo: "Dónde actuar hoy", texto: "Abajo, las zonas donde conviene actuar primero, con la acción sugerida: brigada, pauta o mantener." },
      { titulo: "Pregúntele al Asesor IA", texto: "A la derecha, pregunte en sus palabras, por ejemplo «¿dónde actúo esta semana?». El Asesor responde con las cifras de su alcance, dice de dónde salió cada dato y puede proponer tareas. Ninguna tarea se ejecuta hasta que usted la aprueba." },
    ],
    ley: "El Asesor IA trabaja solo con cifras agregadas: nunca recibe listas de personas. Sus pronósticos son escenarios con supuestos, no certezas.",
  },
  {
    id: "reuniones",
    parte: "contactar",
    titulo: "Reuniones y actas",
    promesa: "Cada reunión con su acta, y las actas como memoria de lo que pidió cada territorio.",
    roles: "Gerencia, candidato y coordinación",
    ruta: "Mi gente → Reuniones",
    pantalla: "reuniones",
    practicar: DEMO("gerente", "reuniones"),
    pasos: [
      { titulo: "Programe la reunión", texto: "«Nueva reunión»: qué se va a hacer, tipo (con líderes, comunitaria, sectorial o de equipo), fecha, lugar, zona y quiénes asisten del equipo. De la comunidad solo se anota cuántas personas fueron." },
      { titulo: "Escriba el acta", texto: "Después de la reunión, escriba el resumen, los temas, los acuerdos y los compromisos con su responsable y fecha. Si tiene notas o una foto del acta en papel, la IA puede proponer el borrador; usted lo revisa." },
      { titulo: "Apruebe y busque", texto: "Al aprobar el acta, cada compromiso se vuelve una tarea. En «Base de conocimiento» puede buscar, por ejemplo, «qué pidieron en Solano»." },
    ],
    ley: "Un compromiso no puede ofrecer dinero, mercados ni empleo (art. 390 del Código Penal): Comando lo rechaza y explica por qué.",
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
    pasos: [
      { titulo: "Arme el envío", texto: "«Nuevo envío»: nombre interno, canal (SMS o correo), el texto y a quién va, por zonas, líderes y estado del contacto. Antes de guardar, Comando dice cuántas personas lo recibirán." },
      { titulo: "Apruebe", texto: "Un envío se guarda primero como borrador. Revíselo con calma y apruébelo: al aprobar quedan fijos los destinatarios y ya no se cambian." },
      { titulo: "Envíe por lotes", texto: "Se envía por lotes y solo en horario permitido. Antes de cada lote, Comando vuelve a verificar la autorización y las bajas." },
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
    pasos: [
      { titulo: "Cree la cola", texto: "«Nueva cola»: nombre, a quién se llama (zonas, líderes, estado del contacto) y el guion. Asigne los operadores." },
      { titulo: "El operador llama", texto: "El operador entra a «Llamar» y ve una sola persona a la vez, con su número y el guion. Llama desde su teléfono y registra cómo le fue." },
      { titulo: "Siga el avance", texto: "La cola muestra el avance y los resultados del día. Quien pide que lo llamen después vuelve mañana; quien no contesta, en dos horas, hasta tres intentos. Puede pausar o cerrar la cola." },
    ],
    ley: "Si alguien pide no volver a ser contactado, sale de la cola y queda dado de baja en todos los canales. El guion nunca pregunta por quién va a votar.",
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
    pasos: [
      { titulo: "Ensaye con un simulacro", texto: "Antes del día, «Iniciar simulacro» abre una jornada de prueba con los testigos. Lo que se reporte en el simulacro no se mezcla con la elección y se borra al terminar." },
      { titulo: "Siga el semáforo", texto: "Cada puesto muestra sus mesas en rojo (actuar ya), ámbar (atención) o verde. Arriba: mesas con testigo, E-14 recibidos y novedades pendientes." },
      { titulo: "Revise cada E-14", texto: "El testigo sube la foto desde la app, incluso sin señal. Una persona del centro de mando compara los números con la foto y confirma la revisión. Solo los E-14 revisados cuentan." },
      { titulo: "Atienda las novedades", texto: "Las novedades que reportan los testigos llegan con su prioridad. Asígnele un responsable; si se vencen, Comando las escala." },
    ],
    ley: "Es la consolidación privada de la campaña: no es un resultado oficial ni reemplaza el preconteo o el escrutinio. El E-14 siempre lo revisa una persona.",
    consejo: "Haga al menos un simulacro con todos los testigos una semana antes: así aprenden a subir la foto sin señal.",
  },
  {
    id: "cuentas",
    parte: "administrar",
    titulo: "Cuentas de la campaña",
    promesa: "El libro de ingresos y gastos al día, con los códigos del CNE.",
    roles: "Gerencia (el candidato puede consultarlo)",
    ruta: "Cuentas",
    pantalla: "cuentas",
    practicar: DEMO("gerente", "finanzas"),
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
    pasos: [
      { titulo: "Mire el estado", texto: "Arriba: qué parte de la base tiene autorización vigente, solicitudes de titulares abiertas, exportaciones recientes y si la opinión política individual está apagada." },
      { titulo: "Atienda las solicitudes", texto: "Cuando alguien pide conocer, corregir o borrar sus datos, o revocar su autorización, regístrelo aquí. Comando calcula el plazo legal en días hábiles y avisa antes de que venza." },
      { titulo: "Exporte con marca", texto: "Solo salen personas con autorización para la finalidad elegida, sin cédula. Cada archivo lleva una marca con su referencia y queda en la auditoría." },
      { titulo: "Revise la auditoría", texto: "Quién hizo qué y cuándo, sin mostrar teléfonos, correos ni cédulas." },
    ],
    ley: "Ley 1581 de 2012: 10 días hábiles para consultas y 15 para reclamos, prorrogables una vez. La opinión política es un dato sensible: está apagada salvo que la campaña la active con autorización especial.",
  },
  {
    id: "ajustes",
    parte: "administrar",
    titulo: "Ajustes y roles",
    promesa: "Los datos de la campaña, el tope de gastos y quién ve qué.",
    roles: "Gerencia",
    ruta: "Ajustes",
    pantalla: "ajustes",
    practicar: DEMO("gerente", "ajustes"),
    pasos: [
      { titulo: "La campaña", texto: "Candidatura, cargo, día de la elección y meta de votos. Se definen al crear la campaña; para corregirlos se escribe a soporte de Comando." },
      { titulo: "Qué ve cada rol", texto: "Gerente: todo. Candidato: resumen, cuentas y día E, sin listas de personas. Coordinador: solo sus zonas. Líder: su bandeja en el celular. Testigo: su mesa el día E. Operador: una persona a la vez." },
      { titulo: "Modo sala", texto: "El mapa y el día E van siempre en oscuro. Si lo prefiere, ponga todo el panel en «modo sala», por ejemplo para el televisor de la sede." },
    ],
  },
];
