import { splitProps, type ComponentProps, type JSX } from "solid-js";
import { tv } from "tailwind-variants";

const heroVariants = tv({
  slots: {
    root: "hero",
    content: "hero-content",
    overlay: "hero-overlay",
  },
});

export type HeroProps = ComponentProps<"div"> & {
  backgroundImage?: string;
};

function Hero(props: HeroProps) {
  const [local, rest] = splitProps(props, ["backgroundImage", "class", "style"]);
  const { root } = heroVariants();

  const resolvedStyle = (): JSX.CSSProperties | string | undefined => {
    if (!local.backgroundImage) return local.style;
    if (typeof local.style === "string") {
      return `background-image: url(${local.backgroundImage}); ${local.style}`;
    }
    return {
      "background-image": `url(${local.backgroundImage})`,
      ...local.style,
    };
  };

  return (
    <div
      class={root({ class: local.class })}
      style={resolvedStyle()}
      {...rest}
    />
  );
}

export type HeroContentProps = ComponentProps<"div">;

function HeroContent(props: HeroContentProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { content } = heroVariants();
  return <div class={content({ class: local.class })} {...rest} />;
}

export type HeroOverlayProps = ComponentProps<"div">;

function HeroOverlay(props: HeroOverlayProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { overlay } = heroVariants();
  return <div class={overlay({ class: local.class })} {...rest} />;
}

const HeroComponent = Object.assign(Hero, {
  Content: HeroContent,
  Overlay: HeroOverlay,
});

export { HeroComponent as Hero };
