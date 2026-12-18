import { createSignal } from "solid-js";
import { Swap } from "@registry/components/solid/effects/swap";

export function SwapControlled() {
  const [active, setActive] = createSignal(false);

  return (
    <div class="flex flex-col items-center gap-4">
      <Swap effect="rotate" checked={active()} onChange={setActive}>
        <Swap.On class="text-4xl">🔊</Swap.On>
        <Swap.Off class="text-4xl">🔇</Swap.Off>
      </Swap>
      <p class="text-sm text-base-content/60">
        Sound: <strong>{active() ? "on" : "off"}</strong>
      </p>
    </div>
  );
}
