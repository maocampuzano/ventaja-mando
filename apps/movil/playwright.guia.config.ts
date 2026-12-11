import { defineConfig, devices } from "@playwright/test";

// Capturas de la guía del líder y del testigo: la app en su vista web, en modo demo (datos ficticios), en tamaño de
// celular. No es una prueba: se corre con `npm run guia:capturas -w apps/movil` cuando cambian las pantallas.
export default defineConfig({
  testDir: "./guia",
  timeout: 60_000,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://localhost:5185",
    locale: "es-CO",
    timezoneId: "America/Bogota",
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "celular", use: { ...devices["Pixel 7"], browserName: "chromium", deviceScaleFactor: 2 } }],
  webServer: {
    command: "npx expo export --platform web --output-dir dist --clear && node e2e/servir.mjs",
    url: "http://localhost:5185",
    timeout: 300_000,
    reuseExistingServer: true,
    env: { CI: "1", MODO_DATOS: "demo", PUERTO: "5185" },
  },
});
