import { For, mergeProps, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const carouselVariants = tv({
  slots: {
    root: "carousel",
    item: "carousel-item",
    indicators: "flex justify-center w-full py-2 gap-2",
  },
  variants: {
    snap: {
      start: { root: "carousel-start" },
      center: { root: "carousel-center" },
      end: { root: "carousel-end" },
    },
    direction: {
      horizontal: { root: "carousel-horizontal" },
      vertical: { root: "carousel-vertical" },
    },
    full: {
      true: { item: "w-full" },
    },
  },
  defaultVariants: {
    snap: "start",
  },
});

type CarouselVariants = VariantProps<typeof carouselVariants>;

export type CarouselProps = Omit<ComponentProps<"div">, "color"> &
  Pick<CarouselVariants, "snap" | "direction">;

function Carousel(props: CarouselProps) {
  const [local, rest] = splitProps(props, ["snap", "direction", "class"]);
  return (
    <div
      class={carouselVariants({ snap: local.snap, direction: local.direction }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type CarouselItemProps = Omit<ComponentProps<"div">, "color"> & Pick<CarouselVariants, "full">;

function CarouselItem(props: CarouselItemProps) {
  const [local, rest] = splitProps(props, ["full", "class"]);
  return <div class={carouselVariants({ full: local.full }).item({ class: local.class })} {...rest} />;
}

export type CarouselIndicatorsProps = {
  count: number;
  /** Item ids are `${prefix}1`, `${prefix}2`, ... */
  prefix?: string;
  class?: string;
  ref?: HTMLDivElement | ((el: HTMLDivElement) => void);
};

function CarouselIndicators(props: CarouselIndicatorsProps) {
  const merged = mergeProps({ prefix: "item" }, props);
  return (
    <div ref={merged.ref} class={carouselVariants().indicators({ class: merged.class })}>
      <For each={Array.from({ length: merged.count }, (_, i) => i + 1)}>
        {(n) => (
          <a href={`#${merged.prefix}${n}`} class="btn btn-xs">
            {n}
          </a>
        )}
      </For>
    </div>
  );
}

const CarouselComponent = Object.assign(Carousel, {
  Item: CarouselItem,
  Indicators: CarouselIndicators,
});

export { CarouselComponent as Carousel };
