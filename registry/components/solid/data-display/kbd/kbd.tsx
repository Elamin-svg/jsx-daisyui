import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const kbdVariants = tv({
  base: "kbd",
  variants: {
    size: {
      xs: "kbd-xs",
      sm: "kbd-sm",
      md: "kbd-md",
      lg: "kbd-lg",
      xl: "kbd-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type KbdVariants = VariantProps<typeof kbdVariants>;

export type KbdProps = Omit<ComponentProps<"kbd">, "color"> & KbdVariants;

function Kbd(props: KbdProps) {
  const [local, rest] = splitProps(props, ["size", "class"]);
  return <kbd class={kbdVariants({ size: local.size, class: local.class })} {...rest} />;
}

export default Kbd;
