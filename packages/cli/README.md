# jsx-daisyui

> 📖 For complete documentation, visit [jsx-daisyui.com](https://jsx-daisyui.com).

A CLI tool to add [jsx-daisyui](https://github.com/elamin411/jsx-daisyui) components directly into your React project.

> ⚠️ **Not affiliated with DaisyUI.** This is an independent project built _on top of_ DaisyUI.

## Requirements

- React 18+
- Node.js 18+
- [daisyUI v5](https://daisyui.com/docs/install) and Tailwind CSS v4 set up in your project

## Usage

```bash
npx jsx-daisyui add <component>
```

**Example:**

```bash
npx jsx-daisyui add button
```

## Blocks

Blocks are ready-made page sections (heroes, navbars, pricing, footers and more) built from jsx-daisyui components.

```bash
# List all blocks, or the blocks of one category
npx jsx-daisyui blocks
npx jsx-daisyui blocks hero

# Add a block
npx jsx-daisyui add block-hero-overlay
```

Adding a block:

- installs the components it uses that you don't have yet (existing ones are left as they are),
- writes the block to `components/blocks/<name>.tsx` (`src/components/blocks` in Next.js projects with a `src` folder),
- downloads its placeholder images to `public/images/blocks/`, without overwriting files that already exist.

Existing files are kept: adding a component or block that is already there skips it. Pass `--overwrite` to replace it with the registry version:

```bash
npx jsx-daisyui add button --overwrite
```

Components a block uses are never replaced, even with `--overwrite`.

Blocks import components from `@/components/ui/<name>`, so your project needs the `@/` path alias.

## How it works

The CLI fetches components from the registry and writes them directly into your project. No config file needed.

Works with any React-based framework. SolidJS support is coming soon.

> Full component list at [jsx-daisyui.com](https://jsx-daisyui.com)
