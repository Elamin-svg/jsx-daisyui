import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const statusVariants = tv({
  base: "status",
  variants: {
    color: {
      neutral: "status-neutral",
      primary: "status-primary",
      secondary: "status-secondary",
      accent: "status-accent",
      info: "status-info",
      success: "status-success",
      warning: "status-warning",
      error: "status-error",
    },
    size: {
      xs: "status-xs",
      sm: "status-sm",
      md: "status-md",
      lg: "status-lg",
      xl: "status-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type StatusVariants = VariantProps<typeof statusVariants>;

export type StatusProps = Omit<ComponentProps<"div">, "color"> & StatusVariants;

function Status(props: StatusProps) {
  const [local, rest] = splitProps(props, ["color", "size", "class"]);
  return (
    <div class={statusVariants({ color: local.color, size: local.size, class: local.class })} {...rest} />
  );
}

export default Status;
