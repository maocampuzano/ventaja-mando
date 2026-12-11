import { defineConfig, devices } from "@playwright/test";

// Capturas de la guía de uso (docs/guia): recorre la demostración (datos ficticios) y guarda una imagen por pantalla.
// No es una prueba: se corre a mano con `npm run guia:capturas -w apps/web` cuando cambian las pantallas.
// Con MAPTILER_KEY en el entorno, el mapa sale con el mapa real; sin ella, con el mapa de demostración.
export default defineConfig({
  testDir: "./guia",
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://localhost:5176",
    locale: "es-CO",
    timezoneId: "America/Bogota",
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    // Sin el recorrido de bienvenida: las capturas muestran la pantalla tal cual.
    storageState: { cookies: [], origins: [{ origin: "http://localhost:5176", localStorage: [{ name: "comando-recorrido", value: "todos" }] }] },
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "capturas", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } }],
  webServer: {
    command: "npx vite --port 5176 --strictPort",
    url: "http://localhost:5176",
    reuseExistingServer: true,
    env: { MODO_DATOS: "demo", MAPTILER_KEY: process.env.MAPTILER_KEY ?? "" },
  },
});
