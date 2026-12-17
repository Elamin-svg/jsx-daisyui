import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const radioVariants = tv({
  base: "radio",
  variants: {
    color: {
      neutral: "radio-neutral",
      primary: "radio-primary",
      secondary: "radio-secondary",
      accent: "radio-accent",
      success: "radio-success",
      warning: "radio-warning",
      info: "radio-info",
      error: "radio-error",
    },
    size: {
      xs: "radio-xs",
      sm: "radio-sm",
      md: "radio-md",
      lg: "radio-lg",
      xl: "radio-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type RadioVariants = VariantProps<typeof radioVariants>;

export type RadioProps = Omit<ComponentProps<"input">, "color" | "type" | "size"> &
  RadioVariants;

function Radio(props: RadioProps) {
  const [local, rest] = splitProps(props, ["color", "size", "class"]);
  return (
    <input
      type="radio"
      class={radioVariants({
        color: local.color,
        size: local.size,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export { Radio };
