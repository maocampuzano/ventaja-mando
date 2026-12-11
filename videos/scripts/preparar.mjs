// Deja todo listo para el montaje: copia las capturas de la guía (apps/web/public/guia) a public/capturas y mide
// cada voz de public/voz con ffprobe; el resultado va a src/duraciones.json, que el montaje usa para el tiempo.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";

const CAPTURAS = "../apps/web/public/guia";
mkdirSync("public/capturas", { recursive: true });
for (const f of readdirSync(CAPTURAS).filter((f) => f.endsWith(".jpg"))) copyFileSync(`${CAPTURAS}/${f}`, `public/capturas/${f}`);

if (!existsSync("public/voz")) throw new Error("Faltan las voces en public/voz (ver docs/guia/README.md, «Videos»).");
const duraciones = {};
for (const f of readdirSync("public/voz").filter((f) => f.endsWith(".mp3")).sort()) {
  const s = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", `public/voz/${f}`], { encoding: "utf8" });
  duraciones[`voz/${f}`] = Math.round(Number(s) * 1000) / 1000;
}
writeFileSync("src/duraciones.json", JSON.stringify(duraciones, null, 2) + "\n");
console.log(`Capturas copiadas y ${Object.keys(duraciones).length} voces medidas.`);
