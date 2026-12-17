import { splitProps, type ComponentProps } from "solid-js";
import { tv } from "tailwind-variants";

const navbar = tv({
  slots: {
    root: "navbar",
    start: "navbar-start",
    center: "navbar-center",
    end: "navbar-end",
  },
});

export type NavbarProps = ComponentProps<"div">;
export type NavbarSlotProps = ComponentProps<"div">;

function Navbar(props: NavbarProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { root } = navbar();
  return <div class={root({ class: local.class })} {...rest} />;
}

function NavbarStart(props: NavbarSlotProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { start } = navbar();
  return <div class={start({ class: local.class })} {...rest} />;
}

function NavbarCenter(props: NavbarSlotProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { center } = navbar();
  return <div class={center({ class: local.class })} {...rest} />;
}

function NavbarEnd(props: NavbarSlotProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { end } = navbar();
  return <div class={end({ class: local.class })} {...rest} />;
}

const NavbarComponent = Object.assign(Navbar, {
  Start: NavbarStart,
  Center: NavbarCenter,
  End: NavbarEnd,
});

export { NavbarComponent as Navbar };
