"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Palette } from "lucide-react";
import { Dropdown } from "@registry/components/react/forms/dropdown";

// Every theme daisyUI 5 ships, enabled with `themes: all` in globals.css.
const THEMES = [
  "light", "dark", "cupcake", "bumblebee", "emerald", "corporate", "synthwave",
  "retro", "cyberpunk", "valentine", "halloween", "garden", "forest", "aqua",
  "lofi", "pastel", "fantasy", "wireframe", "black", "luxury", "dracula", "cmyk",
  "autumn", "business", "acid", "lemonade", "night", "coffee", "winter", "dim",
  "nord", "sunset", "caramellatte", "abyss", "silk",
] as const;

export default function ThemeController({
  align = "end",
}: {
  align?: "start" | "end";
}) {
  const [current, setCurrent] = useState<string>("dark");

  useEffect(() => {
    setCurrent(document.documentElement.getAttribute("data-theme") ?? "dark");
  }, []);

  const selectTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    setCurrent(theme);
    // Close the CSS-focus dropdown.
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <Dropdown align={align}>
      <Dropdown.Trigger
        tabIndex={0}
        className="btn-ghost btn-sm gap-1.5 font-normal"
        aria-label="Choose a theme"
      >
        <Palette className="size-4" />
        <span className="hidden lg:inline">Theme</span>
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
              <span
                data-theme={theme}
                className="grid shrink-0 grid-cols-2 gap-0.5 rounded-md bg-base-100 p-1 shadow-sm"
                aria-hidden
              >
                <span className="size-1.5 rounded-full bg-base-content" />
                <span className="size-1.5 rounded-full bg-primary" />
                <span className="size-1.5 rounded-full bg-secondary" />
                <span className="size-1.5 rounded-full bg-accent" />
              </span>
              <span className="flex-1 capitalize">{theme}</span>
              {current === theme && <Check className="size-4" />}
            </button>
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
}
