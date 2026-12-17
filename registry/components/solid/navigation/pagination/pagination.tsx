import {
  createContext,
  createSignal,
  mergeProps,
  splitProps,
  useContext,
  type ComponentProps,
} from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const paginationWrapperVariants = tv({
  base: "join",
});

const pagination = tv({
  slots: {
    item: "join-item btn",
  },
  variants: {
    size: {
      xs: { item: "btn-xs" },
      sm: { item: "btn-sm" },
      md: { item: "btn-md" },
      lg: { item: "btn-lg" },
      xl: { item: "btn-xl" },
    },
    active: {
      true: { item: "btn-active" },
    },
    disabled: {
      true: { item: "btn-disabled" },
    },
  },
});

type PaginationContextValue = {
  value: () => number;
  onValueChange: (value: number) => void;
};

const PaginationContext = createContext<PaginationContextValue | null>(null);

function usePagination() {
  const ctx = useContext(PaginationContext);
  if (!ctx) throw new Error("Pagination must be used within Pagination");
  return ctx;
}

export type PaginationProps = ComponentProps<"div"> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
};

export type PaginationItemProps = Omit<ComponentProps<"button">, "value"> & {
  value: number | string;
  disabled?: boolean;
  size?: VariantProps<typeof pagination>["size"];
};

function Pagination(props: PaginationProps) {
  const merged = mergeProps({ defaultValue: 1 }, props);
  const [local, rest] = splitProps(merged, ["value", "defaultValue", "onValueChange", "class"]);
  const [internal, setInternal] = createSignal(local.defaultValue);
  const value = () => (local.value !== undefined ? local.value : internal());

  const setValue = (next: number) => {
    if (local.value === undefined) setInternal(next);
    local.onValueChange?.(next);
  };

  return (
    <PaginationContext.Provider value={{ value, onValueChange: setValue }}>
      <div class={paginationWrapperVariants({ class: local.class })} {...rest} />
    </PaginationContext.Provider>
  );
}

function PaginationItem(props: PaginationItemProps) {
  const merged = mergeProps({ size: "md" as const }, props);
  const [local, rest] = splitProps(merged, ["value", "disabled", "size", "class"]);
  const ctx = usePagination();

  const numericValue = () => (typeof local.value === "string" ? NaN : local.value);
  const isActive = () => ctx.value() === numericValue();

  return (
    <button
      type="button"
      class={pagination({ size: local.size, active: isActive(), disabled: local.disabled }).item({
        class: local.class,
      })}
      disabled={local.disabled}
      data-active={isActive()}
      onClick={() => ctx.onValueChange(numericValue())}
      {...rest}
    >
      {local.value}
    </button>
  );
}

const PaginationComponent = Object.assign(Pagination, {
  Item: PaginationItem,
});

export { PaginationComponent as Pagination };
