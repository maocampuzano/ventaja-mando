// Las guías de uso dentro del panel (Ayuda) y listas para imprimir a PDF: ?guia=imprimir&cual=gerencia|lider|testigo
// y la tarjeta del testigo, ?guia=tarjeta. El contenido está en guia.ts, guiaLider.ts y guiaTestigo.ts; las capturas,
// en public/guia (las toman `npm run guia:capturas` en apps/web y en apps/movil).
import { useEffect, useMemo, useState } from "react";
import type { Capitulo, Diagrama, Seccion } from "./guia";
import { ARCHIVO_TARJETA, GUIAS, URL_APP_DEMO, enlacePractica, type GuiaDef } from "./guias";
import { Logo } from "../comunes";
import "./guia.css";

const NUMEROS_EN_LETRAS = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce",
  "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós",
  "veintitrés", "veinticuatro", "veinticinco"];
const enLetras = (n: number) => NUMEROS_EN_LETRAS[n] ?? String(n);
const mayuscula = (t: string) => t.replace(/^./, (x) => x.toUpperCase());

/** Los recorridos que explica la guía, paso a paso. Son una secuencia, por eso van numerados y con flechas. */
const FLUJOS: Record<Diagrama, { titulo: string; pasos: { titulo: string; detalle: string }[]; vuelta?: string }> = {
  "flujo-base": {
    titulo: "El recorrido de un registro",
    pasos: [
      { titulo: "Registro con autorización", detalle: "Celular del líder, planilla en papel, Excel o formulario" },
      { titulo: "Cola del teléfono", detalle: "Guarda sin señal y envía sola, una sola vez" },
      { titulo: "Base de la campaña", detalle: "Entra «sin contactar»; se revisan repetidos" },
      { titulo: "Contacto y validación", detalle: "Llamadas, mensajes y visitas; la coordinación valida" },
      { titulo: "Mapa, índice y Asesor IA", detalle: "Cifras agregadas para decidir" },
    ],
    vuelta: "Las tareas que aprueba la gerencia vuelven a tierra, a los líderes.",
  },
  "flujo-dia-e": {
    titulo: "El recorrido de un reporte el día E",
    pasos: [
      { titulo: "Testigo en su mesa", detalle: "Llegada, novedades y foto del E-14" },
      { titulo: "App del testigo", detalle: "Guarda sin señal y envía sola" },
      { titulo: "Centro de mando", detalle: "Semáforo por mesa y novedades con responsable" },
      { titulo: "Revisión humana", detalle: "Una persona compara cada E-14 con su foto" },
      { titulo: "Consolidación privada", detalle: "Suma de E-14 revisados y cumplimiento de líderes" },
    ],
  },
};

function Flujo({ d }: { d: Diagrama }) {
  const f = FLUJOS[d];
  return (
    <figure className="guia-flujo" aria-label={f.titulo}>
      <figcaption>{f.titulo}</figcaption>
      <ol>
        {f.pasos.map((p) => <li key={p.titulo}><strong>{p.titulo}</strong><span>{p.detalle}</span></li>)}
      </ol>
      {f.vuelta && <p className="guia-flujo-vuelta">{f.vuelta}</p>}
    </figure>
  );
}

