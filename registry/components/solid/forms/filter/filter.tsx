import {
  createContext,
  mergeProps,
  splitProps,
  useContext,
  type ComponentProps,
} from "solid-js";
import { Dynamic } from "solid-js/web";
import { tv, type VariantProps } from "tailwind-variants";

const filterVariants = tv({
  slots: {
    root: "filter",
    item: "btn",
    reset: "btn btn-square",
  },
  variants: {
    color: {
      neutral: { item: "btn-neutral" },
      primary: { item: "btn-primary" },
      secondary: { item: "btn-secondary" },
      accent: { item: "btn-accent" },
      info: { item: "btn-info" },
      success: { item: "btn-success" },
      warning: { item: "btn-warning" },
      error: { item: "btn-error" },
      ghost: { item: "btn-ghost" },
      outline: { item: "btn-outline" },
    },
    size: {
      xs: { item: "btn-xs", reset: "btn-xs" },
      sm: { item: "btn-sm", reset: "btn-sm" },
      md: { item: "btn-md", reset: "btn-md" },
      lg: { item: "btn-lg", reset: "btn-lg" },
      xl: { item: "btn-xl", reset: "btn-xl" },
    },
    mode: {
      form: { reset: "" },
      radio: { reset: "filter-reset" },
    },
  },
  defaultVariants: {
    mode: "form",
  },
});

type FilterContextValue = {
  name: () => string | undefined;
  asForm: () => boolean;
};

const FilterContext = createContext<FilterContextValue>({
  name: () => undefined,
  asForm: () => true,
});

export type FilterProps = Omit<ComponentProps<"form">, "asForm"> & {
  asForm?: boolean;
  name?: string;
};

function Filter(props: FilterProps) {
  const merged = mergeProps({ asForm: true }, props);
  const [local, rest] = splitProps(merged, [
    "asForm",
    "name",
    "class",
    "children",
  ]);
  const { root } = filterVariants();

  return (
    <FilterContext.Provider
      value={{ name: () => local.name, asForm: () => local.asForm }}
    >
      <Dynamic
        component={local.asForm ? "form" : "div"}
        class={root({ class: local.class })}
        {...(rest as any)}
      >
        {local.children}
      </Dynamic>
    </FilterContext.Provider>
  );
}

export type FilterResetProps = Omit<
  ComponentProps<"input">,
  "type" | "size"
> & {
  mode?: "form" | "radio";
  size?: VariantProps<typeof filterVariants>["size"];
  label?: string;
};

function FilterReset(props: FilterResetProps) {
  const merged = mergeProps({ mode: "form" as const, label: "×" }, props);
  const [local, rest] = splitProps(merged, [
    "mode",
    "label",
    "class",
    "size",
    "name",
  ]);
  const ctx = useContext(FilterContext);
  const name = () => local.name ?? (local.mode === "radio" ? ctx.name() : undefined);

  return (
    <input
      type={local.mode === "radio" ? "radio" : "reset"}
      class={filterVariants({ mode: local.mode, size: local.size }).reset({
        class: local.class,
        size: local.size,
      })}
      value={local.mode === "radio" ? undefined : local.label}
      aria-label={local.mode === "radio" ? local.label : undefined}
      name={name()}
      autocomplete="off"
      {...rest}
    />
  );
}

type FilterItemVariants = VariantProps<typeof filterVariants>;

export type FilterItemProps = Omit<
  ComponentProps<"input">,
  "type" | "size" | "color"
> &
  FilterItemVariants & {
    type?: "radio" | "checkbox";
    label: string;
  };

function FilterItem(props: FilterItemProps) {
  const merged = mergeProps({ type: "radio" as const }, props);
  const [local, rest] = splitProps(merged, [
    "type",
    "label",
    "color",
    "size",
    "class",
    "name",
    "mode",
  ]);
  const ctx = useContext(FilterContext);
  const name = () => local.name ?? ctx.name();

  return (
    <input
      type={local.type}
      name={name()}
      aria-label={local.label}
      autocomplete="off"
      class={filterVariants({ color: local.color, size: local.size }).item({
        class: local.class,
      })}
      {...rest}
    />
  );
}

const FilterComponent = Object.assign(Filter, {
  Reset: FilterReset,
  Item: FilterItem,
});

export { FilterComponent as Filter };
