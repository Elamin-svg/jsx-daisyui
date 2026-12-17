import { createEffect, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const checkboxVariants = tv({
  base: "checkbox",
  variants: {
    color: {
      primary: "checkbox-primary",
      secondary: "checkbox-secondary",
      accent: "checkbox-accent",
      neutral: "checkbox-neutral",
      info: "checkbox-info",
      success: "checkbox-success",
      warning: "checkbox-warning",
      error: "checkbox-error",
    },
    size: {
      xs: "checkbox-xs",
      sm: "checkbox-sm",
      md: "checkbox-md",
      lg: "checkbox-lg",
      xl: "checkbox-xl",
    },
    indeterminate: {
      true: "",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type CheckboxVariants = VariantProps<typeof checkboxVariants>;

export type CheckboxProps = Omit<
  ComponentProps<"input">,
  "size" | "color" | "type"
> &
  CheckboxVariants;

function Checkbox(props: CheckboxProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "color",
    "size",
    "indeterminate",
    "ref",
  ]);
  let innerRef: HTMLInputElement | undefined;

  createEffect(() => {
    if (innerRef) {
      innerRef.indeterminate = local.indeterminate ?? false;
    }
  });

  return (
    <input
      ref={(el) => {
        innerRef = el;
        el.indeterminate = local.indeterminate ?? false;
        if (typeof local.ref === "function") local.ref(el);
      }}
      type="checkbox"
      class={checkboxVariants({
        color: local.color,
        size: local.size,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Checkbox;
