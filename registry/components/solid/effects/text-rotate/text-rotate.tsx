import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const textRotateVariants = tv({
  base: "text-rotate!",
  variants: {
    centered: {
      true: "justify-items-center",
    },
    duration: {
      75: "duration-75",
      100: "duration-100",
      150: "duration-150",
      200: "duration-200",
      300: "duration-300",
      500: "duration-500",
      700: "duration-700",
      1000: "duration-1000",
    },
  },
  defaultVariants: {
    centered: false,
  },
});

type TextRotateVariants = VariantProps<typeof textRotateVariants>;

export type TextRotateProps = Omit<ComponentProps<"span">, "color"> & TextRotateVariants;

function TextRotate(props: TextRotateProps) {
  const [local, rest] = splitProps(props, ["centered", "duration", "class"]);
  return (
    <span
      class={textRotateVariants({ centered: local.centered, duration: local.duration, class: local.class })}
      {...rest}
    />
  );
}

export type TextRotateItemProps = Omit<ComponentProps<"span">, "color">;

function TextRotateItem(props: TextRotateItemProps) {
  return <span {...props} />;
}

export type TextRotateListProps = Omit<ComponentProps<"span">, "color">;

function TextRotateList(props: TextRotateListProps) {
  return <span {...props} />;
}

const TextRotateComponent = Object.assign(TextRotate, {
  Item: TextRotateItem,
  List: TextRotateList,
});

export { TextRotateComponent as TextRotate };
