import { Show, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const timelineVariants = tv({
  slots: {
    root: "timeline",
    item: "",
    start: "timeline-start",
    middle: "timeline-middle",
    end: "timeline-end",
  },
  variants: {
    direction: {
      horizontal: { root: "timeline-horizontal" },
      vertical: { root: "timeline-vertical" },
    },
    snapIcon: {
      true: { root: "timeline-snap-icon" },
    },
    compact: {
      true: { root: "timeline-compact" },
    },
    box: {
      true: { start: "timeline-box", end: "timeline-box" },
    },
  },
});

type TimelineVariants = VariantProps<typeof timelineVariants>;

export type TimelineProps = Omit<ComponentProps<"ul">, "color"> &
  Pick<TimelineVariants, "direction" | "snapIcon" | "compact">;

function Timeline(props: TimelineProps) {
  const [local, rest] = splitProps(props, ["direction", "snapIcon", "compact", "class"]);
  return (
    <ul
      class={timelineVariants({
        direction: local.direction,
        snapIcon: local.snapIcon,
        compact: local.compact,
      }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type TimelineItemProps = Omit<ComponentProps<"li">, "color"> & {
  /** The first item has no line before it. */
  first?: boolean;
  /** The last item has no line after it. */
  last?: boolean;
  /** Classes for the connecting lines, e.g. "bg-primary". */
  lineColor?: string;
};

function TimelineItem(props: TimelineItemProps) {
  const [local, rest] = splitProps(props, ["first", "last", "lineColor", "class", "children"]);
  return (
    <li class={timelineVariants().item({ class: local.class })} {...rest}>
      <Show when={!local.first}>
        <hr class={local.lineColor} />
      </Show>
      {local.children}
      <Show when={!local.last}>
        <hr class={local.lineColor} />
      </Show>
    </li>
  );
}

export type TimelineStartProps = Omit<ComponentProps<"span">, "color"> & { box?: boolean };

function TimelineStart(props: TimelineStartProps) {
  const [local, rest] = splitProps(props, ["box", "class"]);
  return <span class={timelineVariants({ box: local.box }).start({ class: local.class })} {...rest} />;
}

export type TimelineMiddleProps = Omit<ComponentProps<"span">, "color">;

function TimelineMiddle(props: TimelineMiddleProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <span class={timelineVariants().middle({ class: local.class })} {...rest} />;
}

export type TimelineEndProps = Omit<ComponentProps<"span">, "color"> & { box?: boolean };

function TimelineEnd(props: TimelineEndProps) {
  const [local, rest] = splitProps(props, ["box", "class"]);
  return <span class={timelineVariants({ box: local.box }).end({ class: local.class })} {...rest} />;
}

const TimelineComponent = Object.assign(Timeline, {
  Item: TimelineItem,
  Start: TimelineStart,
  Middle: TimelineMiddle,
  End: TimelineEnd,
});

export { TimelineComponent as Timeline };
