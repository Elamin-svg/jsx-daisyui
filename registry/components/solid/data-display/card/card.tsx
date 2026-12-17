import { Show, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const cardVariants = tv({
  slots: {
    root: "card bg-base-100",
    body: "card-body",
    title: "card-title",
    actions: "card-actions",
    figure: "",
  },
  variants: {
    size: {
      xs: { root: "card-xs" },
      sm: { root: "card-sm" },
      md: { root: "card-md" },
      lg: { root: "card-lg" },
      xl: { root: "card-xl" },
    },
    variant: {
      shadow: { root: "shadow-sm" },
      border: { root: "card-border" },
      dash: { root: "card-dash" },
    },
    side: { true: { root: "card-side" } },
    imageFull: { true: { root: "image-full" } },
    centered: { true: { body: "items-center text-center" } },
    justify: {
      start: { actions: "justify-start" },
      center: { actions: "justify-center" },
      end: { actions: "justify-end" },
    },
  },
  defaultVariants: {
    size: "md",
    variant: "shadow",
    justify: "end",
  },
});

type CardVariants = VariantProps<typeof cardVariants>;

export type CardProps = Omit<ComponentProps<"div">, "color"> &
  Pick<CardVariants, "size" | "variant" | "side" | "imageFull">;

function Card(props: CardProps) {
  const [local, rest] = splitProps(props, ["size", "variant", "side", "imageFull", "class"]);
  return (
    <div
      class={cardVariants({
        size: local.size,
        variant: local.variant,
        side: local.side,
        imageFull: local.imageFull,
      }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type CardBodyProps = Omit<ComponentProps<"div">, "color"> & Pick<CardVariants, "centered">;

function CardBody(props: CardBodyProps) {
  const [local, rest] = splitProps(props, ["centered", "class"]);
  return <div class={cardVariants({ centered: local.centered }).body({ class: local.class })} {...rest} />;
}

export type CardTitleProps = Omit<ComponentProps<"h2">, "color">;

function CardTitle(props: CardTitleProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <h2 class={cardVariants().title({ class: local.class })} {...rest} />;
}

export type CardActionsProps = Omit<ComponentProps<"div">, "color"> & Pick<CardVariants, "justify">;

function CardActions(props: CardActionsProps) {
  const [local, rest] = splitProps(props, ["justify", "class"]);
  return <div class={cardVariants({ justify: local.justify }).actions({ class: local.class })} {...rest} />;
}

export type CardFigureProps = Omit<ComponentProps<"figure">, "color"> & {
  src?: string;
  alt?: string;
};

function CardFigure(props: CardFigureProps) {
  const [local, rest] = splitProps(props, ["src", "alt", "class", "children"]);
  return (
    <figure class={cardVariants().figure({ class: local.class })} {...rest}>
      <Show when={local.src} fallback={local.children}>
        <img src={local.src} alt={local.alt ?? ""} />
      </Show>
    </figure>
  );
}

const CardComponent = Object.assign(Card, {
  Body: CardBody,
  Title: CardTitle,
  Actions: CardActions,
  Figure: CardFigure,
});

export { CardComponent as Card };
