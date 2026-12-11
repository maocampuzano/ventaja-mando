// La guía de uso dentro del panel (Ayuda) y la misma guía lista para imprimir a PDF (?guia=imprimir).
// El contenido está en guia.ts; las capturas, en public/guia (las toma `npm run guia:capturas`).
import { useMemo, useState } from "react";
import { ARCHIVO_PDF, CAPITULOS, PARTES, URL_DEMO, type Capitulo, type Diagrama, type Seccion } from "./guia";
import { Logo } from "../comunes";
import "./guia.css";


const capitulosDe = (parte: string) => CAPITULOS.filter((c) => c.parte === parte);
const NUMEROS_EN_LETRAS = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce",
  "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós",
  "veintitrés", "veinticuatro", "veinticinco"];
const enLetras = (n: number) => NUMEROS_EN_LETRAS[n] ?? String(n);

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
const enlaceDemo = (c: Capitulo) => `${URL_DEMO}/${c.practicar}`;

/** Un capítulo: lo mismo en pantalla y en papel. */
function CapituloGuia({ c, numero }: { c: Capitulo; numero: number }) {
  return (
    <article className="guia-cap" id={`cap-${c.id}`} aria-labelledby={`tit-${c.id}`}>
      <header className="guia-cap-cabeza">
        <span className="guia-cap-num" aria-hidden="true">{numero}</span>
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
      {c.pantalla && (
        <figure className="guia-captura">
          <img src={`guia/${c.pantalla}.jpg`} alt={`Pantalla de ${c.titulo} en la demostración, con datos ficticios`} loading="lazy" />
        </figure>
      )}
      <h3 className="guia-subtitulo">Paso a paso</h3>
      <ol className="guia-pasos">
        {c.pasos.map((p) => (
          <li key={p.titulo}><span><strong>{p.titulo}.</strong> {p.texto}</span></li>
        ))}
      </ol>
      {c.secciones?.map((s) => <SeccionGuia key={s.titulo} s={s} />)}
      {c.ley && (
        <aside className="guia-ley" aria-label="Lo que dice la ley">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
          <div><strong>Lo que dice la ley</strong><p>{c.ley}</p></div>
        </aside>
      )}
      {c.consejo && <p className="guia-consejo"><strong>Consejo:</strong> {c.consejo}</p>}
      {c.practicar && (
        <p className="guia-practicar">
          <a href={enlaceDemo(c)} target="_blank" rel="noreferrer">Practicar en la demo</a>
          <span className="guia-url">{enlaceDemo(c).replace(/^https:\/\//, "")}</span>
        </p>
      )}
    </article>
  );
}

const numeros = new Map(CAPITULOS.map((c, i) => [c.id, i + 1]));

/** Pantalla de Ayuda del panel: índice a la izquierda, búsqueda y los capítulos. */
export function Ayuda() {
  const [texto, setTexto] = useState("");
  const visibles = useMemo(() => {
    const q = texto.trim().toLowerCase();
    if (!q) return CAPITULOS;
    return CAPITULOS.filter((c) => JSON.stringify(c).toLowerCase().includes(q));
  }, [texto]);

  return (
    <div className="pagina">
    <div className="guia guia-panel">
      <div className="pagina-cabeza">
        <div>
          <h1>Guía de Comando</h1>
          <p className="tenue">Cómo usar cada pantalla, paso a paso. Las imágenes son de la demostración, con datos ficticios.</p>
        </div>
        <a className="btn" href={ARCHIVO_PDF} download>Descargar la guía en PDF</a>
      </div>
      <div className="guia-cuerpo">
        <nav className="guia-indice" aria-label="Índice de la guía">
          <label className="campo">Buscar en la guía
            <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Por ejemplo: planillas, E-14, autorización" />
          </label>
          {PARTES.map((p) => {
            const caps = capitulosDe(p.id).filter((c) => visibles.includes(c));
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
          {PARTES.map((p) => {
            const caps = capitulosDe(p.id).filter((c) => visibles.includes(c));
            if (!caps.length) return null;
            return (
              <section key={p.id} className="guia-parte" aria-label={p.titulo}>
                <h2 className="guia-parte-titulo">{p.titulo}</h2>
                <p className="tenue">{p.entrada}</p>
                {caps.map((c) => <CapituloGuia key={c.id} c={c} numero={numeros.get(c.id)!} />)}
              </section>
            );
          })}
        </div>
      </div>
    </div>
    </div>
  );
}

/** La guía completa para imprimir a PDF: portada, índice con enlaces, partes y capítulos. */
export function GuiaImprimible() {
  return (
    <div className="guia guia-papel">
      <section className="guia-portada">
        <div className="guia-portada-marca"><Logo /> <span>Comando</span></div>
        <img className="guia-portada-mapa" src="guia/mapa.jpg" alt="" />
        <div className="guia-portada-texto">
          <h1>Guía de Comando</h1>
          <p className="guia-portada-sub">Para el candidato y la gerencia de campaña</p>
          <p className="guia-portada-pie">Comando de Ventaja Electoral, edición Colombia.</p>
        </div>
      </section>

      <section className="guia-hoja guia-indice-papel" aria-label="Índice">
        <h2>Qué encontrará</h2>
        <p className="guia-lead">{enLetras(CAPITULOS.length).replace(/^./, (x) => x.toUpperCase())} capítulos, en el orden en que una campaña los necesita. Primero, cómo está pensado Comando: los roles, el recorrido de la información y las cifras. Después, cada módulo: su papel en la campaña, dónde está, qué hacer paso a paso, los detalles que importan y qué exige la ley. Toque un capítulo para ir a él.</p>
        {PARTES.map((p) => (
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
          <div><strong>Todo lo que ve es ficticio</strong><p>Las pantallas son de una campaña inventada a la Gobernación del Caquetá. Los municipios y sus límites son reales (DANE); la candidata, los líderes, las personas y las cifras no. Cada capítulo trae un enlace para practicar en esa misma demostración.</p></div>
        </aside>
      </section>

      {PARTES.map((p) => (
        <div key={p.id}>
          <section className="guia-separador">
            <p className="guia-separador-num">Parte {PARTES.indexOf(p) + 1}</p>
            <h2>{p.titulo}</h2>
            <p>{p.entrada}</p>
          </section>
          {capitulosDe(p.id).map((c) => (
            <section key={c.id} className="guia-hoja"><CapituloGuia c={c} numero={numeros.get(c.id)!} /></section>
          ))}
        </div>
      ))}

      <section className="guia-hoja guia-cierre">
        <h2>Su primera semana con Comando</h2>
        <ol className="guia-pasos">
          <li><span><strong>Día 1.</strong> Fije el tope de gastos del CNE e invite a sus coordinadores.</span></li>
          <li><span><strong>Día 2.</strong> Importe la base que ya tiene y revise lo que no entró.</span></li>
          <li><span><strong>Día 3.</strong> Imprima las primeras planillas con su código QR y entréguelas a los líderes.</span></li>
          <li><span><strong>Día 4.</strong> Cree el formulario de visita y la primera cola de llamadas.</span></li>
          <li><span><strong>Día 5.</strong> Pregúntele al Asesor IA dónde actuar y apruebe la primera tarea.</span></li>
          <li><span><strong>Antes del día E.</strong> Haga un simulacro con todos los testigos.</span></li>
        </ol>
        <p className="guia-lead">¿Necesita ayuda? Escriba a soporte de Comando. Esta guía se actualiza con cada versión: la más reciente está siempre en Ayuda, dentro del panel.</p>
      </section>
    </div>
  );
}
