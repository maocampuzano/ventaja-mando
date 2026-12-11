import { useEffect, useState } from "react";
import { Logo } from "./comunes";
import { filasPlanilla } from "./data";

/** Código QR de muestra (dibujo fijo, no se puede leer): tres esquinas de posición y un patrón que no cambia. */
function QrMuestra() {
  const n = 21;
  const esquina = (x: number, y: number) => x < 7 && y < 7 || x >= n - 7 && y < 7 || x < 7 && y >= n - 7;
  const celdas: string[] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (esquina(x, y)) {
      const cx = x < 7 ? x : x - (n - 7), cy = y < 7 ? y : y - (n - 7);
      const borde = cx === 0 || cx === 6 || cy === 0 || cy === 6;
      const centro = cx >= 2 && cx <= 4 && cy >= 2 && cy <= 4;
      if (borde || centro) celdas.push(`M${x} ${y}h1v1h-1z`);
    } else if (((x * 7 + y * 13 + x * y) % 5) < 2) celdas.push(`M${x} ${y}h1v1h-1z`);
  }
  return <svg viewBox="-1 -1 23 23" className="planilla-qr" aria-hidden="true"><rect x="-1" y="-1" width="23" height="23" fill="#fff" /><path d={celdas.join("")} fill="#141922" /></svg>;
}

/** Firmas a mano, distintas por fila. */
const FIRMAS = [
  "M2 14c6-10 9 6 14-2s6 8 12-1 4 6 10 0",
  "M2 12c4 4 8-10 12-4s2 8 8 2c3-3 6 4 14-3",
  "M3 15c3-12 7-2 9-6 3 9 7-8 11 0 2 4 6-2 11-4",
  "M2 13c8-4 6 5 13-3 4 6 9-6 12 2 2-3 5-1 9-4",
  "M4 10c2 8 6-6 9 2s5-8 8-1c2 5 7 0 13 1",
  "M2 14c5-9 10 3 12-4 4 7 6-3 10 2 3-6 7 2 12-3",
];

/** La foto de la planilla impresa de Comando, diligenciada a mano, vista por el visor de la cámara. */
function PlanillaPapel({ leyendo = false }: { leyendo?: boolean }) {
  return (
    <div className={`visor${leyendo ? " visor-leyendo" : ""}`} aria-label="Foto de una planilla de registro diligenciada a mano (ejemplo con datos ficticios)">
      <span className="visor-esquina" /><span className="visor-esquina" /><span className="visor-esquina" /><span className="visor-esquina" />
      <div className="hoja">
        <div className="hoja-cabeza">
          <div>
            <div className="hoja-marca"><Logo lado={12} /> Comando</div>
            <div className="hoja-titulo">Planilla de registro</div>
            <div className="hoja-dato">Líder: Yesenia Barrios. Lote 14, hoja 1</div>
          </div>
          <QrMuestra />
        </div>
        <div className="hoja-tabla">
          <span className="hoja-col">N.º</span><span className="hoja-col">Nombre</span><span className="hoja-col">Cédula</span><span className="hoja-col">Firma</span>
          {filasPlanilla.map((f, i) => (
            <div key={i} className="hoja-fila" style={{ animationDelay: `${i * 0.28}s` }}>
              <span className="hoja-num">{i + 1}</span>
              <span className="mano">{f.nombre.toLowerCase().replace(/(^|\s)\S/g, (l) => l.toUpperCase())}</span>
              <span className="mano">{f.cedula}</span>
              <svg viewBox="0 0 40 20" className="firma" aria-hidden="true"><path d={FIRMAS[i % FIRMAS.length]} /></svg>
            </div>
          ))}
        </div>
        <p className="hoja-pie">Con mi firma autorizo a la campaña a usar mis datos para contactarme (Ley 1581 de 2012). Puedo retirar la autorización cuando quiera.</p>
      </div>
      {leyendo && <span className="escaneo" />}
      <span className="visor-estado"><span className="punto-vivo" />{leyendo ? "Leyendo las filas" : "QR reconocido: lote 14"}</span>
    </div>
  );
}

type Paso = "foto" | "leyendo" | "revisar" | "listo";
const orden: Paso[] = ["foto", "leyendo", "revisar", "listo"];

