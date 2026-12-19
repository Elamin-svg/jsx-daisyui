import {
  createContext,
  createSignal,
  mergeProps,
  splitProps,
  useContext,
  type ComponentProps,
} from "solid-js";
import { tv } from "tailwind-variants";

export function useDrawer(defaultOpen = false) {
  const [open, setOpen] = createSignal(defaultOpen);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);
  const openDrawer = () => setOpen(true);

  return {
    open,
    setOpen,
    toggle,
    close,
    openDrawer,
  };
}

const drawerVariants = tv({
  base: "drawer",
  variants: {
    end: {
      true: "drawer-end",
    },
  },
});

type DrawerContextValue = {
  open: () => boolean;
  close: () => void;
  toggle: () => void;
  openDrawer: () => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext() {
  const ctx = useContext(DrawerContext);
  if (!ctx) {
    throw new Error("Drawer components must be used inside Drawer");
  }
  return ctx;
}

export type DrawerProps = ComponentProps<"div"> & {
  open?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  onToggle?: () => void;
  end?: boolean;
};

function DrawerRoot(props: DrawerProps) {
  const merged = mergeProps({ open: false }, props);
  const [local, rest] = splitProps(merged, [
    "children",
    "open",
    "onClose",
    "onOpen",
    "onToggle",
    "end",
    "class",
  ]);

  return (
    <DrawerContext.Provider
      value={{
        open: () => local.open,
        close: () => local.onClose?.(),
        openDrawer: () => local.onOpen?.(),
        toggle: () => local.onToggle?.(),
      }}
    >
      <div
        class={drawerVariants({
          end: local.end,
          class: local.class,
        })}
        {...rest}
      >
        <input
          type="checkbox"
          class="drawer-toggle"
          checked={local.open}
          readOnly
          tabIndex={-1}
          aria-hidden="true"
        />
        {local.children}
      </div>
    </DrawerContext.Provider>
  );
}

function DrawerContent(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <div
      class={`drawer-content ${local.class ?? ""}`.trim()}
      {...rest}
    />
  );
}

function DrawerSide(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  const { close } = useDrawerContext();

  return (
    <div class={`drawer-side ${local.class ?? ""}`.trim()} {...rest}>
      <label
        aria-label="close drawer"
        class="drawer-overlay"
        onClick={close}
      />
      {local.children}
    </div>
  );
}

function DrawerClose(props: ComponentProps<"button">) {
  const [local, rest] = splitProps(props, ["onClick"]);
  const { close } = useDrawerContext();

  return (
    <button
      type="button"
      onClick={(e) => {
        close();
        if (typeof local.onClick === "function") local.onClick(e);
      }}
      {...rest}
    />
  );
}

export const Drawer = Object.assign(DrawerRoot, {
  Content: DrawerContent,
  Side: DrawerSide,
  Close: DrawerClose,
});
