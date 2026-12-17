import { defineConfig } from "vitest/config";
import solidPlugin from "vite-plugin-solid";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [solidPlugin()],
  resolve: {
    conditions: ["development", "browser"],
  },
  test: {
    environment: "jsdom",
    root: resolve(import.meta.dirname, "../.."),
    include: ["registry/components/solid/**/*.test.tsx"],
  },
});
