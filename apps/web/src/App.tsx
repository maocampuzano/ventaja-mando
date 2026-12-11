import { useCallback, useEffect, useMemo, useState } from "react";
import { nombreRol, type RolCampana } from "@ventaja/nucleo";
import { Icono, Logo } from "./comunes";
import { diasParaEleccion } from "./indicadores";
import { fuente } from "./datos/index";
import { ContextoTablero, type Contexto } from "./datos/contexto";
import { sesionDemoPorRol } from "./datos/demo";
import { armarTablero } from "./datos/tablero";
import type { Sesion } from "./datos/tipos";
import { AceptarInvitacion } from "./AceptarInvitacion";
import { Ayuda, GuiaImprimible, TarjetaTestigo } from "./ayuda/PaginaGuia";
import { guiaDeLaDireccion } from "./ayuda/guias";
import { BotonAyuda, PanelAyuda, Recorrido } from "./ayuda/AyudaEnPantalla";
import { CAPITULO_DE_VISTA, marcarRecorrido, pasosDelRecorrido, recorridoVisto } from "./ayuda/recorrido";
import { Equipo } from "./Equipo";
import { Formularios } from "./Formularios";
import { Importar } from "./Importar";
import { InicioSesion } from "./InicioSesion";
import { Lideres } from "./Lideres";
import { Mando } from "./Mando";
import { Hoy } from "./Hoy";
import { Ajustes } from "./Ajustes";
import { Reuniones } from "./Reuniones";
import { Datos } from "./Datos";
import { Baja } from "./Baja";
import { Mensajes } from "./Mensajes";
import { Llamadas } from "./Llamadas";
import { Llamar } from "./Llamar";
import { Finanzas } from "./Finanzas";
import { AtrapaErrores, useRegistroDeErrores } from "./Errores";
import { BandejaLider, MiMesa, Planillas, Resumen } from "./Pantallas";
import { DiaE } from "./DiaE";
import type { Tarea } from "./Asesor";

type Vista = "hoy" | "resumen" | "mando" | "lideres" | "equipo" | "importar" | "formularios" | "planillas" | "reuniones" | "mensajes" | "llamadas" | "llamar" | "finanzas" | "diae" | "datos" | "ajustes" | "bandeja" | "mimesa" | "ayuda";

// Cada rol entra a su propio espacio (CLAUDE.md, «Diseño»): no hay un menú único con todo.
const vistasPorRol: Record<RolCampana, Vista[]> = {
  administrador: ["hoy", "mando", "lideres", "equipo", "importar", "formularios", "planillas", "reuniones", "mensajes", "llamadas", "finanzas", "diae", "datos", "ajustes", "ayuda"],
  gerente: ["hoy", "mando", "lideres", "equipo", "importar", "formularios", "planillas", "reuniones", "mensajes", "llamadas", "finanzas", "diae", "datos", "ajustes", "ayuda"],
  candidato: ["resumen", "mando", "reuniones", "mensajes", "finanzas", "diae", "ayuda"],
  coordinador: ["hoy", "mando", "lideres", "importar", "planillas", "reuniones", "diae", "ayuda"],
  lider: ["bandeja"],
  testigo: ["mimesa"],
  operador: ["llamar"],
};

type Icon = Parameters<typeof Icono>[0]["n"];
/** Nombre de cada pantalla en las pestañas de su sección. */
const nombreVista: Record<Vista, string> = {
  hoy: "Hoy", resumen: "Hoy", mando: "Mapa y asesor",
  lideres: "Líderes", equipo: "Equipo", importar: "Importar", formularios: "Formularios", planillas: "Planillas", reuniones: "Reuniones",
  mensajes: "Mensajes", llamadas: "Llamadas", llamar: "Llamar", finanzas: "Cuentas", diae: "Día E", datos: "Cumplimiento", ajustes: "Ajustes",
  bandeja: "Celular", mimesa: "Mi mesa", ayuda: "Ayuda",
};

