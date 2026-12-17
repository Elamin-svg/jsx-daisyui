import { mergeProps, splitProps, Show, type ComponentProps, type JSX } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const dropdownVariants = tv({
  slots: {
    root: "dropdown",
    trigger: "btn",
    content:
      "dropdown-content border-base-200 border menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm",
    item: "",
  },
  variants: {
    position: {
      top: { root: "dropdown-top" },
      bottom: { root: "dropdown-bottom" },
      left: { root: "dropdown-left" },
      right: { root: "dropdown-right" },
    },
    align: {
      start: { root: "dropdown-start" },
      center: { root: "dropdown-center" },
      end: { root: "dropdown-end" },
    },
    hover: { true: { root: "dropdown-hover" } },
    open: { true: { root: "dropdown-open" } },
    close: { true: { root: "dropdown-close" } },
  },
});

type DropdownVariants = VariantProps<typeof dropdownVariants>;

export type DropdownProps = Omit<ComponentProps<"div">, "color"> &
  DropdownVariants;

function Dropdown(props: DropdownProps) {
  const [local, rest] = splitProps(props, [
    "position",
    "align",
    "hover",
    "open",
    "close",
    "class",
  ]);
  return (
    <div
      class={dropdownVariants({
        position: local.position,
        align: local.align,
        hover: local.hover,
        open: local.open,
        close: local.close,
      }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type DropdownTriggerProps = Omit<ComponentProps<"button">, "color">;

function DropdownTrigger(props: DropdownTriggerProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { trigger } = dropdownVariants();
  return <button class={trigger({ class: local.class })} {...rest} />;
}

export type DropdownContentProps = Omit<ComponentProps<"ul">, "color">;

function DropdownContent(props: DropdownContentProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { content } = dropdownVariants();
  return <ul tabIndex={0} class={content({ class: local.class })} {...rest} />;
}

type Anchor = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
  anchor?: true;
};

type NoAnchor = Pick<Anchor, "children"> & {
  anchor?: false;
};

export type DropdownItemProps = (Anchor | NoAnchor) & {
  class?: string;
};

function DropdownItem(props: DropdownItemProps) {
  const merged = mergeProps({ anchor: true }, props);
  const [local, rest] = splitProps(merged, ["anchor", "class", "children"]);
  const { item } = dropdownVariants();
  return (
    <li role="menuitem" class={item({ class: local.class })}>
      <Show when={local.anchor} fallback={local.children}>
        <a {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {local.children}
        </a>
      </Show>
    </li>
  );
}

const DropdownComponent = Object.assign(Dropdown, {
  Trigger: DropdownTrigger,
  Content: DropdownContent,
  Item: DropdownItem,
});

export { DropdownComponent as Dropdown };
