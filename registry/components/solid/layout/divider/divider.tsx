import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const dividerVariants = tv({
  base: "divider",
  variants: {
    color: {
      neutral: "divider-neutral",
      primary: "divider-primary",
      secondary: "divider-secondary",
      accent: "divider-accent",
      success: "divider-success",
      warning: "divider-warning",
      info: "divider-info",
      error: "divider-error",
    },
    direction: {
      vertical: "",
      horizontal: "divider-horizontal",
    },
    placement: {
      start: "divider-start",
      center: "",
      end: "divider-end",
    },
  },
  defaultVariants: {
    direction: "vertical",
    placement: "center",
  },
});

type DividerVariants = VariantProps<typeof dividerVariants>;

export type DividerProps = Omit<ComponentProps<"div">, "color"> &
  DividerVariants;

function Divider(props: DividerProps) {
  const [local, rest] = splitProps(props, [
    "color",
    "direction",
    "placement",
    "class",
  ]);
  return (
    <div
      class={dividerVariants({
        color: local.color,
        direction: local.direction,
        placement: local.placement,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Divider;
