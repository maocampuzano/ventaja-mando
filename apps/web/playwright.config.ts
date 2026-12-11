import { defineConfig, devices } from "@playwright/test";

// Pruebas de los flujos críticos del panel, siempre en modo demo (datos ficticios, sin red).
// CHROMIUM_PATH permite usar un Chromium ya instalado (por ejemplo, /opt/pw-browsers/chromium en el entorno de nube).
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:5174",
    locale: "es-CO",
    timezoneId: "America/Bogota",
    trace: "retain-on-failure",
    // El recorrido de bienvenida sale la primera vez que alguien entra y taparía las pantallas de las demás pruebas:
    // se apaga aquí («todos») y se prueba aparte en e2e/ayuda-en-pantalla.spec.ts.
    storageState: {
      cookies: [],
      origins: ["http://localhost:5174", "http://localhost:5175"].map((origin) => ({ origin, localStorage: [{ name: "comando-recorrido", value: "todos" }] })),
    },
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    { command: "npx vite --port 5174 --strictPort", url: "http://localhost:5174", reuseExistingServer: !process.env.CI, env: { MODO_DATOS: "demo", MAPTILER_KEY: "" } },
    // Con una clave de mapas falsa: MapLibre se carga, la clave falla y el panel debe volver al mapa SVG.
    { command: "npx vite --port 5175 --strictPort", url: "http://localhost:5175", reuseExistingServer: !process.env.CI, env: { MODO_DATOS: "demo", MAPTILER_KEY: "clave-falsa-de-prueba" } },
  ],
});
