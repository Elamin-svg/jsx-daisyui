import { splitProps, Show, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: "btn",
  variants: {
    color: {
      default: "",
      neutral: "btn-neutral",
      primary: "btn-primary",
      secondary: "btn-secondary",
      accent: "btn-accent",
      error: "btn-error",
      info: "btn-info",
      success: "btn-success",
      warning: "btn-warning",
    },
    variant: {
      default: "",
      ghost: "btn-ghost",
      link: "btn-link",
      outline: "btn-outline",
      dash: "btn-dash",
      soft: "btn-soft",
    },
    shape: {
      default: "",
      square: "btn-square",
      circle: "btn-circle",
    },
    size: {
      xs: "btn-xs",
      sm: "btn-sm",
      md: "btn-md",
      lg: "btn-lg",
      xl: "btn-xl",
    },
    wide: {
      true: " btn-wide",
    },
    block: {
      true: "btn-block",
    },
    loading: {
      true: "",
    },
    active: {
      true: "btn-active",
    },
    disabled: {
      true: "btn-disabled",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
    color: "default",
    shape: "default",
  },
});

type ButtonVariants = VariantProps<typeof buttonVariants>;

export type ButtonProps = Omit<
  ComponentProps<"button">,
  "color" | "size" | "disabled"
> &
  ButtonVariants;

function Button(props: ButtonProps) {
  const [local, rest] = splitProps(props, [
    "variant",
    "size",
    "loading",
    "wide",
    "block",
    "color",
    "shape",
    "active",
    "disabled",
    "children",
    "class",
  ]);

  return (
    <button
      class={buttonVariants({
        variant: local.variant,
        size: local.size,
        wide: local.wide,
        block: local.block,
        color: local.color,
        shape: local.shape,
        active: local.active,
        disabled: local.disabled,
        loading: local.loading,
        class: local.class,
      })}
      disabled={local.disabled}
      {...rest}
    >
      {local.children}
      <Show when={local.loading}>
        <span class="loading loading-spinner loading-xs ml-0.5" />
      </Show>
    </button>
  );
}

export default Button;
