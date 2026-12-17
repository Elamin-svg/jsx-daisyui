import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const indicatorVariants = tv({
  slots: {
    root: "indicator",
    item: "indicator-item size-fit",
  },
  variants: {
    horizontal: {
      start: { item: "indicator-start" },
      center: { item: "indicator-center" },
      end: { item: "indicator-end" },
    },
    vertical: {
      top: { item: "indicator-top" },
      middle: { item: "indicator-middle" },
      bottom: { item: "indicator-bottom" },
    },
  },
  defaultVariants: {
    horizontal: "end",
    vertical: "top",
  },
});

export type IndicatorProps = ComponentProps<"div">;

function Indicator(props: IndicatorProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { root } = indicatorVariants();
  return <div class={root({ class: local.class })} {...rest} />;
}

type IndicatorItemVariants = VariantProps<typeof indicatorVariants>;

export type IndicatorItemProps = Omit<ComponentProps<"span">, "color"> &
  Pick<IndicatorItemVariants, "horizontal" | "vertical">;

function IndicatorItem(props: IndicatorItemProps) {
  const [local, rest] = splitProps(props, ["horizontal", "vertical", "class"]);
  return (
    <span
      class={indicatorVariants({
        horizontal: local.horizontal,
        vertical: local.vertical,
      }).item({ class: local.class })}
      {...rest}
    />
  );
}

const IndicatorComponent = Object.assign(Indicator, {
  Item: IndicatorItem,
});

export { IndicatorComponent as Indicator };
