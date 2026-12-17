import { splitProps, Show, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const inputVariants = tv({
  slots: {
    root: "input",
  },
  variants: {
    color: {
      neutral: { root: "input-neutral" },
      primary: { root: "input-primary" },
      secondary: { root: "input-secondary" },
      accent: { root: "input-accent" },
      info: { root: "input-info" },
      success: { root: "input-success" },
      warning: { root: "input-warning" },
      error: { root: "input-error" },
    },
    size: {
      xs: { root: "input-xs" },
      sm: { root: "input-sm" },
      md: { root: "input-md" },
      lg: { root: "input-lg" },
      xl: { root: "input-xl" },
    },
    ghost: {
      true: { root: "input-ghost" },
    },
    validator: {
      true: { root: "validator" },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type InputVariants = VariantProps<typeof inputVariants>;

export type InputProps = Omit<ComponentProps<"input">, "size"> &
  InputVariants & {
    validatorHint?: string;
  };

function Input(props: InputProps) {
  const [local, rest] = splitProps(props, [
    "color",
    "size",
    "ghost",
    "validator",
    "validatorHint",
    "class",
  ]);

  return (
    <>
      <input
        class={inputVariants({
          color: local.color,
          size: local.size,
          ghost: local.ghost,
          validator: local.validator,
        }).root({ class: local.class })}
        {...rest}
      />
      <Show when={local.validatorHint}>
        <p class="validator-hint">{local.validatorHint}</p>
      </Show>
    </>
  );
}

export { Input };
