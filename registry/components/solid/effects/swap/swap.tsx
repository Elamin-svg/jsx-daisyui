import { createSignal, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const swapVariants = tv({
  slots: {
    root: "swap",
    on: "swap-on",
    off: "swap-off",
    indeterminate: "swap-indeterminate",
  },
  variants: {
    effect: {
      rotate: { root: "swap-rotate" },
      flip: { root: "swap-flip" },
    },
    active: {
      true: { root: "swap-active" },
    },
  },
});

type SwapVariants = VariantProps<typeof swapVariants>;

export type SwapRootProps = Omit<ComponentProps<"label">, "onChange"> &
  SwapVariants & {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
  };

function SwapRoot(props: SwapRootProps) {
  const [local, rest] = splitProps(props, [
    "effect",
    "active",
    "checked",
    "defaultChecked",
    "onChange",
    "class",
    "children",
  ]);
  const [internal, setInternal] = createSignal(local.defaultChecked ?? false);
  const isControlled = () => local.checked !== undefined;
  const checked = () => (isControlled() ? !!local.checked : internal());
  const isActive = () => !!local.active || checked();

  const handleChange = (event: Event & { currentTarget: HTMLInputElement }) => {
    const next = event.currentTarget.checked;
    if (!isControlled()) setInternal(next);
    local.onChange?.(next);
  };

  return (
    <label
      class={swapVariants({ effect: local.effect, active: isActive() }).root({ class: local.class })}
      {...rest}
    >
      <input
        type="checkbox"
        class="hidden"
        checked={checked()}
        onChange={handleChange}
        autocomplete="off"
      />
      {local.children}
    </label>
  );
}

export type SwapOnProps = Omit<ComponentProps<"div">, "color">;

function SwapOn(props: SwapOnProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={swapVariants().on({ class: local.class })} {...rest} />;
}

export type SwapOffProps = Omit<ComponentProps<"div">, "color">;

function SwapOff(props: SwapOffProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={swapVariants().off({ class: local.class })} {...rest} />;
}

export type SwapIndeterminateProps = Omit<ComponentProps<"div">, "color">;

function SwapIndeterminate(props: SwapIndeterminateProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={swapVariants().indeterminate({ class: local.class })} {...rest} />;
}

const Swap = Object.assign(SwapRoot, {
  On: SwapOn,
  Off: SwapOff,
  Indeterminate: SwapIndeterminate,
});

export { Swap };
