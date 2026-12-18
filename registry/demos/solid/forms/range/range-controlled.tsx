import { createSignal } from "solid-js";
import Range from "@registry/components/solid/forms/range";

export function RangeControlled() {
  const [value, setValue] = createSignal(50);

  return (
    <div class="flex flex-col gap-3 w-full max-w-xs">
      <Range
        color="primary"
        min={0}
        max={100}
        value={value()}
        onInput={(e) => setValue(Number(e.currentTarget.value))}
      />
      <p class="text-sm text-base-content/60 text-center">
        Value: <strong>{value()}</strong>
      </p>
    </div>
  );
}
