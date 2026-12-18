import Toggle from "@registry/components/solid/forms/toggle";

export function ToggleIndeterminate() {
  return <Toggle ref={(el) => (el.indeterminate = true)} onClick={(e) => e.preventDefault()} />;
}
