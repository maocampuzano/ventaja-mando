// Ayuda dentro de cada pantalla del panel: el botón «?» abre el capítulo de la guía de esa pantalla en un panel
// lateral, y la primera vez que alguien entra, un recorrido corto le muestra dónde está cada cosa.
// El contenido sale de las mismas guías (guia.ts, guiaLider.ts y guiaTestigo.ts): no hay textos aparte que mantener.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GUIAS } from "./guias";
import { CapituloGuia } from "./PaginaGuia";
import { CAPITULO_DE_VISTA, capituloPorId, type PasoRecorrido } from "./recorrido";
import "./guia.css";

const IconoPregunta = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.4" /><path d="M12 17h.01" /></svg>
);

/** El botón «?» de la cabecera de cada pantalla. */
export function BotonAyuda({ alAbrir, abierto }: { alAbrir: () => void; abierto: boolean }) {
  return (
    <button className="btn-ayuda" data-recorrido="ayuda-pantalla" aria-label="Ayuda de esta pantalla" aria-expanded={abierto}
      title="Ayuda de esta pantalla" onClick={alAbrir}>
      <IconoPregunta />
    </button>
  );
}

/** Panel lateral con el capítulo de la pantalla: se lee sin salir de ella. */
export function PanelAyuda({ vista, sala, alCerrar, alVerGuia }: { vista: string; sala: boolean; alCerrar: () => void; alVerGuia?: (capitulo: string) => void }) {
  const hallado = capituloPorId(CAPITULO_DE_VISTA[vista] ?? "");
  const cerrar = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previo = document.activeElement as HTMLElement | null;
    cerrar.current?.focus();
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") alCerrar(); };
    window.addEventListener("keydown", tecla);
    return () => { window.removeEventListener("keydown", tecla); previo?.focus?.(); };
  }, [alCerrar]);
  if (!hallado) return null;
  const { capitulo, guia } = hallado;
  return (
    <>
      <div className="ayuda-velo" onClick={alCerrar} aria-hidden="true" />
      <aside className={`ayuda-lateral guia${sala ? " tema-sala" : ""}`} role="dialog" aria-modal="true" aria-label={`Ayuda: ${capitulo.titulo}`}>
        <div className="ayuda-lateral-cabeza">
          <span className="tenue">Ayuda de esta pantalla</span>
          <button ref={cerrar} className="btn btn-chico" onClick={alCerrar}>Cerrar</button>
        </div>
        <div className="ayuda-lateral-cuerpo">
          <CapituloGuia c={capitulo} celular={false} compacto />
        </div>
        <div className="ayuda-lateral-pie">
          {guia === "gerencia" && alVerGuia
            ? <button className="btn btn-primario" onClick={() => alVerGuia(capitulo.id)}>Ver en la guía completa</button>
            : <a className="btn btn-primario" href={GUIAS[guia].archivo} download>Descargar {GUIAS[guia].titulo.toLowerCase()}</a>}
        </div>
      </aside>
    </>
  );
}

// ——— Recorrido de bienvenida (los pasos están en recorrido.ts) ———

type Caja = { top: number; left: number; width: number; height: number };
const MARGEN = 6;

/** El recorrido: resalta un elemento por paso y explica qué es. Escape o «Saltar» lo cierran. */
export function Recorrido({ pasos, sala, alTerminar }: { pasos: PasoRecorrido[]; sala: boolean; alTerminar: () => void }) {
  const [i, setI] = useState(0);
  const [caja, setCaja] = useState<Caja | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const tarjeta = useRef<HTMLDivElement>(null);
  const principal = useRef<HTMLButtonElement>(null);
  const paso = pasos[i];
  const ultimo = i === pasos.length - 1;

  const medir = useCallback(() => {
    const el = paso.objetivo ? document.querySelector<HTMLElement>(`[data-recorrido="${paso.objetivo}"]`) : null;
    const r = el?.getBoundingClientRect();
    const visible = r && r.width > 0 && r.height > 0;
    const c = visible ? { top: r.top - MARGEN, left: r.left - MARGEN, width: r.width + MARGEN * 2, height: r.height + MARGEN * 2 } : null;
    setCaja(c);
    const t = tarjeta.current?.getBoundingClientRect();
    const ancho = t?.width ?? 340, alto = t?.height ?? 200;
    const vw = window.innerWidth, vh = window.innerHeight;
    const limitar = (v: number, max: number) => Math.max(12, Math.min(v, max - 12));
    if (!c) { setPos({ top: (vh - alto) / 2, left: (vw - ancho) / 2 }); return; }
    // A la derecha del elemento si cabe (el menú está a la izquierda); si no, debajo; si no, encima.
    if (c.left + c.width + 14 + ancho <= vw - 12) setPos({ top: limitar(c.top, vh - alto), left: c.left + c.width + 14 });
    else if (c.top + c.height + 14 + alto <= vh - 12) setPos({ top: c.top + c.height + 14, left: limitar(c.left + c.width - ancho, vw - ancho) });
    else setPos({ top: limitar(c.top - 14 - alto, vh - alto), left: limitar(c.left + c.width - ancho, vw - ancho) });
  }, [paso]);

  useLayoutEffect(() => {
    const el = paso.objetivo ? document.querySelector<HTMLElement>(`[data-recorrido="${paso.objetivo}"]`) : null;
    el?.scrollIntoView?.({ block: "nearest" });
    medir();
    principal.current?.focus();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [medir, paso]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") alTerminar();
      // El foco no sale de la tarjeta mientras el recorrido está abierto.
      if (e.key === "Tab" && tarjeta.current) {
        const botones = [...tarjeta.current.querySelectorAll<HTMLElement>("button")];
        const idx = botones.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        botones[(idx + (e.shiftKey ? -1 : 1) + botones.length) % botones.length]?.focus();
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [alTerminar]);

  return (
    <div className="recorrido">
      {/* Sin elemento que resaltar, el velo cubre todo; con elemento, la sombra del foco hace de velo. */}
      <div className={caja ? "recorrido-bloqueo" : "recorrido-bloqueo recorrido-velo"} aria-hidden="true" />
      {caja && <div className="recorrido-foco" aria-hidden="true" style={{ top: caja.top, left: caja.left, width: caja.width, height: caja.height }} />}
      <div ref={tarjeta} className={`recorrido-tarjeta${sala ? " tema-sala" : ""}`} role="dialog" aria-modal="true" aria-labelledby="recorrido-titulo"
        aria-describedby="recorrido-texto" style={pos ? { top: pos.top, left: pos.left } : { opacity: 0 }}>
        <p className="recorrido-paso">Paso {i + 1} de {pasos.length}</p>
        <h2 id="recorrido-titulo">{paso.titulo}</h2>
        <p id="recorrido-texto">{paso.texto}</p>
        <div className="recorrido-botones">
          {!ultimo && <button className="btn btn-chico recorrido-saltar" onClick={alTerminar}>Saltar recorrido</button>}
          <span className="espacio" />
          {i > 0 && <button className="btn btn-chico" onClick={() => setI(i - 1)}>Atrás</button>}
          <button ref={principal} className="btn btn-primario btn-chico" onClick={() => (ultimo ? alTerminar() : setI(i + 1))}>
            {ultimo ? "Terminar" : i === 0 ? "Empezar" : "Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
}
