import {
  children,
  createContext,
  createEffect,
  splitProps,
  useContext,
  type ComponentProps,
} from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const menu = tv({
  slots: {
    root: "menu",
    title: "menu-title",
  },
  variants: {
    size: {
      xs: { root: "menu-xs" },
      sm: { root: "menu-sm" },
      md: { root: "menu-md" },
      lg: { root: "menu-lg" },
      xl: { root: "menu-xl" },
    },
    direction: {
      vertical: { root: "menu-vertical" },
      horizontal: { root: "menu-horizontal" },
    },
  },
  defaultVariants: {
    size: "md",
    direction: "vertical",
  },
});

type MenuContextValue = {
  active: () => string | undefined;
};

const MenuContext = createContext<MenuContextValue>({ active: () => undefined });

export type MenuProps = ComponentProps<"ul"> &
  VariantProps<typeof menu> & {
    /** The value of the active Menu.Item. */
    active?: string;
  };

export type MenuItemProps = ComponentProps<"li"> & {
  disabled?: boolean;
  value?: string;
};

export type MenuTitleProps = ComponentProps<"li">;
export type SubMenuProps = ComponentProps<"ul">;

function Menu(props: MenuProps) {
  const [local, rest] = splitProps(props, ["size", "direction", "active", "class"]);
  return (
    <MenuContext.Provider value={{ active: () => local.active }}>
      <ul
        class={menu({ size: local.size, direction: local.direction }).root({ class: local.class })}
        {...rest}
      />
    </MenuContext.Provider>
  );
}

function MenuItem(props: MenuItemProps) {
  const [local, rest] = splitProps(props, ["disabled", "value", "class", "children"]);
  const ctx = useContext(MenuContext);
  const isActive = () => local.value !== undefined && ctx.active() === local.value;
  const content = children(() => local.children);

  // The first child (the link or button) carries the active state.
  createEffect(() => {
    const first = content.toArray()[0];
    if (first instanceof HTMLElement) first.classList.toggle("menu-active", isActive());
  });

  return (
    <li class={[local.disabled ? "menu-disabled" : "", local.class].filter(Boolean).join(" ") || undefined} {...rest}>
      {content()}
    </li>
  );
}

function MenuTitle(props: MenuTitleProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { title } = menu();
  return <li class={title({ class: local.class })} {...rest} />;
}

function SubMenu(props: SubMenuProps) {
  return <ul {...props} />;
}

const MenuComponent = Object.assign(Menu, {
  Item: MenuItem,
  Title: MenuTitle,
  SubMenu: SubMenu,
});

export { MenuComponent as Menu };
