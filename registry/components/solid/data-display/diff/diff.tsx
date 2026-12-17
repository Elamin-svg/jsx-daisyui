import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const diffVariants = tv({
  slots: {
    root: "diff",
    item1: "diff-item-1",
    item2: "diff-item-2",
    resizer: "diff-resizer",
  },
  variants: {
    aspect: {
      "16/9": { root: "aspect-16/9" },
      "4/3": { root: "aspect-4/3" },
      "1/1": { root: "aspect-square" },
    },
    rounded: {
      true: { root: "rounded-field" },
    },
  },
  defaultVariants: {
    aspect: "16/9",
    rounded: true,
  },
});

type DiffVariants = VariantProps<typeof diffVariants>;

export type DiffProps = Omit<ComponentProps<"figure">, "color"> & DiffVariants;

function Diff(props: DiffProps) {
  const [local, rest] = splitProps(props, ["aspect", "rounded", "class"]);
  return (
    <figure
      tabIndex={0}
      class={diffVariants({ aspect: local.aspect, rounded: local.rounded }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type DiffItem1Props = Omit<ComponentProps<"div">, "color">;

function DiffItem1(props: DiffItem1Props) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div role="img" tabIndex={0} class={diffVariants().item1({ class: local.class })} {...rest} />;
}

export type DiffItem2Props = Omit<ComponentProps<"div">, "color">;

function DiffItem2(props: DiffItem2Props) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div role="img" class={diffVariants().item2({ class: local.class })} {...rest} />;
}

export type DiffResizerProps = Omit<ComponentProps<"div">, "color" | "children">;

function DiffResizer(props: DiffResizerProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={diffVariants().resizer({ class: local.class })} {...rest} />;
}

const DiffComponent = Object.assign(Diff, {
  Item1: DiffItem1,
  Item2: DiffItem2,
  Resizer: DiffResizer,
});

export { DiffComponent as Diff };
