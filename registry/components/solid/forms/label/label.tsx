import { splitProps, Show, type ComponentProps, type JSX } from "solid-js";
import { tv } from "tailwind-variants";

const labelVariants = tv({
  slots: {
    root: "label",
    inputField: "input",
    selectField: "select",
    floatingLabel: "floating-label",
    labelText: "label",
  },
});

export type LabelProps = ComponentProps<"label">;

function Label(props: LabelProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { root } = labelVariants();
  return <label class={root({ class: local.class })} {...rest} />;
}

export type PrefixProps = ComponentProps<"span">;

function Prefix(props: PrefixProps) {
  return <span {...props} />;
}

export type SuffixProps = ComponentProps<"span">;

function Suffix(props: SuffixProps) {
  return <span {...props} />;
}

export type InputFieldProps = ComponentProps<"label">;

function InputField(props: InputFieldProps) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  const { inputField } = labelVariants();
  return (
    <label class={inputField({ class: local.class })} {...rest}>
      {local.children}
    </label>
  );
}

export type SelectFieldProps = ComponentProps<"label"> & {
  label?: JSX.Element;
};

function SelectField(props: SelectFieldProps) {
  const [local, rest] = splitProps(props, ["class", "label", "children"]);
  const { selectField, labelText } = labelVariants();
  return (
    <label class={selectField({ class: local.class })} {...rest}>
      <Show when={local.label != null}>
        <span class={labelText()}>{local.label}</span>
      </Show>
      {local.children}
    </label>
  );
}

export type FloatingLabelProps = ComponentProps<"label"> & {
  label: string;
};

function FloatingLabel(props: FloatingLabelProps) {
  const [local, rest] = splitProps(props, ["class", "label", "children"]);
  const { floatingLabel } = labelVariants();
  return (
    <label class={floatingLabel({ class: local.class })} {...rest}>
      {local.children}
      <span>{local.label}</span>
    </label>
  );
}

const LabelComponent = Object.assign(Label, {
  InputField,
  SelectField,
  FloatingLabel,
  Prefix,
  Suffix,
});

export { LabelComponent as Label };
