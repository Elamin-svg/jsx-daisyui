import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const tableVariants = tv({
  slots: {
    wrapper: "overflow-x-auto",
    root: "table",
  },
  variants: {
    size: {
      xs: { root: "table-xs" },
      sm: { root: "table-sm" },
      md: { root: "table-md" },
      lg: { root: "table-lg" },
      xl: { root: "table-xl" },
    },
    zebra: { true: { root: "table-zebra" } },
    pinRows: { true: { root: "table-pin-rows" } },
    pinCols: { true: { root: "table-pin-cols" } },
    bordered: {
      true: { wrapper: "rounded-box border border-base-content/5 bg-base-100" },
    },
  },
  defaultVariants: {
    size: "md",
    bordered: false,
  },
});

type TableVariants = VariantProps<typeof tableVariants>;

export type TableProps = Omit<ComponentProps<"table">, "color"> &
  TableVariants & {
    wrapperClass?: string;
  };

function Table(props: TableProps) {
  const [local, rest] = splitProps(props, [
    "size",
    "zebra",
    "pinRows",
    "pinCols",
    "bordered",
    "wrapperClass",
    "class",
  ]);
  const slots = () =>
    tableVariants({
      size: local.size,
      zebra: local.zebra,
      pinRows: local.pinRows,
      pinCols: local.pinCols,
      bordered: local.bordered,
    });
  return (
    <div class={slots().wrapper({ class: local.wrapperClass })}>
      <table class={slots().root({ class: local.class })} {...rest} />
    </div>
  );
}

export default Table;
