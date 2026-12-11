// Guía corta del testigo (fase 3 de la guía, docs/guia/README.md). El testigo usa la app de Android de Comando el día
// de la elección. Las capturas son de la app en modo demo, con datos ficticios. Los tiempos son los de nucleo/diaE.ts.
import type { Capitulo, Parte } from "./guia";

export const PARTES_TESTIGO: Parte[] = [
  { id: "antes", titulo: "Antes del día E", entrada: "Instalar, entrar y ensayar para que el día de la elección todo funcione." },
  { id: "jornada", titulo: "El día de la elección", entrada: "Llegada, novedades y la foto del E-14, con o sin señal." },
  { id: "reglas", titulo: "Reglas del testigo", entrada: "Lo que protege el voto, a usted y a la campaña." },
];

export const CAPITULOS_TESTIGO: Capitulo[] = [
  {
    id: "testigo-antes",
    parte: "antes",
    titulo: "Prepárese",
    promesa: "Quince minutos la semana anterior evitan los problemas del día de la elección.",
    roles: "Testigo",
    ruta: "App de Comando para Android",
    pantalla: "app-entrada",
    practicar: "app",
    papel: "El testigo es los ojos de la campaña en la mesa. Su app le avisa al centro de mando que llegó, le cuenta lo que pasa y, al final, le envía la foto del E-14. Si la app está lista desde antes, el día de la elección solo tiene que tocar tres botones.",
    pasos: [
      { titulo: "Instale la app", texto: "La campaña le envía el enlace de la app de Android. Ábralo en el celular, permita instalar aplicaciones de esa fuente si el teléfono lo pregunta, y toque «Instalar»." },
      { titulo: "Entre con señal", texto: "Entre con su correo y su contraseña antes del día E, con señal. Desde ahí la app abre aunque no haya conexión." },
      { titulo: "Compruebe su mesa", texto: "Verifique que la app muestre su puesto y su número de mesa. Si no es la suya, avísele a su coordinador." },
      { titulo: "Participe en el simulacro", texto: "La campaña hará un ensayo: reporte su llegada, envíe una novedad y suba la foto de un E-14 de práctica. Nada de eso cuenta y se borra al terminar." },
    ],
    consejo: "El día E lleve el celular cargado y una batería externa. La app funciona sin señal, pero no sin batería.",
  },
  {
    id: "testigo-mesa",
    parte: "jornada",
    titulo: "Llegar a la mesa",
    promesa: "Un toque y el centro de mando sabe que su mesa está cubierta.",
    roles: "Testigo",
    ruta: "App → Su mesa → 1. Apertura",
    pantalla: "app-testigo-mesa",
    practicar: "app",
    pasos: [
      { titulo: "Llegue antes de la apertura", texto: "Las mesas abren a las 8:00 a. m. Llegue con tiempo, preséntese al jurado con su credencial de testigo." },
      { titulo: "Toque «Ya estoy en la mesa»", texto: "Cuando la mesa esté instalada y usted esté en su puesto, avise con ese botón. En el centro de mando su mesa pasa a «en la mesa»." },
      { titulo: "Si no llega a tiempo", texto: "A los 30 minutos de la apertura sin su aviso, su mesa se pone en ámbar en el centro de mando; a los 60, en rojo, y la coordinación lo buscará." },
    ],
  },
  {
    id: "testigo-novedad",
    parte: "jornada",
    titulo: "Reportar una novedad",
    promesa: "Lo que pasa en la mesa llega al centro de mando con su prioridad y alguien responde.",
    roles: "Testigo",
    ruta: "App → Su mesa → 3. Reportar una novedad",
    pantalla: "app-testigo-novedad",
    practicar: "app",
    pasos: [
      { titulo: "Elija qué pasa", texto: "Fila larga con votantes yéndose, testigo no admitido por el jurado, falta material de la mesa, posible compra de votos, alteración del orden público u otra. Las urgentes van marcadas." },
      { titulo: "Cuente qué vio", texto: "En «¿Qué pasó?» escriba en pocas palabras lo que vio, sin nombres de votantes." },
      { titulo: "Envíela", texto: "Toque «Enviar novedad». En el centro de mando la reciben con un responsable. Las urgentes se escalan si nadie las atiende en 15 minutos; las demás, en 45." },
    ],
    ley: "No confronte a nadie. Reporte lo que vio; la campaña lo escala al abogado y a las autoridades.",
  },
  {
    id: "testigo-e14",
    parte: "jornada",
    titulo: "La foto del E-14",
    promesa: "La foto del acta llega al centro de mando aunque no haya señal, una sola vez y revisada por una persona.",
    roles: "Testigo",
    ruta: "App → Su mesa → 2. Fotos del E-14",
    pantalla: "app-testigo-e14",
    practicar: "app",
    papel: "El E-14 es el documento que dice cuántos votos sacó cada candidatura en su mesa. Su foto permite que la campaña haga su propia consolidación esa misma noche y detecte errores para reclamar en el escrutinio.",
    pasos: [
      { titulo: "Espere el escrutinio", texto: "Las mesas cierran a las 4:00 p. m. Cuando el jurado termine el conteo y diligencie el E-14, pida verlo." },
      { titulo: "Tome la foto", texto: "De frente, con todo el formulario visible y legible. Si el E-14 tiene varias hojas, una foto por hoja. También puede elegirla de la galería (JPG o PNG)." },
      { titulo: "Mire el avance", texto: "«Envío de los E-14» muestra cuántas fotos llegaron, cuántas faltan y el estado de la conexión. Sin señal se guardan y se envían solas; si elige dos veces la misma foto, no se repite." },
    ],
    secciones: [
      {
        titulo: "Si no hay señal",
        lista: [
          "La foto queda guardada en el teléfono, en un lugar que no se borra al cerrar la app ni al reiniciar.",
          "Se envía sola cuando vuelva la señal, y el teléfono lo vuelve a intentar cada 20 minutos aunque la app esté cerrada.",
          "No desinstale la app ni cierre sesión mientras haya fotos pendientes: la app no lo deja.",
        ],
      },
    ],
    ley: "Lo que reúne la campaña es una consolidación privada: no es el resultado oficial ni reemplaza el preconteo o el escrutinio. Cada E-14 lo revisa una persona antes de sumarse.",
    consejo: "Si en dos horas después del cierre no ha podido enviar la foto, el centro de mando verá su mesa en rojo: busque señal o llame a su coordinador.",
  },
  {
    id: "testigo-reglas",
    parte: "reglas",
    titulo: "Lo que nunca se hace",
    promesa: "El testigo vigila y reporta; no interviene.",
    roles: "Testigo",
    ruta: "Siempre",
    practicar: "",
    pasos: [
      { titulo: "Proteja el secreto del voto", texto: "Nunca tome fotos de tarjetones marcados, de votantes ni del cubículo. La única foto que la app pide es la del E-14." },
      { titulo: "No confronte", texto: "Si ve algo irregular, repórtelo como novedad y deje que la campaña actúe con su abogado." },
    ],
    secciones: [
      {
        titulo: "Además",
        lista: [
          "No ofrezca ni reciba nada a cambio del voto.",
          "No haga campaña dentro del puesto de votación.",
          "No comparta las fotos del E-14 por fuera de la app.",
          "Siga las instrucciones del jurado y de la autoridad electoral.",
        ],
      },
    ],
  },
];
