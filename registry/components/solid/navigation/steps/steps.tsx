import { children, createEffect, mergeProps, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const stepsVariants = tv({
  slots: {
    root: "steps",
    item: "step",
  },
  variants: {
    direction: {
      horizontal: { root: "steps-horizontal" },
      vertical: { root: "steps-vertical" },
    },
  },
});

type StepsVariantProps = VariantProps<typeof stepsVariants>;

export type StepsProps = ComponentProps<"ul"> &
  StepsVariantProps & {
    /** Steps up to and including this index (from 0) are marked done. */
    activeStep?: number;
  };

export type StepsItemProps = ComponentProps<"li">;

function Steps(props: StepsProps) {
  const merged = mergeProps({ activeStep: 0 }, props);
  const [local, rest] = splitProps(merged, ["direction", "activeStep", "class", "children"]);
  const items = children(() => local.children);

  // Mark each child element as a step, and the ones up to activeStep as done.
  createEffect(() => {
    items.toArray().forEach((el, index) => {
      if (!(el instanceof HTMLElement)) return;
      el.classList.add("step");
      el.classList.toggle("step-primary", index <= local.activeStep);
    });
  });

  return (
    <ul class={stepsVariants({ direction: local.direction }).root({ class: local.class })} {...rest}>
      {items()}
    </ul>
  );
}

function StepsItem(props: StepsItemProps) {
  return <li {...props} />;
}

const StepsComponent = Object.assign(Steps, {
  Item: StepsItem,
});

export { StepsComponent as Steps };
