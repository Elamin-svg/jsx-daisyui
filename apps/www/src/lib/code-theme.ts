import { createCssVariablesTheme } from "shiki";

/**
 * Shiki theme whose token colors are CSS variables (`--shiki-*`).
 * globals.css derives them from the active daisyUI theme, so highlighted
 * code fits every theme without highlighting it again on a theme change.
 */
export const codeTheme = createCssVariablesTheme({
  name: "daisyui",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});
