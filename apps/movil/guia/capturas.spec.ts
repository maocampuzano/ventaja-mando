import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test, type Page } from "@playwright/test";

// Capturas de la app del líder y del testigo para sus guías. Quedan en apps/web/public/guia/app-<id>.jpg, junto a
// las del panel: de ahí las toman la Ayuda, los PDF y los videos. Con GUIA_TEXTOS=<carpeta> guarda también el texto.
const CAPTURAS = join(__dirname, "../../web/public/guia");
mkdirSync(CAPTURAS, { recursive: true });
const TEXTOS = process.env.GUIA_TEXTOS;
if (TEXTOS) mkdirSync(TEXTOS, { recursive: true });
const FOTO = join(__dirname, "../assets/icon.png");

async function entrar(page: Page, correo: string) {
  await page.goto("/");
  await page.getByLabel("Correo").fill(correo);
  await page.getByLabel("Contraseña").fill("demostracion");
  await page.getByRole("button", { name: "Entrar" }).click();
  // El aviso de instalar la web solo distrae en las fotos.
  const ahoraNo = page.getByRole("button", { name: "Ahora no" });
  if (await ahoraNo.isVisible().catch(() => false)) await ahoraNo.click();
}

async function foto(page: Page, id: string) {
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(CAPTURAS, `app-${id}.jpg`), type: "jpeg", quality: 82 });
  if (TEXTOS) writeFileSync(join(TEXTOS, `app-${id}.txt`), await page.locator("body").innerText());
}

test("app: entrada", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Correo").waitFor();
  await foto(page, "entrada");
});

test("app del líder", async ({ page }) => {
  await entrar(page, "lider@demo.co");
  await page.getByText("Hola, Yesenia").waitFor();
  await foto(page, "lider-hoy");

  await page.getByRole("tab", { name: "Registrar" }).click();
  await page.getByLabel("Nombre completo").fill("Ana Ficticia Ruiz");
  await page.getByLabel("Celular (opcional)").fill("300 000 9911");
  await page.getByRole("checkbox", { name: /Contacto de la campaña/ }).click();
  await foto(page, "lider-registrar");

  await page.getByRole("tab", { name: "Planilla" }).click();
  await foto(page, "lider-planilla");

  await page.getByRole("tab", { name: "Mi gente" }).click();
  await foto(page, "lider-gente");

  // Sin señal: lo registrado queda en el teléfono y la franja lo dice.
  await page.getByLabel("Simular sin señal").click();
  await page.getByRole("tab", { name: "Registrar" }).click();
  await page.getByLabel("Nombre completo").fill("Pedro Ficticio Sin Señal");
  await page.getByRole("checkbox", { name: /Contacto de la campaña/ }).click();
  await page.getByRole("checkbox", { name: /aceptó/ }).click();
  await page.getByRole("button", { name: "Guardar registro" }).click();
  await page.getByText(/esperando señal para enviarse/).waitFor();
  await page.getByRole("button", { name: /Sincronización/ }).click();
  await foto(page, "lider-envios");
});

test("app del testigo", async ({ page }) => {
  await entrar(page, "testigo@demo.co");
  await page.getByText("Mesa 3").waitFor();
  await foto(page, "testigo-mesa");

  await page.getByRole("radio", { name: /Posible compra de votos/ }).click();
  await page.getByText(/No confronte a nadie/).scrollIntoViewIfNeeded();
  await foto(page, "testigo-novedad");

  const [selector] = await Promise.all([page.waitForEvent("filechooser"), page.getByRole("button", { name: "Elegir de la galería" }).click()]);
  await selector.setFiles(FOTO);
  await page.getByLabel("Avance 100 por ciento").waitFor({ timeout: 15_000 });
  await page.getByText("Envío de los E-14").scrollIntoViewIfNeeded();
  await foto(page, "testigo-e14");
});
