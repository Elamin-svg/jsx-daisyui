"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Dropdown } from "@registry/components/react/forms/dropdown";

// Every theme daisyUI 5 ships, enabled with `themes: all` in globals.css.
const THEMES = [
  "light", "dark", "cupcake", "bumblebee", "emerald", "corporate", "synthwave",
  "retro", "cyberpunk", "valentine", "halloween", "garden", "forest", "aqua",
  "lofi", "pastel", "fantasy", "wireframe", "black", "luxury", "dracula", "cmyk",
  "autumn", "business", "acid", "lemonade", "night", "coffee", "winter", "dim",
  "nord", "sunset", "caramellatte", "abyss", "silk",
] as const;

/** Four dots in a theme's base, primary, secondary and accent colors. */
function ThemeSwatch({ theme }: { theme: string }) {
  return (
    <span
      data-theme={theme}
      className="grid shrink-0 grid-cols-2 gap-0.5 rounded-md bg-base-100 p-1 shadow-sm ring-1 ring-base-content/10"
      aria-hidden
    >
      <span className="size-1.5 rounded-full bg-base-content" />
      <span className="size-1.5 rounded-full bg-primary" />
      <span className="size-1.5 rounded-full bg-secondary" />
      <span className="size-1.5 rounded-full bg-accent" />
    </span>
  );
}

export default function ThemeController({
  align = "end",
}: {
  align?: "start" | "end";
}) {
  const [current, setCurrent] = useState<string>("dark");

  // Read the theme from <html> and follow changes, so every picker (navbar
  // and mobile drawer) shows the same one.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setCurrent(root.getAttribute("data-theme") ?? "dark");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const selectTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    // Close the CSS-focus dropdown.
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <Dropdown align={align}>
      <Dropdown.Trigger
        tabIndex={0}
        className="btn-ghost btn-sm gap-1.5 font-normal"
        aria-label={`Theme: ${current}. Choose a theme`}
      >
        <ThemeSwatch theme={current} />
        <span className="capitalize">{current}</span>
        <ChevronDown className="size-3 opacity-60" />
      </Dropdown.Trigger>
      <Dropdown.Content className="mt-2 max-h-96 w-56 flex-nowrap overflow-y-auto">
        {THEMES.map((theme) => (
          <Dropdown.Item key={theme} anchor={false}>
            <button
              type="button"
              onClick={() => selectTheme(theme)}
              aria-pressed={current === theme}
              className="flex items-center gap-3"
            >
              <ThemeSwatch theme={theme} />
              <span className="flex-1 capitalize">{theme}</span>
              {current === theme && <Check className="size-4" />}
            </button>
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
}
