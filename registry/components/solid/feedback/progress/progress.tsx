import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const progressVariants = tv({
  base: "progress",
  variants: {
    color: {
      neutral: "progress-neutral",
      primary: "progress-primary",
      secondary: "progress-secondary",
      accent: "progress-accent",
      info: "progress-info",
      success: "progress-success",
      warning: "progress-warning",
      error: "progress-error",
    },
  },
});

type ProgressVariants = VariantProps<typeof progressVariants>;

export type ProgressProps = Omit<ComponentProps<"progress">, "color"> & ProgressVariants;

function Progress(props: ProgressProps) {
  const [local, rest] = splitProps(props, ["color", "class"]);
  return <progress class={progressVariants({ color: local.color, class: local.class })} {...rest} />;
}

export default Progress;
