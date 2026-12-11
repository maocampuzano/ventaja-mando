// Montaje de un video de la guía: portada, una escena por bloque del guion (captura con acercamiento suave, título
// y subtítulos, con su voz) y cierre. Horizontal (1920×1080) para el panel; vertical (1080×1920) para la app.
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Archivo";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import duraciones from "./duraciones.json";
import { archivoVoz, type Escena, type Guion } from "./guiones";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "800"], subsets: ["latin", "latin-ext"] });

// Los colores de Comando: acento #1F5BFF y el grafito del «modo sala» (apps/web/src/index.css).
const C = { grafito: "#141922", panel: "#1b2230", linea: "#2e384b", texto: "#e8ecf3", tenue: "#8f9aae", acento: "#1f5bff" };

export const FPS = 30;
export const PORTADA = 75;
export const CIERRE = 105;
export const TRANSICION = 12;
/** La voz entra un poco después de que la escena aparece, y la escena espera un poco después de que la voz termina. */
const ANTES = 10;
const DESPUES = 16;

const duracionVoz = (video: string, n: number) => (duraciones as Record<string, number>)[archivoVoz(video, n)] ?? 6;
export const framesEscena = (video: string, n: number) => Math.round(duracionVoz(video, n) * FPS) + ANTES + DESPUES;
export const framesTotales = (g: Guion) =>
  PORTADA + CIERRE + g.escenas.reduce((s, _, i) => s + framesEscena(g.id, i), 0) - TRANSICION * (g.escenas.length + 1);

const HEX = "M 1020 549 C 1027 549 1036 550 1042 553 C 1059 562 1077 573 1094 584 L 1186 639 C 1265 687 1349 735 1426 785 L 1350 833 C 1333 843 1311 858 1293 865 C 1286 868 1271 867 1264 863 C 1183 818 1104 766 1023 720 C 1011 728 997 735 985 743 C 915 786 842 827 773 871 C 772 971 773 1076 773 1177 C 809 1198 846 1221 882 1242 C 930 1271 977 1299 1024 1328 C 1088 1290 1156 1248 1221 1209 C 1232 1202 1257 1185 1269 1182 C 1278 1180 1287 1180 1295 1183 C 1307 1187 1329 1203 1341 1210 C 1369 1227 1398 1247 1427 1264 C 1417 1271 1392 1285 1381 1292 L 1291 1346 L 1137 1439 C 1109 1455 1081 1472 1053 1489 C 1039 1497 1023 1502 1008 1495 C 993 1488 976 1477 961 1468 L 865 1410 L 717 1321 L 667 1292 C 641 1276 622 1267 623 1232 C 623 1218 623 1203 623 1189 L 623 1060 L 623 892 C 623 863 622 834 623 805 C 624 793 634 778 644 772 C 667 757 690 744 713 730 L 837 655 L 940 592 C 961 579 983 566 1004 554 C 1009 551 1014 550 1020 549 z";
const PUNTO = "M 1014 915 C 1074 910 1127 955 1133 1015 C 1138 1075 1093 1128 1033 1133 C 973 1138 920 1093 915 1033 C 910 973 954 920 1014 915 z";
const Logo: React.FC<{ lado: number; color?: string }> = ({ lado, color = C.acento }) => (
  <svg viewBox="505 503 1040 1040" width={lado} height={lado} fill={color}><path d={HEX} /><path d={PUNTO} /></svg>
);

/** Parte el texto en frases cortas para los subtítulos y reparte el tiempo de la voz según su largo. */
function subtitulos(texto: string, maximo: number): string[] {
  const frases = texto.split(/(?<=[.?!:])\s+/);
  const out: string[] = [];
  for (const f of frases) {
    if (f.length <= maximo) { out.push(f); continue; }
    // Frase larga: se parte en la coma más cercana a la mitad.
    const comas = [...f.matchAll(/, /g)].map((m) => m.index!);
    const corte = comas.sort((a, b) => Math.abs(a - f.length / 2) - Math.abs(b - f.length / 2))[0];
    if (corte === undefined) { out.push(f); continue; }
    out.push(f.slice(0, corte + 1), f.slice(corte + 2));
  }
  return out;
}

