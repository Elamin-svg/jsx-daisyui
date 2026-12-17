import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const fileInputVariants = tv({
  base: "file-input",
  variants: {
    color: {
      neutral: "file-input-neutral",
      primary: "file-input-primary",
      secondary: "file-input-secondary",
      accent: "file-input-accent",
      info: "file-input-info",
      success: "file-input-success",
      warning: "file-input-warning",
      error: "file-input-error",
    },
    variant: {
      ghost: "file-input-ghost",
    },
    size: {
      xs: "file-input-xs",
      sm: "file-input-sm",
      md: "file-input-md",
      lg: "file-input-lg",
      xl: "file-input-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type FileInputVariants = VariantProps<typeof fileInputVariants>;

export type FileInputProps = Omit<
  ComponentProps<"input">,
  "size" | "color" | "type"
> &
  FileInputVariants;

function FileInput(props: FileInputProps) {
  const [local, rest] = splitProps(props, ["class", "color", "variant", "size"]);
  return (
    <input
      type="file"
      class={fileInputVariants({
        color: local.color,
        variant: local.variant,
        size: local.size,
        class: local.class,
      })}
      {...rest}
    />
  );
}

export default FileInput;
