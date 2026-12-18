import { createSignal } from "solid-js";
import Select from "@registry/components/solid/forms/select";

export function SelectControlled() {
  const [value, setValue] = createSignal("Solid");

  return (
    <div class="flex flex-col gap-4">
      <Select value={value()} onChange={(e) => setValue(e.currentTarget.value)} color="primary">
        <option>Solid</option>
        <option>React</option>
        <option>Vue</option>
        <option>Svelte</option>
      </Select>
      <p class="text-sm text-base-content/60">
        Selected: <strong>{value()}</strong>
      </p>
    </div>
  );
}
