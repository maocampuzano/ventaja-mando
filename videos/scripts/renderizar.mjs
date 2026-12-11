// Renderiza todos los videos (o los que se pasen por nombre) a out/<id>.mp4.
// Uso: npm run renderizar            → todos
//      npm run renderizar clip-hoy   → solo ese
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const ids = [...readFileSync("src/guiones.ts", "utf8").matchAll(/^\s{4}id: "([^"]+)"/gm)].map((m) => m[1]);
const pedidos = process.argv.slice(2);
for (const id of pedidos.length ? pedidos : ids) {
  if (!ids.includes(id)) throw new Error(`No hay un video «${id}». Los videos son: ${ids.join(", ")}`);
  execFileSync("npx", ["remotion", "render", "src/index.ts", id, `out/${id}.mp4`, "--codec=h264", "--crf=20"], { stdio: "inherit" });
}
