import { afterEach } from "vitest";
import { render as solidRender } from "solid-js/web";
import type { JSX } from "solid-js";

export function createRenderer() {
  let container: HTMLDivElement | undefined;
  let dispose: (() => void) | undefined;

  afterEach(() => {
    dispose?.();
    container?.remove();
    dispose = undefined;
    container = undefined;
  });

  return function render(ui: JSX.Element | (() => JSX.Element)) {
    container = document.createElement("div");
    document.body.appendChild(container);
    dispose = solidRender(typeof ui === "function" ? (ui as () => JSX.Element) : () => ui, container);
    return container;
  };
}
