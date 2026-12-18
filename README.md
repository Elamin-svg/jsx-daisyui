# jsx-daisyui

Free daisyUI components for React and SolidJS, built with daisyUI v5, Tailwind CSS v4 and TypeScript. Add a component with one command, or paste ready-made page blocks for React and SolidJS.

> **jsx-daisyui** is not affiliated with or endorsed by daisyUI. It is an independent library built on top of the daisyUI v5 design system.

---

## Install

Make sure you have [daisyUI v5](https://daisyui.com/docs/install) and Tailwind CSS v4 set up in your project first.

Then add any component you need using the CLI:

```bash
npx jsx-daisyui add button
```

This copies the component directly into your `components/ui/` folder and installs any required dependencies automatically. You own the code — no package to update, no version conflicts.

The CLI detects whether your project uses **React** or **SolidJS** (Next.js, Vite, React Router, Remix, SolidStart, Astro) and adds the matching version. In a project with both, pass `--framework=react` or `--framework=solid`.

---

## Quick Start

```tsx
import Button from "@/components/ui/button";

export default function App() {
  return <Button color="primary">Click me</Button>;
}
```

The SolidJS version takes the same props; use `class` instead of `className`.

---

## Themes

daisyUI JSX is fully compatible with all daisyUI themes. Apply any theme using the `data-theme` attribute:

```tsx
export default function App() {
  return (
    <html data-theme="dark">
      <Button>Click me</Button>
    </html>
  );
}
```

The docs site uses DaisyUI's default `light` and `dark` themes. You can use any DaisyUI theme in your own project.

---

Browse all components with live previews at **[jsx-daisyui.com](https://jsx-daisyui.com)**.

---

## Contributing

Contributions are welcome. If you want to add a component or fix a bug, open a PR.

---

## License

MIT
