import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const linkVariants = tv({
  base: "link",
  variants: {
    color: {
      neutral: "link-neutral",
      primary: "link-primary",
      secondary: "link-secondary",
      accent: "link-accent",
      info: "link-info",
      success: "link-success",
      warning: "link-warning",
      error: "link-error",
    },
    variant: {
      hover: "link-hover",
    },
  },
});

type LinkVariants = VariantProps<typeof linkVariants>;

export type LinkProps = Omit<ComponentProps<"a">, "color"> & LinkVariants;

function Link(props: LinkProps) {
  const [local, rest] = splitProps(props, ["color", "variant", "class"]);
  return (
    <a
      class={linkVariants({ color: local.color, variant: local.variant, class: local.class })}
      {...rest}
    />
  );
}

export default Link;
