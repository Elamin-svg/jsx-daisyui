import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://jsx-daisyui.com",
  trailingSlash: "never",
  // Pages are prerendered; only the registry API runs on the server.
  output: "static",
  adapter: vercel(),
  integrations: [react(), mdx()],
  redirects: {
    "/docs": { status: 307, destination: "/docs/introduction" },
  },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Outfit",
      cssVariable: "--font-outfit",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: {
    resolve: {
      alias: {
        "@registry": fileURLToPath(new URL("../../registry", import.meta.url)),
      },
      dedupe: ["react", "react-dom"],
    },
  },
});
