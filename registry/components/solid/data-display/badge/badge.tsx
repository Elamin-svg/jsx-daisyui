import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  base: "badge",
  variants: {
    color: {
      neutral: "badge-neutral",
      primary: "badge-primary",
      secondary: "badge-secondary",
      accent: "badge-accent",
      info: "badge-info",
      success: "badge-success",
      warning: "badge-warning",
      error: "badge-error",
      ghost: "badge-ghost",
    },
    size: {
      xs: "badge-xs",
      sm: "badge-sm",
      md: "badge-md",
      lg: "badge-lg",
      xl: "badge-xl",
    },
    variant: {
      outline: "badge-outline",
      dash: "badge-dash",
      soft: "badge-soft",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type BadgeVariants = VariantProps<typeof badgeVariants>;

export type BadgeProps = Omit<ComponentProps<"span">, "color"> & BadgeVariants;

function Badge(props: BadgeProps) {
  const [local, rest] = splitProps(props, ["color", "size", "variant", "class"]);
  return (
    <span
      class={badgeVariants({ color: local.color, size: local.size, variant: local.variant, class: local.class })}
      {...rest}
    />
  );
}

export default Badge;
