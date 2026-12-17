import { splitProps, type ComponentProps } from "solid-js";
import { tv } from "tailwind-variants";

const listVariants = tv({
  slots: {
    root: "list bg-base-100 rounded-box shadow-md",
    row: "list-row",
    colGrow: "list-col-grow",
    colWrap: "list-col-wrap",
    label: "p-4 pb-2 text-xs opacity-60 tracking-wide",
  },
});

export type ListProps = Omit<ComponentProps<"ul">, "color">;

function List(props: ListProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <ul class={listVariants().root({ class: local.class })} {...rest} />;
}

export type ListRowProps = Omit<ComponentProps<"li">, "color">;

function ListRow(props: ListRowProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <li class={listVariants().row({ class: local.class })} {...rest} />;
}

export type ListColGrowProps = Omit<ComponentProps<"div">, "color">;

function ListColGrow(props: ListColGrowProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={listVariants().colGrow({ class: local.class })} {...rest} />;
}

export type ListColWrapProps = Omit<ComponentProps<"div">, "color">;

function ListColWrap(props: ListColWrapProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={listVariants().colWrap({ class: local.class })} {...rest} />;
}

export type ListLabelProps = Omit<ComponentProps<"li">, "color">;

function ListLabel(props: ListLabelProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <li class={listVariants().label({ class: local.class })} {...rest} />;
}

const ListComponent = Object.assign(List, {
  Row: ListRow,
  ColGrow: ListColGrow,
  ColWrap: ListColWrap,
  Label: ListLabel,
});

export { ListComponent as List };
