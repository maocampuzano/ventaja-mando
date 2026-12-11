import { expect, test } from "@playwright/test";
import { irA } from "./ayudas";

test("la guía está en Ayuda: índice, búsqueda, práctica en la demo y PDF", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Gerente/ }).click();
  await irA(page, "Ayuda");
  await expect(page.getByRole("heading", { name: "Guía de Comando", level: 1 })).toBeVisible();
  const indice = page.getByRole("navigation", { name: "Índice de la guía" });
  await expect(indice.getByRole("link", { name: "Planillas en papel, sin digitar" })).toBeVisible();

  // Cada capítulo trae su enlace para practicar en la demostración.
  await expect(page.getByRole("link", { name: "Practicar en la demo" }).first()).toHaveAttribute("href", /#gerente-hoy$/);

  // La búsqueda deja solo los capítulos que hablan de eso.
  await page.getByLabel("Buscar en la guía").fill("E-14");
  await expect(page.getByRole("heading", { name: "El día de la elección", level: 2 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Armar el equipo", level: 2 })).toHaveCount(0);
  await page.getByLabel("Buscar en la guía").fill("palabra que no existe");
  await expect(page.getByText(/No hay capítulos con/)).toBeVisible();

  // El PDF se sirve desde el panel.
  const pdf = await page.request.get(await page.getByRole("link", { name: "Descargar la guía en PDF" }).getAttribute("href") ?? "");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("pdf");

  // Las guías para el equipo (líder, testigo y tarjeta del día E) también se descargan desde Ayuda.
  const equipo = page.getByRole("region", { name: "Guías para su equipo" });
  for (const nombre of ["Guía del líder", "Guía del testigo", "Tarjeta del testigo para el día E"]) {
    const enlace = equipo.getByRole("link", { name: new RegExp(nombre) });
    const r = await page.request.get(await enlace.getAttribute("href") ?? "");
    expect(r.status(), nombre).toBe(200);
    expect(r.headers()["content-type"], nombre).toContain("pdf");
  }
});

test("la candidata también tiene la guía", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Candidat/ }).click();
  await irA(page, "Ayuda");
  await expect(page.getByRole("heading", { name: "Guía de Comando", level: 1 })).toBeVisible();
});
