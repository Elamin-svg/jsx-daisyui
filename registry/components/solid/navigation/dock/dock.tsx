import {
  createContext,
  createSignal,
  splitProps,
  useContext,
  type ComponentProps,
  type JSX,
} from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const dock = tv({
  slots: {
    root: "dock",
    item: "",
  },
  variants: {
    size: {
      xs: { root: "dock-xs" },
      sm: { root: "dock-sm" },
      md: { root: "dock-md" },
      lg: { root: "dock-lg" },
      xl: { root: "dock-xl" },
    },
    active: {
      true: { item: "dock-active" },
    },
  },
});

const dockLabelVariants = tv({
  base: "dock-label",
});

type DockVariantProps = VariantProps<typeof dock>;

type DockContextValue = {
  value: () => string | undefined;
  onValueChange: (value: string) => void;
};

const DockContext = createContext<DockContextValue | null>(null);

function useDockContext() {
  const ctx = useContext(DockContext);
  if (!ctx) {
    throw new Error("Dock components must be used within Dock");
  }
  return ctx;
}

export type DockProps = ComponentProps<"div"> &
  DockVariantProps & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
  };

export type DockItemProps = ComponentProps<"div"> & {
  value: string;
};

export type DockItemLabelProps = ComponentProps<"div">;

function Dock(props: DockProps) {
  const [local, rest] = splitProps(props, [
    "size",
    "class",
    "value",
    "defaultValue",
    "onValueChange",
  ]);
  const [internal, setInternal] = createSignal(local.defaultValue);
  const value = () => (local.value !== undefined ? local.value : internal());

  const handleChange = (next: string) => {
    if (local.value === undefined) setInternal(next);
    local.onValueChange?.(next);
  };

  return (
    <DockContext.Provider value={{ value, onValueChange: handleChange }}>
      <div role="tablist" class={dock({ size: local.size }).root({ class: local.class })} {...rest} />
    </DockContext.Provider>
  );
}

function callHandler<T, E extends Event>(
  handler: JSX.EventHandlerUnion<T, E> | undefined,
  event: E & { currentTarget: T; target: Element },
) {
  if (typeof handler === "function") handler(event);
  else if (Array.isArray(handler)) handler[0](handler[1], event);
}

function DockItem(props: DockItemProps) {
  const [local, rest] = splitProps(props, ["class", "value", "onClick"]);
  const ctx = useDockContext();
  const isActive = () => ctx.value() === local.value;

  return (
    <div
      role="tab"
      aria-selected={isActive()}
      data-state={isActive() ? "active" : "inactive"}
      class={dock({ active: isActive() }).item({ class: local.class })}
      onClick={(event) => {
        ctx.onValueChange(local.value);
        callHandler(local.onClick, event);
      }}
      {...rest}
    />
  );
}

function DockItemLabel(props: DockItemLabelProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={dockLabelVariants({ class: local.class })} {...rest} />;
}

const DockComponent = Object.assign(Dock, {
  Item: DockItem,
  ItemLabel: DockItemLabel,
});

export { DockComponent as Dock };
