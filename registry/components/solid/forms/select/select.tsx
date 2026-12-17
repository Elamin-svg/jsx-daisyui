import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const selectVariants = tv({
  base: "select",
  variants: {
    color: {
      neutral: "select-neutral",
      primary: "select-primary",
      secondary: "select-secondary",
      accent: "select-accent",
      info: "select-info",
      success: "select-success",
      warning: "select-warning",
      error: "select-error",
    },
    size: {
      xs: "select-xs",
      sm: "select-sm",
      md: "select-md",
      lg: "select-lg",
      xl: "select-xl",
    },
    ghost: {
      true: "select-ghost",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type SelectVariants = VariantProps<typeof selectVariants>;

export type SelectProps = Omit<ComponentProps<"select">, "size" | "color"> &
  SelectVariants;

function Select(props: SelectProps) {
  const [local, rest] = splitProps(props, ["color", "size", "ghost", "class"]);
  return (
    <select
      class={selectVariants({
        color: local.color,
        size: local.size,
        ghost: local.ghost,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Select;