export function Escaner() {
  const [paso, setPaso] = useState<Paso>("foto");
  const [filas, setFilas] = useState(() => filasPlanilla.map((f) => ({ ...f, descartada: false, corregida: false })));

  useEffect(() => {
    if (paso !== "leyendo") return;
    const t = setTimeout(() => setPaso("revisar"), 1900);
    return () => clearTimeout(t);
  }, [paso]);

  const pendientes = filas.filter((f) => !f.descartada && f.duda && !f.corregida).length;
  const validas = filas.filter((f) => !f.descartada).length;
  const reiniciar = () => { setPaso("foto"); setFilas(filasPlanilla.map((f) => ({ ...f, descartada: false, corregida: false }))); };

  return (
    <>
      <div className="pasos" aria-label={`Paso ${orden.indexOf(paso) + 1} de 4`}>
        {orden.map((p, i) => <span key={p} className={`paso ${i <= orden.indexOf(paso) ? "hecho" : ""}`} />)}
      </div>

      {paso === "foto" && (
        <>
          <h2>Foto de la planilla</h2>
          <p className="tenue" style={{ fontSize: 13 }}>Ponga la hoja sobre una mesa, con buena luz, y que se vean las cuatro esquinas. El código QR ya le dice a Comando de quién es la planilla.</p>
          <PlanillaPapel />
          <button className="btn btn-primario" onClick={() => setPaso("leyendo")}>Tomar foto</button>
          <p className="etiqueta">¿Sin señal? La foto queda guardada en el teléfono y se envía sola cuando vuelva la conexión.</p>
        </>
      )}

      {paso === "leyendo" && (
        <>
          <h2>Leyendo la planilla</h2>
          <PlanillaPapel leyendo />
          <p className="tenue" role="status">Pasando a texto {filasPlanilla.length} filas: nombres, cédulas, celulares y firmas…</p>
        </>
      )}

      {paso === "revisar" && (
        <>
          <h2>Revise antes de enviar</h2>
          <p className="tenue" style={{ fontSize: 13 }}>
            {pendientes ? `${pendientes} filas tienen un dato que no se leyó bien.` : "Todo listo para enviar."} Lo marcado en ámbar hay que confirmarlo; nada entra a la base sin su revisión.
          </p>
          {filas.map((f, i) => (
            <div key={i} className={`fila-ocr ${f.descartada ? "" : f.duplicado ? "dup" : f.duda && !f.corregida ? "duda" : ""}`} style={{ opacity: f.descartada ? 0.45 : 1 }}>
              <strong>{f.nombre}</strong>
              <span>Cédula <span className={f.duda === "cedula" && !f.corregida ? "campo-duda" : ""}>{f.cedula}</span></span>
              <span>Celular <span className={f.duda === "celular" && !f.corregida ? "campo-duda" : ""}>{f.celular}</span>, {f.barrio}</span>
              {f.duplicado && !f.descartada && (
                <div className="fila entre"><span className="sello rojo">{f.duplicado}</span>
                  <button className="btn btn-chico" onClick={() => setFilas(filas.map((x, k) => k === i ? { ...x, descartada: true } : x))}>Descartar</button></div>
              )}
              {f.duda && !f.corregida && !f.descartada && (
                <div className="fila entre"><span className="sello ambar">Confianza {Math.round(f.confianza * 100)} %</span>
                  <button className="btn btn-chico" onClick={() => setFilas(filas.map((x, k) => k === i ? { ...x, corregida: true } : x))}>Ya lo corregí</button></div>
              )}
              {f.descartada && <span className="etiqueta">Descartada</span>}
            </div>
          ))}
          <button className="btn btn-primario" disabled={pendientes > 0} onClick={() => setPaso("listo")}>
            Enviar {validas} registros a revisión
          </button>
        </>
      )}

      {paso === "listo" && (
        <>
          <h2>Planilla enviada</h2>
          <p>{validas} registros quedaron como «pendientes de validar», con la foto de la planilla adjunta como soporte.</p>
          <p className="tenue" style={{ fontSize: 13 }}>La coordinación los valida con una llamada o una visita. Solo ahí suman a su meta.</p>
          <button className="btn" onClick={reiniciar}>Escanear otra planilla</button>
        </>
      )}
    </>
  );
}
