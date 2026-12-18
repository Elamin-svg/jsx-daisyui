import { createSignal } from "solid-js";
import Toggle from "@registry/components/solid/forms/toggle";
import { Label } from "@registry/components/solid/forms/label";

export function ToggleControlled() {
  const [checked, setChecked] = createSignal(false);

  return (
    <div class="flex flex-col gap-4">
      <Label class="flex items-center gap-3">
        <Toggle color="primary" checked={checked()} onChange={(e) => setChecked(e.currentTarget.checked)} />
        <span class="text-sm">{checked() ? "Enabled" : "Disabled"}</span>
      </Label>
      <p class="text-sm text-base-content/60">
        State: <strong>{checked() ? "on" : "off"}</strong>
      </p>
    </div>
  );
}
