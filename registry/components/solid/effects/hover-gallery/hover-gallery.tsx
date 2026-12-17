import { For, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const hoverGalleryVariants = tv({
  base: "hover-gallery",
  variants: {
    maxWidth: {
      "max-w-40": "max-w-40",
      "max-w-48": "max-w-48",
      "max-w-60": "max-w-60",
      "max-w-72": "max-w-72",
      "max-w-80": "max-w-80",
      "max-w-96": "max-w-96",
    },
  },
  defaultVariants: {
    maxWidth: "max-w-60",
  },
});

type HoverGalleryVariants = VariantProps<typeof hoverGalleryVariants>;

export type HoverGalleryProps = Omit<ComponentProps<"figure">, "color" | "children"> &
  HoverGalleryVariants & {
    images: { src: string; alt?: string }[];
  };

function HoverGallery(props: HoverGalleryProps) {
  const [local, rest] = splitProps(props, ["images", "maxWidth", "class"]);
  return (
    <figure class={hoverGalleryVariants({ maxWidth: local.maxWidth, class: local.class })} {...rest}>
      <For each={local.images}>{(img) => <img src={img.src} alt={img.alt ?? ""} />}</For>
    </figure>
  );
}

export default HoverGallery;
