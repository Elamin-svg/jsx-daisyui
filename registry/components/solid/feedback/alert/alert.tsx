import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const alertVariants = tv({
  base: "alert",
  variants: {
    variant: {
      default: "",
      info: "alert-info",
      success: "alert-success",
      warning: "alert-warning",
      error: "alert-error",
    },
    style: {
      solid: "alert-solid",
      soft: "alert-soft",
      outline: "alert-outline",
      dash: "alert-dash",
    },
    orientation: {
      vertical: "alert-vertical",
      horizontal: "sm:alert-horizontal",
    },
  },
  defaultVariants: {
    style: "solid",
  },
});

type AlertVariants = VariantProps<typeof alertVariants>;

export type AlertProps = Omit<ComponentProps<"div">, "style"> & AlertVariants;

function Alert(props: AlertProps) {
  const [local, rest] = splitProps(props, ["variant", "style", "orientation", "class"]);
  return (
    <div
      role="alert"
      class={alertVariants({
        variant: local.variant,
        style: local.style,
        orientation: local.orientation,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Alert;
