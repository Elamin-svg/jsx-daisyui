import { splitProps, type ComponentProps } from "solid-js";
import { tv } from "tailwind-variants";

const breadcrumbsVariants = tv({
  slots: {
    root: "breadcrumbs",
    item: "",
    list: "",
  },
});

export type BreadcrumbsProps = ComponentProps<"div">;

function BreadcrumbsRoot(props: BreadcrumbsProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { root } = breadcrumbsVariants();
  return <div class={root({ class: local.class })} {...rest} />;
}

export type BreadcrumbsItemProps = ComponentProps<"li">;

function BreadcrumbsItem(props: BreadcrumbsItemProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { item } = breadcrumbsVariants();
  return <li class={item({ class: local.class })} {...rest} />;
}

export type BreadcrumbsListProps = ComponentProps<"ul">;

function BreadcrumbsList(props: BreadcrumbsListProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { list } = breadcrumbsVariants();
  return <ul class={list({ class: local.class })} {...rest} />;
}

const BreadcrumbsComponent = Object.assign(BreadcrumbsRoot, {
  Item: BreadcrumbsItem,
  List: BreadcrumbsList,
});

export { BreadcrumbsComponent as Breadcrumbs };
