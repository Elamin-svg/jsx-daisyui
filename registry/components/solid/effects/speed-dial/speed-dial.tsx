import { Show, splitProps, type ComponentProps, type JSX } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const speedDialVariants = tv({
  slots: {
    root: "fab",
    trigger: "btn btn-circle btn-primary",
    flowerTrigger: "btn btn-circle btn-soft fab-main-action",
    action: "btn btn-circle",
  },
  variants: {
    variant: {
      default: { root: "fab" },
      flower: { root: "fab fab-flower" },
    },
    size: {
      sm: { trigger: "btn-sm", flowerTrigger: "btn-sm", action: "btn-sm" },
      md: { trigger: "btn-md", flowerTrigger: "btn-md", action: "btn-md" },
      lg: { trigger: "btn-lg", flowerTrigger: "btn-lg", action: "btn-lg" },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "lg",
  },
});

type SpeedDialVariants = VariantProps<typeof speedDialVariants>;

export type SpeedDialRootProps = ComponentProps<"div"> & SpeedDialVariants;

function SpeedDialRoot(props: SpeedDialRootProps) {
  const [local, rest] = splitProps(props, ["variant", "size", "class"]);
  return (
    <div
      class={speedDialVariants({ variant: local.variant, size: local.size }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type SpeedDialTriggerProps = ComponentProps<"div"> & {
  /** Shown in place of the trigger while the dial is open. */
  closeIcon?: JSX.Element;
  /** Shown in place of the trigger while open; clicking it runs the main action. */
  mainAction?: JSX.Element;
};

function SpeedDialTrigger(props: SpeedDialTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children", "closeIcon", "mainAction"]);
  return (
    <div tabIndex={0} role="button" class={speedDialVariants().trigger({ class: local.class })} {...rest}>
      {local.children}
      <Show when={local.closeIcon}>
        <span class="fab-close">{local.closeIcon}</span>
      </Show>
      <Show when={local.mainAction}>
        <span class="fab-main-action">{local.mainAction}</span>
      </Show>
    </div>
  );
}

export type SpeedDialMainTriggerProps = ComponentProps<"button"> & {
  closeIcon?: JSX.Element;
};

function SpeedDialMainTrigger(props: SpeedDialMainTriggerProps) {
  const [local, rest] = splitProps(props, ["class", "children", "closeIcon"]);
  return (
    <button class={speedDialVariants().flowerTrigger({ class: local.class })} {...rest}>
      {local.children}
      <Show when={local.closeIcon}>
        <span class="fab-close">{local.closeIcon}</span>
      </Show>
    </button>
  );
}

export type SpeedDialActionProps = ComponentProps<"button"> & {
  /** Text shown next to the action button. */
  label?: string;
};

function SpeedDialAction(props: SpeedDialActionProps) {
  const [local, rest] = splitProps(props, ["class", "label", "children"]);
  const button = () => (
    <button class={speedDialVariants().action({ class: local.class })} {...rest}>
      {local.children}
    </button>
  );
  return (
    <Show when={local.label} fallback={button()}>
      <div>
        {local.label} {button()}
      </div>
    </Show>
  );
}

const SpeedDial = Object.assign(SpeedDialRoot, {
  Trigger: SpeedDialTrigger,
  MainTrigger: SpeedDialMainTrigger,
  Action: SpeedDialAction,
});

export { SpeedDial };
