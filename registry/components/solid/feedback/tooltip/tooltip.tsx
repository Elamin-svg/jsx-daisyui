import { splitProps, type ComponentProps, type JSX } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const tooltipVariants = tv({
  base: "tooltip",
  variants: {
    placement: {
      top: "tooltip-top",
      bottom: "tooltip-bottom",
      left: "tooltip-left",
      right: "tooltip-right",
    },
    color: {
      neutral: "tooltip-neutral",
      primary: "tooltip-primary",
      secondary: "tooltip-secondary",
      accent: "tooltip-accent",
      info: "tooltip-info",
      success: "tooltip-success",
      warning: "tooltip-warning",
      error: "tooltip-error",
    },
    open: {
      true: "tooltip-open",
    },
    responsive: {
      true: "lg:tooltip",
    },
  },
  defaultVariants: {
    placement: "top",
  },
});

type TooltipVariants = VariantProps<typeof tooltipVariants>;

export type TooltipProps = Omit<ComponentProps<"div">, "color"> &
  TooltipVariants & {
    /** A string becomes the tooltip text; for rich content use Tooltip.Content. */
    content?: JSX.Element;
  };

function Tooltip(props: TooltipProps) {
  const [local, rest] = splitProps(props, [
    "children",
    "content",
    "placement",
    "color",
    "open",
    "responsive",
    "class",
  ]);
  return (
    <div
      class={tooltipVariants({
        placement: local.placement,
        color: local.color,
        open: local.open,
        responsive: local.responsive,
        class: local.class,
      })}
      data-tip={typeof local.content === "string" ? local.content : undefined}
      {...rest}
    >
      {local.children}
    </div>
  );
}

const tooltipContentVariants = tv({
  base: "tooltip-content",
});

export type TooltipContentProps = Omit<ComponentProps<"div">, "color">;

function TooltipContent(props: TooltipContentProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={tooltipContentVariants({ class: local.class })} {...rest} />;
}

export type TooltipTriggerProps = ComponentProps<"div">;

function TooltipTrigger(props: TooltipTriggerProps) {
  return <div {...props} />;
}

const TooltipComponent = Object.assign(Tooltip, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
});

export { TooltipComponent as Tooltip };