function SeccionGuia({ s }: { s: Seccion }) {
  return (
    <section className="guia-seccion">
      <h3>{s.titulo}</h3>
      {s.parrafos?.map((t) => <p key={t}>{t}</p>)}
      {s.lista && <ul>{s.lista.map((t) => <li key={t}>{t}</li>)}</ul>}
      {s.tabla && (
        <div className="guia-tabla-marco">
          <table className="guia-tabla">
            <thead><tr>{s.tabla.columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>{s.tabla.filas.map((f) => <tr key={f[0]}>{f.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const IconoLey = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
);

/** Un capítulo: lo mismo en pantalla y en papel. En las guías de la app, la captura del celular va al lado del texto.
 *  «compacto» es el capítulo que abre el botón «?» de cada pantalla: sin número, sin captura (la persona ya está en
 *  esa pantalla) y sin el enlace a la demo. */
export function CapituloGuia({ c, numero, celular, compacto = false }: { c: Capitulo; numero?: number; celular: boolean; compacto?: boolean }) {
  const practica = !compacto && enlacePractica(c);
  const imagen = !compacto && c.pantalla && (
    <figure className={celular ? "guia-captura guia-captura-celular" : "guia-captura"}>
      <img src={`guia/${c.pantalla}.jpg`} alt={`Pantalla de ${c.titulo} en la demostración, con datos ficticios`} loading="lazy" />
    </figure>
  );
  const cuerpo = (
    <>
      <h3 className="guia-subtitulo">Paso a paso</h3>
      <ol className="guia-pasos">
        {c.pasos.map((p) => (
          <li key={p.titulo}><span><strong>{p.titulo}.</strong> {p.texto}</span></li>
        ))}
      </ol>
      {c.secciones?.map((s) => <SeccionGuia key={s.titulo} s={s} />)}
    </>
  );
  return (
    <article className={compacto ? "guia-cap guia-cap-compacto" : "guia-cap"} id={compacto ? undefined : `cap-${c.id}`} aria-labelledby={`tit-${c.id}`}>
      <header className="guia-cap-cabeza">
        {numero !== undefined && <span className="guia-cap-num" aria-hidden="true">{numero}</span>}
        <div>
          <h2 id={`tit-${c.id}`}>{c.titulo}</h2>
          <p className="guia-promesa">{c.promesa}</p>
        </div>
      </header>
      <dl className="guia-meta">
        <div><dt>Quién lo usa</dt><dd>{c.roles}</dd></div>
        <div><dt>Dónde está</dt><dd>{c.ruta}</dd></div>
      </dl>
      {c.papel && (
        <aside className="guia-papel-campana" aria-label="Su papel en la campaña">
          <strong>Su papel en la campaña</strong>
          <p>{c.papel}</p>
        </aside>
      )}
      {c.diagrama && <Flujo d={c.diagrama} />}
      {celular && imagen ? (
        <div className="guia-cap-celular"><div className="guia-cap-texto">{cuerpo}</div>{imagen}</div>
      ) : (<>{imagen}{cuerpo}</>)}
      {c.ley && (
        <aside className="guia-ley" aria-label="Lo que dice la ley">
          <IconoLey />
          <div><strong>Lo que dice la ley</strong><p>{c.ley}</p></div>
        </aside>
      )}
      {c.consejo && <p className="guia-consejo"><strong>Consejo:</strong> {c.consejo}</p>}
      {practica && (
        <p className="guia-practicar">
          <a href={practica} target="_blank" rel="noreferrer">Practicar en la demo</a>
          <span className="guia-url">{practica.replace(/^https:\/\//, "")}</span>
        </p>
      )}
    </article>
  );
}

const numerosDe = (g: GuiaDef) => new Map(g.capitulos.map((c, i) => [c.id, i + 1]));

/** Pantalla de Ayuda del panel: la guía de la gerencia (índice, búsqueda y capítulos) y las guías para el equipo.
 *  «capitulo» la abre en ese capítulo (desde «Ver en la guía completa» del botón «?»). */
export function Ayuda({ capitulo, alRepetirRecorrido }: { capitulo?: string; alRepetirRecorrido?: () => void } = {}) {
  const g = GUIAS.gerencia;
  const numeros = useMemo(() => numerosDe(g), [g]);
  const [texto, setTexto] = useState("");
  const visibles = useMemo(() => {
    const q = texto.trim().toLowerCase();
    if (!q) return g.capitulos;
    return g.capitulos.filter((c) => JSON.stringify(c).toLowerCase().includes(q));
  }, [texto, g]);
  const capitulosDe = (parte: string) => visibles.filter((c) => c.parte === parte);
  useEffect(() => {
    if (capitulo) document.getElementById(`cap-${capitulo}`)?.scrollIntoView({ block: "start" });
  }, [capitulo]);

  return (
    <div className="pagina">
    <div className="guia guia-panel">
      <div className="pagina-cabeza">
        <div>
          <h1>Guía de Comando</h1>
          <p className="tenue">Cómo usar cada pantalla, paso a paso. Las imágenes son de la demostración, con datos ficticios.</p>
        </div>
        <div className="guia-acciones">
          {alRepetirRecorrido && <button className="btn" onClick={alRepetirRecorrido}>Repetir el recorrido</button>}
          <a className="btn" href={g.archivo} download>Descargar la guía en PDF</a>
        </div>
      </div>

      <section className="guia-equipo" aria-label="Guías para su equipo">
        <div>
          <h2>Guías para su equipo</h2>
          <p className="tenue">Envíelas a sus líderes y testigos por WhatsApp o imprímalas. Cada una explica su app paso a paso.</p>
        </div>
        <ul>
          <li><a href={GUIAS.lider.archivo} download><strong>Guía del líder</strong><span>Registrar con autorización, planillas, Mi gente y trabajo sin señal.</span></a></li>
          <li><a href={GUIAS.testigo.archivo} download><strong>Guía del testigo</strong><span>Preparar la app, llegar a la mesa, novedades y foto del E-14.</span></a></li>
          <li><a href={ARCHIVO_TARJETA} download><strong>Tarjeta del testigo para el día E</strong><span>Una página para llevar a la mesa, con la hora de cada paso.</span></a></li>
        </ul>
      </section>

      <div className="guia-cuerpo">
        <nav className="guia-indice" aria-label="Índice de la guía">
          <label className="campo">Buscar en la guía
            <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Por ejemplo: planillas, E-14, autorización" />
          </label>
          {g.partes.map((p) => {
            const caps = capitulosDe(p.id);
            if (!caps.length) return null;
            return (
              <div key={p.id} className="guia-indice-parte">
                <h3>{p.titulo}</h3>
                <ul>{caps.map((c) => <li key={c.id}><a href={`#cap-${c.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`cap-${c.id}`)?.scrollIntoView({ behavior: "smooth" }); }}>{c.titulo}</a></li>)}</ul>
              </div>
            );
          })}
        </nav>
        <div className="guia-capitulos">
          {visibles.length === 0 && <p className="tenue">No hay capítulos con «{texto}». Pruebe con otra palabra, por ejemplo «mapa» o «llamadas».</p>}
          {g.partes.map((p) => {
            const caps = capitulosDe(p.id);
            if (!caps.length) return null;
            return (
              <section key={p.id} className="guia-parte" aria-label={p.titulo}>
                <h2 className="guia-parte-titulo">{p.titulo}</h2>
                <p className="tenue">{p.entrada}</p>
                {caps.map((c) => <CapituloGuia key={c.id} c={c} numero={numeros.get(c.id)!} celular={g.celular} />)}
              </section>
            );
          })}
        </div>
      </div>
    </div>
    </div>
  );
}

/** Una guía completa para imprimir a PDF: portada, índice con enlaces, partes, capítulos y cierre. */
export function GuiaImprimible({ guia: g }: { guia: GuiaDef }) {
  const numeros = numerosDe(g);
  const capitulosDe = (parte: string) => g.capitulos.filter((c) => c.parte === parte);
  return (
    <div className="guia guia-papel">
      <section className={g.celular ? "guia-portada guia-portada-app" : "guia-portada"}>
        <div className="guia-portada-marca"><Logo /> <span>Comando</span></div>
        <img className="guia-portada-mapa" src={`guia/${g.portada}.jpg`} alt="" />
        <div className="guia-portada-texto">
          <h1>{g.titulo}</h1>
          <p className="guia-portada-sub">{g.subtitulo}</p>
          <p className="guia-portada-pie">Comando de Ventaja Electoral, edición Colombia.</p>
        </div>
      </section>

      <section className="guia-hoja guia-indice-papel" aria-label="Índice">
        <h2>Qué encontrará</h2>
        <p className="guia-lead">{mayuscula(enLetras(g.capitulos.length))} capítulos. {g.lead} Toque un capítulo para ir a él.</p>
        {g.partes.map((p) => (
          <div key={p.id} className="guia-indice-bloque">
            <h3>{p.titulo}</h3>
            <p className="tenue">{p.entrada}</p>
            <ol>
              {capitulosDe(p.id).map((c) => (
                <li key={c.id} value={numeros.get(c.id)}><a href={`#cap-${c.id}`}>{c.titulo}</a></li>
              ))}
            </ol>
          </div>
        ))}
        <aside className="guia-ley guia-nota-demo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8v5" /><path d="M12 16.5h.01" /></svg>
          <div><strong>Todo lo que ve es ficticio</strong><p>Las pantallas son de una campaña inventada a la Gobernación del Caquetá. Los municipios y sus límites son reales (DANE); la candidata, los líderes, las personas y las cifras no. {g.practica}</p></div>
        </aside>
      </section>

      {g.partes.map((p, i) => (
        <div key={p.id}>
          <section className="guia-separador">
            <p className="guia-separador-num">Parte {i + 1}</p>
            <h2>{p.titulo}</h2>
            <p>{p.entrada}</p>
          </section>
          {capitulosDe(p.id).map((c) => (
            <section key={c.id} className="guia-hoja"><CapituloGuia c={c} numero={numeros.get(c.id)!} celular={g.celular} /></section>
          ))}
        </div>
      ))}

      {g.cierre && (
        <section className="guia-hoja guia-cierre">
          <h2>{g.cierre.titulo}</h2>
          <ol className="guia-pasos">
            {g.cierre.pasos.map((p) => <li key={p.titulo}><span><strong>{p.titulo}.</strong> {p.texto}</span></li>)}
          </ol>
          <p className="guia-lead">{g.cierre.texto}</p>
        </section>
      )}
    </div>
  );
}

/** Tarjeta del testigo para el día E: una página para imprimir y llevar a la mesa. Los horarios son los de diaE.ts. */
export function TarjetaTestigo() {
  return (
    <div className="guia guia-papel guia-tarjeta">
      <header className="guia-tarjeta-cabeza">
        <div className="guia-portada-marca guia-tarjeta-marca"><Logo /> <span>Comando</span></div>
        <div>
          <h1>Tarjeta del testigo</h1>
          <p>El día de la elección, en la mesa. Lleve el celular cargado y una batería externa.</p>
        </div>
      </header>

      <dl className="guia-tarjeta-datos">
        <div><dt>Mi puesto</dt><dd /></div>
        <div><dt>Mi mesa</dt><dd /></div>
        <div><dt>Mi coordinador</dt><dd /></div>
        <div><dt>Su teléfono</dt><dd /></div>
      </dl>

      <ol className="guia-tarjeta-linea">
        <li><strong>La víspera</strong><span>Abra la app con señal y compruebe que muestra su puesto y su mesa. Cargue el celular.</span></li>
        <li><strong>Antes de las 8:00 a. m.</strong><span>Llegue al puesto, preséntese al jurado con su credencial de testigo.</span></li>
        <li><strong>Mesa instalada</strong><span>Toque «Ya estoy en la mesa». Si no avisa en 30 minutos, el centro de mando lo busca.</span></li>
        <li><strong>Durante la jornada</strong><span>Si algo pasa, «Reportar una novedad»: elija el tipo, escriba qué vio y envíela. No confronte a nadie.</span></li>
        <li><strong>4:00 p. m., cierre</strong><span>Acompañe el conteo hasta el final.</span></li>
        <li><strong>E-14 listo</strong><span>Foto de frente, todo el formulario visible y legible, una foto por hoja. Mire que el avance llegue al 100 %.</span></li>
      </ol>

      <div className="guia-tarjeta-columnas">
        <section>
          <h2>Si no hay señal</h2>
          <ul>
            <li>Todo queda guardado en el teléfono y se envía solo al volver la señal.</li>
            <li>No desinstale la app ni cierre sesión con fotos pendientes.</li>
            <li>Si dos horas después del cierre no ha podido enviar el E-14, busque señal o llame a su coordinador.</li>
          </ul>
        </section>
        <section>
          <h2>Nunca</h2>
          <ul>
            <li>tome fotos de tarjetones marcados, de votantes ni del cubículo;</li>
            <li>ofrezca ni reciba nada a cambio del voto;</li>
            <li>haga campaña dentro del puesto ni comparta las fotos del E-14 por fuera de la app.</li>
          </ul>
        </section>
      </div>

      <p className="guia-tarjeta-pie">Novedades urgentes: testigo no admitido, posible compra de votos, alteración del orden público. Lo que reúne la campaña es una consolidación privada, no el resultado oficial. Practique en {URL_APP_DEMO.replace(/^https:\/\//, "")} con testigo@demo.co.</p>
    </div>
  );
}
