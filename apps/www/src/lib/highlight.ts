import { codeToHtml, createCssVariablesTheme } from "shiki";

/**
 * Shiki theme whose token colors are CSS variables (`--shiki-*`).
 * globals.css derives them from the active daisyUI theme, so highlighted
 * code fits every theme without highlighting it again on a theme change.
 */
const codeTheme = createCssVariablesTheme({
  name: "daisyui",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});

/** Runs at build time, so the browser never loads Shiki. */
export function highlight(code: string, lang = "tsx"): Promise<string> {
  return codeToHtml(code, { lang, theme: codeTheme });
}
