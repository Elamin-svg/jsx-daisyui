import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const skeletonVariants = tv({
  base: "skeleton",
  variants: {
    variant: {
      default: "skeleton",
      text: "skeleton skeleton-text",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type SkeletonVariants = VariantProps<typeof skeletonVariants>;

export type SkeletonProps = Omit<ComponentProps<"div">, "color"> & SkeletonVariants;

function Skeleton(props: SkeletonProps) {
  const [local, rest] = splitProps(props, ["variant", "class"]);
  return <div class={skeletonVariants({ variant: local.variant, class: local.class })} {...rest} />;
}

export default Skeleton;
