import { expect, test } from "@playwright/test";
import { irA } from "./ayudas";

test.describe("recorrido de bienvenida", () => {
  // Estas pruebas parten de un navegador nuevo: sin la marca que apaga el recorrido en las demás.
  test.use({ storageState: { cookies: [], origins: [] } });

  test("sale la primera vez, se puede saltar y no vuelve; Ayuda lo repite", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Gerente/ }).click();
    const recorrido = page.getByRole("dialog", { name: /Le damos la bienvenida/ });
    await expect(recorrido).toBeVisible();
    await expect(recorrido.getByRole("button", { name: "Empezar" })).toBeFocused();

    // Avanza con el botón y retrocede con «Atrás».
    await recorrido.getByRole("button", { name: "Empezar" }).click();
    await expect(page.getByRole("dialog", { name: "Sus secciones" })).toContainText("Ve solo lo que le toca como gerente");
    await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(page.getByRole("dialog", { name: "Empiece cada día en Hoy" })).toBeVisible();
    await page.getByRole("button", { name: "Atrás" }).click();
    await expect(page.getByRole("dialog", { name: "Sus secciones" })).toBeVisible();

    // Escape lo cierra y queda recordado en este navegador.
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Desde Ayuda se repite, hasta el final.
    await irA(page, "Ayuda");
    await page.getByRole("button", { name: "Repetir el recorrido" }).click();
    await expect(page.getByRole("dialog", { name: /Le damos la bienvenida/ })).toBeVisible();
    for (let i = 0; i < 5; i++) await page.getByRole("button", { name: /Empezar|Siguiente/ }).click();
    await expect(page.getByRole("dialog", { name: "La guía completa" })).toBeVisible();
    await page.getByRole("button", { name: "Terminar" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("cambia según el rol: la coordinación ve sus zonas", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Coordinador/ }).click();
    await page.getByRole("button", { name: "Empezar" }).click();
    await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(page.getByRole("dialog", { name: "Sus zonas, cada día" })).toBeVisible();
  });
});

test("el botón «?» abre el capítulo de la pantalla y lleva a la guía completa", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Gerente/ }).click();
  await irA(page, "Planillas");
  await page.getByRole("button", { name: "Ayuda de esta pantalla" }).click();
  const panel = page.getByRole("dialog", { name: "Ayuda: Planillas en papel, sin digitar" });
  await expect(panel).toBeVisible();
  await expect(panel.getByText("Paso a paso")).toBeVisible();
  await expect(panel.getByRole("button", { name: "Cerrar" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);

  // También en el mapa, que tiene su propia barra.
  await irA(page, "Mapa y asesor");
  await page.getByRole("button", { name: "Ayuda de esta pantalla" }).click();
  await expect(page.getByRole("dialog", { name: "Ayuda: El mapa de la campaña" })).toBeVisible();
  await page.getByRole("button", { name: "Ver en la guía completa" }).click();
  await expect(page.getByRole("heading", { name: "Guía de Comando", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "El mapa de la campaña", level: 2 })).toBeInViewport();
});
