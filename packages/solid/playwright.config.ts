import { defineConfig, devices } from "@playwright/test";

const port = 5179;

// End-to-end tests for the Solid components: a Vite fixture app (e2e/app)
// rendered in a real browser with the real Tailwind + daisyUI CSS.
// Uses the installed Google Chrome, so no Playwright browser download is needed;
// set PW_CHANNEL="" to use Playwright's bundled Chromium instead (e.g. in CI).
export default defineConfig({
  testDir: "e2e/specs",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL ?? "chrome" },
    },
  ],
  webServer: {
    command: `vite --config e2e/vite.config.ts`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
