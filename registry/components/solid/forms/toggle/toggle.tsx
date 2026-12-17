import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const toggleVariants = tv({
  base: "toggle",
  variants: {
    color: {
      neutral: "toggle-neutral",
      primary: "toggle-primary",
      secondary: "toggle-secondary",
      accent: "toggle-accent",
      info: "toggle-info",
      success: "toggle-success",
      warning: "toggle-warning",
      error: "toggle-error",
    },
    size: {
      xs: "toggle-xs",
      sm: "toggle-sm",
      md: "toggle-md",
      lg: "toggle-lg",
      xl: "toggle-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type ToggleVariants = VariantProps<typeof toggleVariants>;

export type ToggleProps = Omit<ComponentProps<"input">, "type" | "size"> &
  ToggleVariants;

function Toggle(props: ToggleProps) {
  const [local, rest] = splitProps(props, ["color", "size", "class"]);
  return (
    <input
      type="checkbox"
      class={toggleVariants({
        color: local.color,
        size: local.size,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Toggle;
