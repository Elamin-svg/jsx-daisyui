import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const rangeVariants = tv({
  base: "range",
  variants: {
    color: {
      neutral: "range-neutral",
      primary: "range-primary",
      secondary: "range-secondary",
      accent: "range-accent",
      info: "range-info",
      success: "range-success",
      warning: "range-warning",
      error: "range-error",
    },
    size: {
      xs: "range-xs",
      sm: "range-sm",
      md: "range-md",
      lg: "range-lg",
      xl: "range-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type RangeVariants = VariantProps<typeof rangeVariants>;
export type RangeProps = Omit<ComponentProps<"input">, "size" | "color"> & RangeVariants;

function Range(props: RangeProps) {
  const [local, rest] = splitProps(props, ["class", "color", "size"]);
  return (
    <input
      type="range"
      class={rangeVariants({
        color: local.color,
        size: local.size,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Range;
