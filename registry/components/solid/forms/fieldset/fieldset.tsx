import { splitProps, type ComponentProps } from "solid-js";
import { tv } from "tailwind-variants";

const fieldsetVariants = tv({
  slots: {
    root: "fieldset",
    legend: "fieldset-legend",
    description: "label",
  },
});

export type FieldsetProps = Omit<ComponentProps<"fieldset">, "color">;

function Fieldset(props: FieldsetProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { root } = fieldsetVariants();
  return <fieldset class={root({ class: local.class })} {...rest} />;
}

export type FieldsetLegendProps = Omit<ComponentProps<"legend">, "color">;

function FieldsetLegend(props: FieldsetLegendProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { legend } = fieldsetVariants();
  return <legend class={legend({ class: local.class })} {...rest} />;
}

export type FieldsetDescriptionProps = Omit<ComponentProps<"p">, "color">;

function FieldsetDescription(props: FieldsetDescriptionProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { description } = fieldsetVariants();
  return <p class={description({ class: local.class })} {...rest} />;
}

const FieldsetComponent = Object.assign(Fieldset, {
  Legend: FieldsetLegend,
  Description: FieldsetDescription,
});

export { FieldsetComponent as Fieldset };
