/// <reference lib="dom" />
import { fileURLToPath } from "node:url";
import { test, type Page } from "@playwright/test";

// Arma los PDF de las guías (apps/web/public/guia/) a partir de las páginas ?guia=imprimir&cual=… y ?guia=tarjeta del
// panel en modo demo. Se corre con `npm run guia:pdf -w apps/web`, después de las capturas del panel y de la app.
const salida = (archivo: string) => fileURLToPath(new URL(`../public/guia/${archivo}`, import.meta.url));

async function listo(page: Page, direccion: string) {
  await page.goto(direccion);
  await page.waitForLoadState("networkidle");
  // Todas las imágenes cargadas (las de más abajo usan carga diferida) y las fuentes listas.
  await page.evaluate(async () => {
    for (const img of Array.from(document.images)) img.loading = "eager";
    await Promise.all(Array.from(document.images).map((img) => (img.complete ? null : new Promise((ok) => { img.onload = img.onerror = ok; }))));
    await document.fonts.ready;
  });
  await page.emulateMedia({ media: "print" });
}

const pie = (texto: string) => `<div style="width:100%;font-family:Archivo,Helvetica,sans-serif;font-size:8px;color:#5a6680;padding:0 16mm;display:flex;justify-content:space-between">
  <span>${texto}</span><span><span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`;

const GUIAS = [
  { cual: "gerencia", archivo: "comando-guia-candidato-y-gerencia.pdf", pie: "Guía de Comando para el candidato y la gerencia. Pantallas con datos ficticios." },
  { cual: "lider", archivo: "comando-guia-lider.pdf", pie: "Guía del líder de Comando. Pantallas con datos ficticios." },
  { cual: "testigo", archivo: "comando-guia-testigo.pdf", pie: "Guía del testigo de Comando. Pantallas con datos ficticios." },
];

for (const g of GUIAS) {
  test(`pdf: ${g.cual}`, async ({ page }) => {
    await listo(page, `/?guia=imprimir&cual=${g.cual}`);
    await page.pdf({
      path: salida(g.archivo), format: "A4", printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: pie(g.pie), tagged: true, outline: true,
    });
  });
}

test("pdf: tarjeta del testigo", async ({ page }) => {
  await listo(page, "/?guia=tarjeta");
  await page.pdf({ path: salida("comando-tarjeta-testigo-dia-e.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
});
