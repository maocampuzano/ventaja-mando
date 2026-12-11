import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "@playwright/test";
import { PANTALLAS } from "./pantallas";

// Guarda una captura por pantalla en apps/web/public/guia/ (JPEG a doble resolución): de ahí las toman la página de
// Ayuda del panel, el PDF de la guía y los videos. Con GUIA_TEXTOS=<carpeta> guarda además el texto visible de
// cada pantalla, para escribir los pasos de la guía a partir de lo que de verdad dice la pantalla.
const CAPTURAS = fileURLToPath(new URL("../public/guia", import.meta.url));
mkdirSync(CAPTURAS, { recursive: true });
const TEXTOS = process.env.GUIA_TEXTOS;
if (TEXTOS) mkdirSync(TEXTOS, { recursive: true });

for (const p of PANTALLAS) {
  test(`captura: ${p.id}`, async ({ page }) => {
    if (p.id === "ingreso") {
      await page.goto("/");
    } else {
      // Enlace directo de la demo: entra con el rol y abre la pantalla (#rol-vista).
      await page.goto(`/#${p.rol}-${p.vista}`);
    }
    await page.waitForLoadState("networkidle");
    if (p.preguntaAsesor) {
      await page.getByRole("button", { name: p.preguntaAsesor }).click();
      await page.getByRole("button", { name: "Aprobar tarea" }).first().waitFor();
      await page.locator(".tarea-prop").first().scrollIntoViewIfNeeded();
    }
    // El mapa real tarda en dibujar sus teselas; las demás pantallas ya están.
    await page.waitForTimeout(p.vista === "mando" ? 4000 : 800);
    await page.screenshot({ path: join(CAPTURAS, `${p.id}.jpg`), type: "jpeg", quality: 82 });
    if (TEXTOS) writeFileSync(join(TEXTOS, `${p.id}.txt`), await page.locator("body").innerText());
  });
}
