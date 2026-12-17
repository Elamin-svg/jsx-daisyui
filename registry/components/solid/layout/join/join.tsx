import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const joinVariants = tv({
  slots: {
    root: "join",
  },
  variants: {
    direction: {
      horizontal: { root: "join-horizontal" },
      vertical: { root: "join-vertical" },
    },
  },
});

type JoinVariants = VariantProps<typeof joinVariants>;

export type JoinProps = Omit<ComponentProps<"div">, "color"> & JoinVariants;

function Join(props: JoinProps) {
  const [local, rest] = splitProps(props, ["direction", "class"]);
  return (
    <div
      class={joinVariants({ direction: local.direction }).root({
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Join;
