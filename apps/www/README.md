# jsx-daisyui.com

The documentation site, built with [Astro](https://astro.build), React islands,
MDX and Tailwind CSS 4.

```bash
npm install          # from the repository root
npm run dev -w www   # http://localhost:4321
npm run build -w www
npm run check -w www
```

- `src/pages`: routes. Pages are prerendered, `api/registry` runs on the server
  because the CLI relies on its status codes and error messages.
- `src/layouts`: document head, site chrome and docs sidebar.
- `src/content`: component docs in MDX. `src/lib/docs.ts` lists them.
- `src/components`: `.astro` files are static, `.tsx` files with state are
  hydrated as islands.
- Components, demos and blocks come from `registry/` in the repository root.

The site deploys to Vercel through `@astrojs/vercel`.