const Subtitulos: React.FC<{ texto: string; segundos: number; vertical: boolean }> = ({ texto, segundos, vertical }) => {
  const frame = useCurrentFrame() - ANTES;
  const partes = subtitulos(texto, vertical ? 70 : 95);
  const total = partes.reduce((s, p) => s + p.length, 0);
  let inicio = 0;
  const actual = partes.find((p) => {
    const fin = inicio + (p.length / total) * segundos * FPS;
    const esta = frame < fin;
    inicio = fin;
    return esta;
  }) ?? partes[partes.length - 1];
  if (frame < 0) return null;
  return (
    <div style={{
      position: "absolute", left: "50%", transform: "translateX(-50%)",
      bottom: vertical ? 70 : 54, width: vertical ? 960 : 1480, textAlign: "center",
    }}>
      <span style={{
        display: "inline", fontFamily, fontWeight: 600, fontSize: vertical ? 46 : 42, lineHeight: 1.45, color: "#fff",
        background: "rgba(10, 14, 22, 0.82)", padding: "6px 18px", borderRadius: 10,
        boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone",
      }}>{actual}</span>
    </div>
  );
};

/** La captura, con un acercamiento lento hacia el punto de interés. Las del celular van dentro de un teléfono. */
const Captura: React.FC<{ nombre: string; escena: Escena; frames: number; vertical: boolean }> = ({ nombre, escena, frames, vertical }) => {
  const frame = useCurrentFrame();
  const celular = nombre.startsWith("app-");
  const foco = escena.foco ?? { x: 0.5, y: 0.5, zoom: celular ? 1.04 : 1.1 };
  const zoom = interpolate(frame, [0, frames], [1, celular ? Math.min(foco.zoom, 1.05) : foco.zoom], { extrapolateRight: "clamp" });
  if (!celular) {
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: C.grafito }}>
        <Img src={staticFile(`capturas/${nombre}.jpg`)} style={{
          width: "100%", height: "100%", objectFit: "cover", objectPosition: `${foco.x * 100}% ${foco.y * 100}%`,
          transform: `scale(${zoom})`, transformOrigin: `${foco.x * 100}% ${foco.y * 100}%`,
        }} />
      </AbsoluteFill>
    );
  }
  // Teléfono: 824×1678 en la captura.
  const alto = vertical ? 1300 : 900;
  const ancho = Math.round((alto * 824) / 1678);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, #1d2a4a 0%, ${C.grafito} 70%)`, alignItems: "center", justifyContent: vertical ? "flex-start" : "center" }}>
      <div style={{
        marginTop: vertical ? 330 : -60, width: ancho, height: alto, borderRadius: 54, overflow: "hidden",
        border: "12px solid #0a0e16", boxShadow: "0 40px 90px rgba(0,0,0,0.55), 0 0 0 2px #2e384b",
        transform: `scale(${zoom})`,
      }}>
        <Img src={staticFile(`capturas/${nombre}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
      </div>
    </AbsoluteFill>
  );
};

const EscenaVideo: React.FC<{ g: Guion; n: number }> = ({ g, n }) => {
  const e = g.escenas[n];
  const frame = useCurrentFrame();
  const frames = framesEscena(g.id, n);
  const vertical = g.formato === "vertical";
  const mitad = Math.round(frames / 2);
  const entraTitulo = spring({ frame: frame - 4, fps: FPS, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: C.grafito }}>
      <Captura nombre={e.imagenes[0]} escena={e} frames={frames} vertical={vertical} />
      {e.imagenes[1] && (
        <Sequence from={mitad - 8}>
          <AbsoluteFill style={{ opacity: interpolate(frame - (mitad - 8), [0, 12], [0, 1], { extrapolateRight: "clamp" }) }}>
            <Captura nombre={e.imagenes[1]} escena={e} frames={frames - mitad} vertical={vertical} />
          </AbsoluteFill>
        </Sequence>
      )}
      {!vertical && (
        <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(10,14,22,0.94) 0%, rgba(10,14,22,0.78) 24%, rgba(10,14,22,0.3) 40%, rgba(10,14,22,0) 52%)" }} />
      )}
      {vertical ? (
        <div style={{ position: "absolute", top: 90, left: 70, right: 70, opacity: entraTitulo, transform: `translateY(${(1 - entraTitulo) * 20}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: C.texto, fontFamily, fontWeight: 800, fontSize: 34 }}>
            <Logo lado={44} /> Comando
          </div>
          <div style={{ marginTop: 28, fontFamily, fontWeight: 800, fontSize: 76, lineHeight: 1.05, color: "#fff", letterSpacing: -1 }}>{e.titulo}</div>
        </div>
      ) : (
        <div style={{
          position: "absolute", left: 96, bottom: 190, display: "flex", alignItems: "center", gap: 18,
          opacity: entraTitulo, transform: `translateX(${(1 - entraTitulo) * -30}px)`,
        }}>
          <div style={{ width: 8, height: 64, borderRadius: 4, background: C.acento }} />
          <div style={{ fontFamily, fontWeight: 800, fontSize: 60, color: "#fff", letterSpacing: -0.5, textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}>{e.titulo}</div>
        </div>
      )}
      {!vertical && (
        <div style={{ position: "absolute", right: 40, top: 30, fontFamily, fontSize: 22, color: "#fff", background: "rgba(10,14,22,0.7)", padding: "6px 14px", borderRadius: 8 }}>
          Demostración con datos ficticios
        </div>
      )}
      <Subtitulos texto={e.texto} segundos={duracionVoz(g.id, n)} vertical={vertical} />
      <Sequence from={ANTES}><Audio src={staticFile(archivoVoz(g.id, n))} /></Sequence>
    </AbsoluteFill>
  );
};

