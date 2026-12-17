import { createEffect, createSignal } from "solid-js";
import { MoonIcon, SunIcon } from "lucide-solid";
import { Swap } from "../swap";

/** Toggles `data-theme` on <html> between "dark" and "light". */
export default function ThemeController() {
  const [theme, setTheme] = createSignal("dark");

  createEffect(() => {
    document.documentElement.setAttribute("data-theme", theme());
  });

  return (
    <Swap
      checked={theme() === "light"}
      onChange={() => setTheme(theme() === "dark" ? "light" : "dark")}
      effect="rotate"
    >
      <Swap.On>
        <SunIcon class="swap-on" size={18} />
      </Swap.On>
      <Swap.Off>
        <MoonIcon class="swap-off" size={18} />
      </Swap.Off>
    </Swap>
  );
}
