import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";
import tailwindcss from "@tailwindcss/postcss";
import { resolve } from "node:path";

// Fixture app for the Playwright tests: renders one fixture per page from
// e2e/app/fixtures.tsx, styled with the real Tailwind + daisyUI build.
export default defineConfig({
  root: resolve(import.meta.dirname, "app"),
  plugins: [solidPlugin()],
  css: {
    postcss: { plugins: [tailwindcss()] },
  },
  server: {
    port: 5179,
    strictPort: true,
    fs: { allow: [resolve(import.meta.dirname, "../../..")] },
  },
});
