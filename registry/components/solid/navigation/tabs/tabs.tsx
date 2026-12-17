import {
  createContext,
  createSignal,
  mergeProps,
  splitProps,
  useContext,
  Show,
  type ComponentProps,
} from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const tabs = tv({
  slots: {
    root: "flex flex-col gap-2",
    list: "tabs inline-flex items-center",
    trigger: "tab transition-all",
    content: "",
  },
  variants: {
    variant: {
      default: { list: "" },
      border: { list: "tabs-border" },
      lift: { list: "tabs-lift" },
      box: { list: "tabs-box" },
    },
    size: {
      xs: { list: "tabs-xs" },
      sm: { list: "tabs-sm" },
      md: { list: "tabs-md" },
      lg: { list: "tabs-lg" },
      xl: { list: "tabs-xl" },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

type TabsVariantProps = VariantProps<typeof tabs>;

type TabsContextValue = {
  value: () => string;
  onValueChange: (value: string) => void;
  variant: () => TabsVariantProps["variant"];
  size: () => TabsVariantProps["size"];
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs must be used within Tabs");
  return ctx;
}

export type TabsProps = ComponentProps<"div"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariantProps["variant"];
  size?: TabsVariantProps["size"];
};

export type TabsListProps = ComponentProps<"div"> & {
  variant?: TabsVariantProps["variant"];
  size?: TabsVariantProps["size"];
};

export type TabsTriggerProps = Omit<ComponentProps<"button">, "value"> & {
  value: string;
};

export type TabsContentProps = ComponentProps<"div"> & {
  value: string;
};

function Tabs(props: TabsProps) {
  const merged = mergeProps({ variant: "default" as const, size: "md" as const }, props);
  const [local, rest] = splitProps(merged, [
    "value",
    "defaultValue",
    "onValueChange",
    "variant",
    "size",
    "class",
  ]);
  const [internal, setInternal] = createSignal(local.defaultValue ?? "");
  const value = () => (local.value !== undefined ? local.value : internal());

  const setValue = (next: string) => {
    if (local.value === undefined) setInternal(next);
    local.onValueChange?.(next);
  };

  return (
    <TabsContext.Provider
      value={{
        value,
        onValueChange: setValue,
        variant: () => local.variant,
        size: () => local.size,
      }}
    >
      <div
        class={tabs({ variant: local.variant, size: local.size }).root({ class: local.class })}
        {...rest}
      />
    </TabsContext.Provider>
  );
}

function TabsList(props: TabsListProps) {
  const [local, rest] = splitProps(props, ["class", "variant", "size"]);
  const ctx = useTabs();

  return (
    <div
      role="tablist"
      data-slot="tabs-list"
      class={tabs({
        variant: local.variant ?? ctx.variant(),
        size: local.size ?? ctx.size(),
      }).list({ class: local.class })}
      {...rest}
    />
  );
}

function TabsTrigger(props: TabsTriggerProps) {
  const [local, rest] = splitProps(props, ["value", "class"]);
  const ctx = useTabs();
  const isActive = () => ctx.value() === local.value;
  const { trigger } = tabs();

  return (
    <button
      role="tab"
      type="button"
      aria-selected={isActive()}
      data-slot="tabs-trigger"
      data-state={isActive() ? "active" : "inactive"}
      class={trigger({ class: [isActive() ? "tab-active" : "", local.class].filter(Boolean).join(" ") })}
      onClick={() => ctx.onValueChange(local.value)}
      {...rest}
    />
  );
}

function TabsContent(props: TabsContentProps) {
  const [local, rest] = splitProps(props, ["value", "class"]);
  const ctx = useTabs();
  const { content } = tabs();

  return (
    <Show when={ctx.value() === local.value}>
      <div role="tabpanel" data-slot="tabs-content" class={content({ class: local.class })} {...rest} />
    </Show>
  );
}

const TabsComponent = Object.assign(Tabs, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});

export { TabsComponent as Tabs };