// El menú va por lo que la persona quiere hacer, no por cómo está construido el sistema. Cada sección agrupa
// pantallas; cada rol ve solo las secciones y pantallas que le tocan (vistasPorRol).
type Seccion = { id: string; nombre: string; icono: Icon; vistas: Vista[]; abajo?: boolean };
const secciones: Seccion[] = [
  { id: "hoy", nombre: "Hoy", icono: "hoy", vistas: ["hoy", "resumen", "mando"] },
  { id: "gente", nombre: "Mi gente", icono: "lideres", vistas: ["lideres", "equipo", "importar", "formularios", "planillas", "reuniones"] },
  { id: "contactar", nombre: "Contactar", icono: "mensajes", vistas: ["mensajes", "llamadas"] },
  { id: "cuentas", nombre: "Cuentas", icono: "finanzas", vistas: ["finanzas"] },
  { id: "diae", nombre: "Día E", icono: "diae", vistas: ["diae"] },
  { id: "llamar", nombre: "Llamar", icono: "llamadas", vistas: ["llamar"] },
  { id: "bandeja", nombre: "Celular", icono: "movil", vistas: ["bandeja"] },
  { id: "mimesa", nombre: "Mi mesa", icono: "movil", vistas: ["mimesa"] },
  { id: "cumplimiento", nombre: "Cumplimiento", icono: "datos", vistas: ["datos"], abajo: true },
  { id: "ajustes", nombre: "Ajustes", icono: "ajustes", vistas: ["ajustes"], abajo: true },
  { id: "ayuda", nombre: "Ayuda", icono: "ayuda", vistas: ["ayuda"], abajo: true },
];

// Enlaces directos con un token simple: #lideres, o #gerente-lideres en la página publicada del modo demo.
function leerHash(): { rol?: string; vista?: string } {
  const partes = location.hash.replace("#", "").split(/[-/]/).filter(Boolean);
  if (partes.length >= 2) return { rol: partes[0], vista: partes[1] };
  return partes[0] && partes[0] in vistasPorRol ? { rol: partes[0] } : { vista: partes[0] };
}

export default function App() {
  const [sesion, setSesion] = useState<Sesion | null | undefined>(undefined);
  const [invitacion, setInvitacion] = useState(() => new URLSearchParams(location.search).get("invitacion"));
  const [aviso, setAviso] = useState("");
  const cerrarInvitacion = () => { setInvitacion(null); history.replaceState(null, "", location.pathname); };

  useEffect(() => {
    const { rol } = leerHash();
    const porEnlace = fuente.modo === "demo" && rol ? sesionDemoPorRol(rol) : null;
    if (porEnlace) { setSesion(porEnlace); return; }
    fuente.sesionActual().then(setSesion).catch(() => setSesion(null));
  }, []);

  // El enlace de baja de un SMS o correo funciona sin sesión y antes que todo lo demás.
  const baja = /^#(?:b|baja)\/(.+)$/.exec(location.hash);
  if (baja) return <Baja fuente={fuente} token={decodeURIComponent(baja[1])} />;
  // La guía de uso lista para imprimir a PDF (npm run guia:pdf). No muestra datos: no necesita sesión.
  const guia = new URLSearchParams(location.search).get("guia");
  if (guia === "imprimir") return <GuiaImprimible guia={guiaDeLaDireccion(location.search)} />;
  if (guia === "tarjeta") return <TarjetaTestigo />;
  if (sesion === undefined) return <main className="ingreso"><p className="tenue">Cargando…</p></main>;
  // Con una invitación en el enlace se muestra la invitación aunque ya haya una sesión abierta (por ejemplo, alguien
  // de otra campaña): AceptarInvitacion cierra la sesión si el correo no coincide.
  if (invitacion) {
    return <AceptarInvitacion fuente={fuente} codigo={invitacion}
      alEntrar={(s) => { cerrarInvitacion(); setSesion(s); }}
      alNecesitar2fa={() => {
        cerrarInvitacion();
        // Si había otra sesión abierta, se cierra: hay que entrar de nuevo con la verificación en dos pasos.
        if (sesion) { fuente.cerrarSesion(); setSesion(null); }
        setAviso("Invitación aceptada. Su rol pide verificación en dos pasos: entre con su correo y contraseña para activarla.");
      }} />;
  }
  if (!sesion) return <InicioSesion fuente={fuente} alEntrar={setSesion} aviso={aviso} />;
  return <Panel sesion={sesion} alSalir={() => { fuente.cerrarSesion(); setSesion(null); history.replaceState(null, "", " "); }} />;
}

const hoyBogota = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());

