// La guía de uso dentro del panel (Ayuda) y la misma guía lista para imprimir a PDF (?guia=imprimir).
// El contenido está en guia.ts; las capturas, en public/guia (las toma `npm run guia:capturas`).
import { useMemo, useState } from "react";
import { ARCHIVO_PDF, CAPITULOS, PARTES, URL_DEMO, type Capitulo } from "./guia";
import { Logo } from "../comunes";
import "./guia.css";


const capitulosDe = (parte: string) => CAPITULOS.filter((c) => c.parte === parte);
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
      <figure className="guia-captura">
        <img src={`guia/${c.pantalla}.jpg`} alt={`Pantalla de ${c.titulo} en la demostración, con datos ficticios`} loading="lazy" />
      </figure>
      <ol className="guia-pasos">
        {c.pasos.map((p) => (
          <li key={p.titulo}><span><strong>{p.titulo}.</strong> {p.texto}</span></li>
        ))}
      </ol>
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
  const fecha = new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date());
  return (
    <div className="guia guia-papel">
      <section className="guia-portada">
        <div className="guia-portada-marca"><Logo /> <span>Comando</span></div>
        <img className="guia-portada-mapa" src="guia/mapa.jpg" alt="" />
        <div className="guia-portada-texto">
          <h1>Guía de Comando</h1>
          <p className="guia-portada-sub">Para el candidato y la gerencia de campaña</p>
          <p className="guia-portada-pie">Comando de Ventaja Electoral, edición Colombia. Actualizada el {fecha}.</p>
        </div>
      </section>

      <section className="guia-hoja guia-indice-papel" aria-label="Índice">
        <h2>Qué encontrará</h2>
        <p className="guia-lead">Dieciséis capítulos, en el orden en que una campaña los necesita. Cada uno dice para qué sirve la pantalla, dónde está, qué hacer paso a paso y qué exige la ley. Toque un capítulo para ir a él.</p>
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
