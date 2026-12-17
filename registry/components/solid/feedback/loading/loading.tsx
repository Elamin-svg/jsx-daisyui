import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const loadingVariants = tv({
  base: "loading",
  variants: {
    variant: {
      spinner: "loading-spinner",
      dots: "loading-dots",
      ring: "loading-ring",
      ball: "loading-ball",
      bars: "loading-bars",
      infinity: "loading-infinity",
    },
    size: {
      xs: "loading-xs",
      sm: "loading-sm",
      md: "loading-md",
      lg: "loading-lg",
      xl: "loading-xl",
    },
    color: {
      primary: "text-primary",
      secondary: "text-secondary",
      accent: "text-accent",
      neutral: "text-neutral",
      info: "text-info",
      success: "text-success",
      warning: "text-warning",
      error: "text-error",
    },
  },
  defaultVariants: {
    variant: "spinner",
    size: "md",
  },
});

type LoadingVariants = VariantProps<typeof loadingVariants>;

export type LoadingProps = Omit<ComponentProps<"span">, "color"> & LoadingVariants;

function Loading(props: LoadingProps) {
  const [local, rest] = splitProps(props, ["variant", "size", "color", "class"]);
  return (
    <span
      class={loadingVariants({
        variant: local.variant,
        size: local.size,
        color: local.color,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Loading;