function Panel({ sesion, alSalir }: { sesion: Sesion; alSalir: () => void }) {
  useRegistroDeErrores(sesion);
  const vistas = vistasPorRol[sesion.rol];
  const vistaInicial = (): Vista => {
    const v = leerHash().vista as Vista | undefined;
    return v && vistas.includes(v) ? v : vistas[0];
  };
  const [vista, setVista] = useState<Vista>(vistaInicial);
  const [datos, setDatos] = useState<Contexto | null>(null);
  const [error, setError] = useState("");
  // Las tareas aprobadas hoy, por persona y campaña: otra sesión en la misma pestaña no hereda las de la anterior.
  const llaveAprobadas = `comando-aprobadas:${sesion.usuarioId}:${sesion.campana.id}:${hoyBogota()}`;
  const [aprobadas, setAprobadas] = useState<Tarea[]>(() => {
    try { return JSON.parse(sessionStorage.getItem(llaveAprobadas) ?? "[]"); } catch { return []; }
  });

  useEffect(() => {
    let vigente = true;
    fuente.cargarTablero(sesion)
      .then((d) => { if (vigente) setDatos({ ...armarTablero(d, sesion.rol), sesion, modo: fuente.modo }); })
      .catch((e: Error) => { if (vigente) setError(e.message); });
    return () => { vigente = false; };
  }, [sesion]);

  // Tema: claro para el trabajo diario. El mapa y el día E van siempre en «modo sala»; el resto, si la persona lo pide.
  const [sala, setSala] = useState(() => { try { return localStorage.getItem("comando-tema") === "sala"; } catch { return false; } });
  const cambiarTema = () => setSala((v) => {
    try { localStorage.setItem("comando-tema", v ? "claro" : "sala"); } catch { /* sin almacenamiento */ }
    return !v;
  });
  const enSala = sala || vista === "mando" || vista === "diae";

  useEffect(() => {
    try { sessionStorage.setItem(llaveAprobadas, JSON.stringify(aprobadas)); } catch { /* sin almacenamiento */ }
  }, [aprobadas, llaveAprobadas]);

  useEffect(() => {
    const f = () => setVista(vistaInicial());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  });

  // Ayuda en pantalla: el capítulo de la vista actual en un panel lateral, y el recorrido de la primera vez.
  const [ayudaAbierta, setAyudaAbierta] = useState(false);
  const [capituloGuia, setCapituloGuia] = useState<string | undefined>();
  const conRecorrido = vistas.includes("ayuda");
  const [recorrido, setRecorrido] = useState(() => conRecorrido && !recorridoVisto(sesion.usuarioId));
  const terminarRecorrido = useCallback(() => { marcarRecorrido(sesion.usuarioId); setRecorrido(false); }, [sesion.usuarioId]);
  const cerrarAyuda = useCallback(() => setAyudaAbierta(false), []);

  const ir = (v: Vista) => {
    setAyudaAbierta(false);
    if (v !== "ayuda") setCapituloGuia(undefined);
    setVista(v);
    try { history.replaceState(null, "", `#${v}`); } catch { /* la página publicada no muestra la dirección */ }
  };
  // Aprobar guarda la tarea en la base (antes solo cambiaba la pantalla). Si falla, el error sube al botón.
  const aprobar = async (t: Tarea) => {
    if (aprobadas.some((x) => x.id === t.id)) return;
    await fuente.crearTarea(sesion, t);
    setAprobadas((a) => (a.some((x) => x.id === t.id) ? a : [...a, t]));
  };

  const botonAyuda = CAPITULO_DE_VISTA[vista] && <BotonAyuda abierto={ayudaAbierta} alAbrir={() => setAyudaAbierta(true)} />;
  const usuario = (
    <span className="chip">
      <span><strong>{sesion.nombre}</strong> <span className="tenue">{nombreRol[sesion.rol]}</span></span>
      <button className="btn btn-chico" onClick={alSalir}>Salir</button>
    </span>
  );

  const contenido = useMemo(() => {
    if (error) return <div className="pagina"><p className="error" role="alert">{error}</p></div>;
    if (!datos) return <div className="pagina"><p className="tenue">Cargando el tablero…</p></div>;
    // En el proyecto real, líder y testigo trabajan en su espacio del celular (una web que se instala), no en el panel.
    if (fuente.modo === "supabase" && (sesion.rol === "lider" || sesion.rol === "testigo")) {
      return (
        <div className="pagina">
          <h1>Su espacio está en el celular</h1>
          <p className="tenue">Abra este enlace en su celular y entre con el mismo correo y contraseña. Allí puede ponerlo en la pantalla de inicio: se abre como una aplicación y funciona sin señal.</p>
          <p style={{ marginTop: 12 }}><a className="btn btn-primario" href={import.meta.env.VITE_URL_APP_LIDER}>Abrir mi espacio</a></p>
          <p className="tenue" style={{ marginTop: 8 }}>{import.meta.env.VITE_URL_APP_LIDER}</p>
        </div>
      );
    }
    return null;
  }, [error, datos, sesion.rol]);

  // Secciones de este rol, cada una con las pantallas que puede ver.
  const menu = secciones.map((s) => ({ ...s, vistas: s.vistas.filter((v) => vistas.includes(v)) })).filter((s) => s.vistas.length);
  const seccion = menu.find((s) => s.vistas.includes(vista)) ?? menu[0];
  const pestanas = seccion.vistas.length > 1 && (
    <nav className="subnav" aria-label={`Dentro de ${seccion.nombre}`}>
      {seccion.vistas.map((v) => (
        <button key={v} className="subnav-btn" aria-current={vista === v ? "page" : undefined} onClick={() => ir(v)}>{nombreVista[v]}</button>
      ))}
    </nav>
  );

  const barraMando = datos && (
    <div className="barra">
      {pestanas}
      <span className="chip solo-escritorio"><strong>{datos.campana.candidato}</strong><span className="tenue">{datos.campana.cargo}</span></span>
      <span className="chip"><span className="cuenta">{diasParaEleccion(datos.campana.eleccion)}</span><span className="tenue">días para la elección</span></span>
      <span className="espacio" />
      {botonAyuda}
      {aprobadas.length > 0 && (
        <span className="chip"><span className="punto" style={{ background: "var(--verde)" }} />{aprobadas.length} {aprobadas.length === 1 ? "tarea aprobada" : "tareas aprobadas"} hoy</span>
      )}
      {usuario}
    </div>
  );

  return (
    <div className={`app${sala ? " tema-sala" : ""}`}>
      <div className="riel tema-sala">
        <div className="marca" aria-hidden="true">
          <Logo />
        </div>
        <nav className="riel-nav" aria-label="Secciones" data-recorrido="secciones">
        {menu.map((s) => (
          <button key={s.id} data-recorrido={`seccion-${s.id}`} className={`riel-btn${s.abajo ? " riel-abajo" : ""}`} aria-current={s === seccion ? "page" : undefined} onClick={() => ir(s.vistas[0])}>
            <Icono n={s.icono} />
            {s.nombre}
          </button>
        ))}
        </nav>
        <button className="riel-btn riel-tema" data-recorrido="tema" aria-pressed={sala} onClick={cambiarTema}
          title={sala ? "Volver al tema claro" : "Poner todo el panel en oscuro, para la sala de la campaña o un televisor"}>
          <Icono n={sala ? "claro" : "sala"} />
          {sala ? "Modo claro" : "Modo sala"}
        </button>
      </div>
      <main className={`lienzo${enSala ? " tema-sala" : ""}`}>
        {contenido ?? (
          <AtrapaErrores sesion={sesion} vista={vista}>
          <ContextoTablero.Provider value={datos}>
            {vista !== "mando" && <div className="cabecera-flotante">{pestanas || <span />}<span className="cabecera-derecha">{botonAyuda}{usuario}</span></div>}
            {vista === "hoy" && <Hoy aprobadas={aprobadas} ir={(v) => ir(v as Vista)} />}
            {vista === "mando" && <Mando barra={barraMando} aprobadas={aprobadas.map((t) => t.id)} alAprobar={aprobar} />}
            {vista === "resumen" && <Resumen aprobadas={aprobadas} />}
            {vista === "lideres" && <Lideres />}
            {vista === "equipo" && <Equipo />}
            {vista === "importar" && <Importar />}
            {vista === "formularios" && <Formularios />}
            {vista === "planillas" && <Planillas />}
            {vista === "reuniones" && <Reuniones />}
            {vista === "mensajes" && <Mensajes />}
            {vista === "llamadas" && <Llamadas />}
            {vista === "llamar" && <Llamar />}
            {vista === "finanzas" && <Finanzas />}
            {vista === "diae" && <DiaE />}
            {vista === "datos" && <Datos />}
            {vista === "ajustes" && <Ajustes sala={sala} cambiarTema={cambiarTema} ir={(v) => ir(v as Vista)} />}
            {vista === "ayuda" && <Ayuda capitulo={capituloGuia} alRepetirRecorrido={() => { ir(vistas[0]); setRecorrido(true); }} />}
            {vista === "bandeja" && <BandejaLider />}
            {vista === "mimesa" && <MiMesa />}
          </ContextoTablero.Provider>
          </AtrapaErrores>
        )}
      </main>
      {ayudaAbierta && CAPITULO_DE_VISTA[vista] && (
        <PanelAyuda vista={vista} sala={enSala} alCerrar={cerrarAyuda}
          alVerGuia={vistas.includes("ayuda") ? (c) => { ir("ayuda"); setCapituloGuia(c); } : undefined} />
      )}
      {recorrido && datos && !contenido && (
        <Recorrido sala={enSala} pasos={pasosDelRecorrido(sesion.rol, sesion.nombre, nombreRol[sesion.rol], menu.map((s) => s.nombre))} alTerminar={terminarRecorrido} />
      )}
    </div>
  );
}
