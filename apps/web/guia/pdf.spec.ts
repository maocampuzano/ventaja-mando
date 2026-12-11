/// <reference lib="dom" />
import { fileURLToPath } from "node:url";
import { test } from "@playwright/test";

// Arma el PDF de la guía (apps/web/public/guia/comando-guia-candidato-y-gerencia.pdf) a partir de la página
// ?guia=imprimir del panel en modo demo. Se corre con `npm run guia:pdf -w apps/web`, después de las capturas.
const SALIDA = fileURLToPath(new URL("../public/guia/comando-guia-candidato-y-gerencia.pdf", import.meta.url));

test("pdf de la guía", async ({ page }) => {
  await page.goto("/?guia=imprimir");
  await page.waitForLoadState("networkidle");
  // Todas las imágenes cargadas (las de más abajo usan carga diferida) y las fuentes listas.
  await page.evaluate(async () => {
    for (const img of Array.from(document.images)) img.loading = "eager";
    await Promise.all(Array.from(document.images).map((img) => (img.complete ? null : new Promise((ok) => { img.onload = img.onerror = ok; }))));
    await document.fonts.ready;
  });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: SALIDA,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font-family:Archivo,Helvetica,sans-serif;font-size:8px;color:#5a6680;padding:0 16mm;display:flex;justify-content:space-between">
      <span>Guía de Comando para el candidato y la gerencia. Pantallas con datos ficticios.</span><span><span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`,
    tagged: true,
    outline: true,
  });
});
