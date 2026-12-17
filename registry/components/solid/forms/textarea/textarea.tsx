import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const textareaVariants = tv({
  base: "textarea",
  variants: {
    color: {
      neutral: "textarea-neutral",
      primary: "textarea-primary",
      secondary: "textarea-secondary",
      accent: "textarea-accent",
      info: "textarea-info",
      success: "textarea-success",
      warning: "textarea-warning",
      error: "textarea-error",
    },
    size: {
      xs: "textarea-xs",
      sm: "textarea-sm",
      md: "textarea-md",
      lg: "textarea-lg",
      xl: "textarea-xl",
    },
    variant: {
      filled: "",
      ghost: "textarea-ghost",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "filled",
  },
});

type TextareaVariants = VariantProps<typeof textareaVariants>;

export type TextareaProps = Omit<ComponentProps<"textarea">, "size"> &
  TextareaVariants;

function Textarea(props: TextareaProps) {
  const [local, rest] = splitProps(props, ["color", "size", "variant", "class"]);
  return (
    <textarea
      class={textareaVariants({
        color: local.color,
        size: local.size,
        variant: local.variant,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default Textarea;
