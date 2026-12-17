"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Palette } from "lucide-react";
import { Dropdown } from "@registry/components/react/forms/dropdown";

// Every theme daisyUI 5 ships, enabled with `themes: all` in globals.css.
export const THEMES = [
  "light", "dark", "cupcake", "bumblebee", "emerald", "corporate", "synthwave",
  "retro", "cyberpunk", "valentine", "halloween", "garden", "forest", "aqua",
  "lofi", "pastel", "fantasy", "wireframe", "black", "luxury", "dracula", "cmyk",
  "autumn", "business", "acid", "lemonade", "night", "coffee", "winter", "dim",
  "nord", "sunset", "caramellatte", "abyss", "silk",
] as const;

/** Four dots in a theme's base, primary, secondary and accent colors. */
function ThemeSwatch({ theme }: { theme?: string }) {
  return (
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
  );
}

/**
 * Dropdown listing every theme. With `inheritLabel`, a first option selects
 * `null`, meaning "use the surrounding theme".
 */
export function ThemeMenu({
  value,
  onSelect,
  label,
  ariaLabel,
  inheritLabel,
  align = "end",
  labelClassName = "hidden lg:inline",
}: {
  value: string | null;
  onSelect: (theme: string | null) => void;
  label: string;
  ariaLabel: string;
  inheritLabel?: string;
  align?: "start" | "end";
  labelClassName?: string;
}) {
  const select = (theme: string | null) => {
    onSelect(theme);
    // Close the CSS-focus dropdown.
    (document.activeElement as HTMLElement | null)?.blur();
  };

  const options: (string | null)[] = inheritLabel ? [null, ...THEMES] : [...THEMES];

  return (
    <Dropdown align={align}>
      <Dropdown.Trigger
        tabIndex={0}
        className="btn-ghost btn-sm gap-1.5 font-normal"
        aria-label={ariaLabel}
      >
        <Palette className="size-4" />
        <span className={`capitalize ${labelClassName}`}>{label}</span>
        <ChevronDown className="size-3 opacity-60" />
      </Dropdown.Trigger>
      <Dropdown.Content className="mt-2 max-h-96 w-56 flex-nowrap overflow-y-auto">
        {options.map((theme) => (
          <Dropdown.Item key={theme ?? "inherit"} anchor={false}>
            <button
              type="button"
              onClick={() => select(theme)}
              aria-pressed={value === theme}
              className="flex items-center gap-3"
            >
              <ThemeSwatch theme={theme ?? undefined} />
              <span className={`flex-1 ${theme ? "capitalize" : ""}`}>
                {theme ?? inheritLabel}
              </span>
              {value === theme && <Check className="size-4" />}
            </button>
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
}

/** The site-wide theme picker in the navbar. */
export default function ThemeController({
  align = "end",
}: {
  align?: "start" | "end";
}) {
  const [current, setCurrent] = useState<string>("dark");

  useEffect(() => {
    setCurrent(document.documentElement.getAttribute("data-theme") ?? "dark");
  }, []);

  return (
    <ThemeMenu
      value={current}
      label="Theme"
      ariaLabel="Choose a theme"
      align={align}
      onSelect={(theme) => {
        if (!theme) return;
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        setCurrent(theme);
      }}
    />
  );
}