const Portada: React.FC<{ g: Guion }> = ({ g }) => {
  const frame = useCurrentFrame();
  const vertical = g.formato === "vertical";
  const logo = spring({ frame, fps: FPS, config: { damping: 14, mass: 0.8 } });
  const texto = spring({ frame: frame - 10, fps: FPS, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #1d2a4a 0%, ${C.grafito} 65%)`, alignItems: "center", justifyContent: "center", fontFamily, textAlign: "center", padding: 80 }}>
      <div style={{ transform: `scale(${logo})` }}><Logo lado={vertical ? 200 : 170} /></div>
      <div style={{ opacity: texto, transform: `translateY(${(1 - texto) * 24}px)` }}>
        <div style={{ marginTop: 26, fontWeight: 800, fontSize: vertical ? 120 : 110, color: "#fff", letterSpacing: -2 }}>Comando</div>
        <div style={{ marginTop: 18, fontWeight: 800, fontSize: vertical ? 64 : 58, color: C.texto, lineHeight: 1.1 }}>{g.titulo}</div>
        <div style={{ marginTop: 16, fontWeight: 400, fontSize: vertical ? 38 : 34, color: C.tenue }}>{g.subtitulo}</div>
      </div>
      <div style={{ position: "absolute", bottom: vertical ? 90 : 50, fontSize: 24, color: C.tenue, opacity: texto }}>
        Imágenes de la demostración, con datos ficticios.
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC<{ g: Guion }> = ({ g }) => {
  const frame = useCurrentFrame();
  const vertical = g.formato === "vertical";
  const a = spring({ frame, fps: FPS, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #1d2a4a 0%, ${C.grafito} 65%)`, alignItems: "center", justifyContent: "center", fontFamily, textAlign: "center", opacity: a }}>
      <Logo lado={vertical ? 170 : 140} />
      <div style={{ marginTop: 24, fontWeight: 800, fontSize: vertical ? 110 : 96, color: "#fff", letterSpacing: -2 }}>Comando</div>
      <div style={{ marginTop: 10, fontWeight: 600, fontSize: vertical ? 42 : 38, color: C.texto }}>De Ventaja Electoral</div>
      <div style={{ marginTop: 40, fontWeight: 400, fontSize: vertical ? 34 : 30, color: C.tenue }}>
        {vertical ? "¿Dudas? Pregúntele a su coordinador." : "Su campaña, en un solo lugar."}
      </div>
      <div style={{ position: "absolute", bottom: vertical ? 90 : 50, fontSize: 24, color: C.tenue }}>Un producto de XYZ Creatia</div>
    </AbsoluteFill>
  );
};

export const VideoGuia: React.FC<{ g: Guion }> = ({ g }) => {
  const { durationInFrames } = useVideoConfig();
  const t = linearTiming({ durationInFrames: TRANSICION });
  // Música más presente en la portada y el cierre, y baja debajo de la voz.
  const d = durationInFrames;
  const musica = (f: number) => interpolate(f,
    [0, 20, PORTADA - 15, PORTADA + 10, d - CIERRE, d - CIERRE + 20, d - 30, d],
    [0, 0.3, 0.3, 0.13, 0.13, 0.3, 0.3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.grafito }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={PORTADA}><Portada g={g} /></TransitionSeries.Sequence>
        {g.escenas.flatMap((_, n) => [
          <TransitionSeries.Transition key={`t${n}`} presentation={fade()} timing={t} />,
          <TransitionSeries.Sequence key={`e${n}`} durationInFrames={framesEscena(g.id, n)}><EscenaVideo g={g} n={n} /></TransitionSeries.Sequence>,
        ])}
        <TransitionSeries.Transition presentation={fade()} timing={t} />
        <TransitionSeries.Sequence durationInFrames={CIERRE}><Cierre g={g} /></TransitionSeries.Sequence>
      </TransitionSeries>
      <Audio src={staticFile("musica/fondo.mp3")} loop volume={musica} />
    </AbsoluteFill>
  );
};
