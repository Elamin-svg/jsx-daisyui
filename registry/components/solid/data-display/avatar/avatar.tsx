import { Show, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const avatarVariants = tv({
  slots: {
    root: "avatar",
    inner: "",
  },
  variants: {
    size: {
      xs: { inner: "w-8" },
      sm: { inner: "w-12" },
      md: { inner: "w-16" },
      lg: { inner: "w-24" },
      xl: { inner: "w-32" },
    },
    shape: {
      square: { inner: "rounded" },
      rounded: { inner: "rounded-xl" },
      circle: { inner: "rounded-full" },
      heart: { inner: "mask mask-heart" },
      squircle: { inner: "mask mask-squircle" },
      hexagon: { inner: "mask mask-hexagon-2" },
    },
    status: {
      online: { root: "avatar-online" },
      offline: { root: "avatar-offline" },
    },
    placeholder: {
      true: {
        root: "avatar-placeholder",
        inner: "bg-neutral text-neutral-content",
      },
    },
    ring: {
      true: { inner: "ring-2 ring-primary ring-offset-base-100 ring-offset-2" },
    },
  },
  defaultVariants: {
    size: "md",
    shape: "circle",
  },
});

type AvatarVariants = VariantProps<typeof avatarVariants>;

export type AvatarProps = Omit<ComponentProps<"div">, "placeholder" | "color"> &
  AvatarVariants & {
    src?: string;
    alt?: string;
  };

function Avatar(props: AvatarProps) {
  const [local, rest] = splitProps(props, [
    "src",
    "alt",
    "children",
    "size",
    "shape",
    "status",
    "placeholder",
    "ring",
    "class",
  ]);
  const slots = () =>
    avatarVariants({
      size: local.size,
      shape: local.shape,
      status: local.status,
      placeholder: local.placeholder,
      ring: local.ring,
    });
  return (
    <div class={slots().root({ class: local.class })} {...rest}>
      <div class={slots().inner()}>
        <Show when={local.src} fallback={local.children}>
          <img src={local.src} alt={local.alt} />
        </Show>
      </div>
    </div>
  );
}

export type AvatarPlaceholderProps = Omit<ComponentProps<"span">, "color">;

function AvatarPlaceholder(props: AvatarPlaceholderProps) {
  return <span {...props} />;
}

export type AvatarGroupProps = Omit<ComponentProps<"div">, "color">;

function AvatarGroup(props: AvatarGroupProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={`avatar-group -space-x-6 ${local.class ?? ""}`} {...rest} />;
}

export type AvatarCounterProps = Omit<ComponentProps<"div">, "placeholder" | "color"> &
  AvatarVariants & {
    count: number;
  };

function AvatarCounter(props: AvatarCounterProps) {
  const [local, rest] = splitProps(props, ["count", "size", "shape", "class"]);
  const slots = () => avatarVariants({ size: local.size, shape: local.shape, placeholder: true });
  return (
    <div class={slots().root({ class: local.class })} {...rest}>
      <div class={slots().inner()}>
        <span>+{local.count}</span>
      </div>
    </div>
  );
}

const AvatarComponent = Object.assign(Avatar, {
  Group: AvatarGroup,
  Counter: AvatarCounter,
  Placeholder: AvatarPlaceholder,
});

export { AvatarComponent as Avatar };
