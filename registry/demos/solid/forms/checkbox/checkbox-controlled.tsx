import { createSignal } from "solid-js";
import Checkbox from "@registry/components/solid/forms/checkbox";

export function CheckboxControlled() {
  const [checked, setChecked] = createSignal(false);

  return (
    <div class="flex flex-col gap-4">
      <label class="flex items-center gap-3">
        <Checkbox color="primary" checked={checked()} onChange={(e) => setChecked(e.currentTarget.checked)} />
        <span class="text-sm">Accept terms and conditions</span>
      </label>
      <p class="text-sm text-base-content/60">
        State: <strong>{checked() ? "checked" : "unchecked"}</strong>
      </p>
    </div>
  );
}
