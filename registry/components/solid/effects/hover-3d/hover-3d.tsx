import { For, mergeProps, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const hover3dVariants = tv({
  base: "hover-3d",
  variants: {
    zones: {
      4: "",
      6: "",
      8: "",
      10: "",
      12: "",
    },
  },
  defaultVariants: {
    zones: 8,
  },
});

type Hover3DVariants = VariantProps<typeof hover3dVariants>;

export type Hover3DProps = Omit<ComponentProps<"div">, "color"> & Hover3DVariants;

function Hover3D(props: Hover3DProps) {
  const merged = mergeProps({ zones: 8 as const }, props);
  const [local, rest] = splitProps(merged, ["zones", "class", "children"]);
  return (
    <div class={hover3dVariants({ zones: local.zones, class: local.class })} {...rest}>
      {local.children}
      {/* daisyUI tracks the pointer with these empty hover zones. */}
      <For each={Array.from({ length: Number(local.zones) })}>{() => <div />}</For>
    </div>
  );
}

export default Hover3D;
