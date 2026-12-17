import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const statVariants = tv({
  slots: {
    root: "stats shadow",
    item: "stat",
    title: "stat-title",
    value: "stat-value",
    desc: "stat-desc",
    figure: "stat-figure",
    actions: "stat-actions",
  },
  variants: {
    direction: {
      horizontal: { root: "stats-horizontal" },
      vertical: { root: "stats-vertical" },
      responsive: { root: "stats-vertical lg:stats-horizontal" },
    },
    centered: {
      true: { item: "place-items-center" },
    },
  },
  defaultVariants: {
    direction: "horizontal",
  },
});

type StatVariants = VariantProps<typeof statVariants>;

export type StatProps = Omit<ComponentProps<"div">, "color"> & Pick<StatVariants, "direction">;

function Stat(props: StatProps) {
  const [local, rest] = splitProps(props, ["direction", "class"]);
  return <div class={statVariants({ direction: local.direction }).root({ class: local.class })} {...rest} />;
}

export type StatItemProps = Omit<ComponentProps<"div">, "color"> & Pick<StatVariants, "centered">;

function StatItem(props: StatItemProps) {
  const [local, rest] = splitProps(props, ["centered", "class"]);
  return <div class={statVariants({ centered: local.centered }).item({ class: local.class })} {...rest} />;
}

export type StatTitleProps = Omit<ComponentProps<"div">, "color">;

function StatTitle(props: StatTitleProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={statVariants().title({ class: local.class })} {...rest} />;
}

export type StatValueProps = Omit<ComponentProps<"div">, "color">;

function StatValue(props: StatValueProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={statVariants().value({ class: local.class })} {...rest} />;
}

export type StatDescProps = Omit<ComponentProps<"div">, "color">;

function StatDesc(props: StatDescProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={statVariants().desc({ class: local.class })} {...rest} />;
}

export type StatFigureProps = Omit<ComponentProps<"div">, "color">;

function StatFigure(props: StatFigureProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={statVariants().figure({ class: local.class })} {...rest} />;
}

export type StatActionsProps = Omit<ComponentProps<"div">, "color">;

function StatActions(props: StatActionsProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={statVariants().actions({ class: local.class })} {...rest} />;
}

const StatComponent = Object.assign(Stat, {
  Item: StatItem,
  Title: StatTitle,
  Value: StatValue,
  Desc: StatDesc,
  Figure: StatFigure,
  Actions: StatActions,
});

export { StatComponent as Stat };
