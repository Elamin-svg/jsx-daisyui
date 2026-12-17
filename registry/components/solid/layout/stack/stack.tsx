import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const stackVariants = tv({
  base: "stack",
  variants: {
    align: {
      top: "stack-top",
      bottom: "stack-bottom",
      start: "stack-start",
      end: "stack-end",
    },
  },
  defaultVariants: {
    align: "bottom",
  },
});

type StackVariants = VariantProps<typeof stackVariants>;

export type StackProps = Omit<ComponentProps<"div">, "color"> & StackVariants;

function Stack(props: StackProps) {
  const [local, rest] = splitProps(props, ["align", "class"]);
  return (
    <div
      class={stackVariants({ align: local.align, class: local.class })}
      {...rest}
    />
  );
}

export default Stack;
