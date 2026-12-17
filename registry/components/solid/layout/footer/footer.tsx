import { splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const footerVariants = tv({
  slots: {
    root: "footer",
    nav: "",
    title: "footer-title",
    aside: "",
  },
  variants: {
    center: {
      true: { root: "footer-center" },
    },
    horizontal: {
      true: { root: "footer-horizontal" },
    },
  },
});

type FooterVariants = VariantProps<typeof footerVariants>;

export type FooterProps = Omit<ComponentProps<"footer">, "center"> &
  Pick<FooterVariants, "center" | "horizontal">;

function Footer(props: FooterProps) {
  const [local, rest] = splitProps(props, ["center", "horizontal", "class"]);
  return (
    <footer
      class={footerVariants({
        center: local.center,
        horizontal: local.horizontal,
      }).root({ class: local.class })}
      {...rest}
    />
  );
}

export type FooterNavProps = ComponentProps<"nav">;

function FooterNav(props: FooterNavProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { nav } = footerVariants();
  return <nav class={nav({ class: local.class })} {...rest} />;
}

export type FooterTitleProps = ComponentProps<"h6">;

function FooterTitle(props: FooterTitleProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { title } = footerVariants();
  return <h6 class={title({ class: local.class })} {...rest} />;
}

export type FooterAsideProps = ComponentProps<"aside">;

function FooterAside(props: FooterAsideProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { aside } = footerVariants();
  return <aside class={aside({ class: local.class })} {...rest} />;
}

const FooterComponent = Object.assign(Footer, {
  Nav: FooterNav,
  Title: FooterTitle,
  Aside: FooterAside,
});

export { FooterComponent as Footer };
