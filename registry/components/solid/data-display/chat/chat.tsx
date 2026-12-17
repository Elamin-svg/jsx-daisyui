import { Show, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const chatVariants = tv({
  slots: {
    root: "chat",
    bubble: "chat-bubble",
    image: "chat-image avatar",
    imageInner: "w-10 rounded-full",
    header: "chat-header",
    footer: "chat-footer opacity-50",
    headerTime: "text-xs opacity-50 ml-1",
  },
  variants: {
    placement: {
      start: { root: "chat-start" },
      end: { root: "chat-end" },
    },
    color: {
      neutral: { bubble: "chat-bubble-neutral" },
      primary: { bubble: "chat-bubble-primary" },
      secondary: { bubble: "chat-bubble-secondary" },
      accent: { bubble: "chat-bubble-accent" },
      info: { bubble: "chat-bubble-info" },
      success: { bubble: "chat-bubble-success" },
      warning: { bubble: "chat-bubble-warning" },
      error: { bubble: "chat-bubble-error" },
    },
  },
  defaultVariants: {
    placement: "start",
  },
});

type ChatVariants = VariantProps<typeof chatVariants>;

export type ChatProps = Omit<ComponentProps<"div">, "color"> & Pick<ChatVariants, "placement">;

function Chat(props: ChatProps) {
  const [local, rest] = splitProps(props, ["placement", "class"]);
  return <div class={chatVariants({ placement: local.placement }).root({ class: local.class })} {...rest} />;
}

export type ChatBubbleProps = Omit<ComponentProps<"div">, "color"> & Pick<ChatVariants, "color">;

function ChatBubble(props: ChatBubbleProps) {
  const [local, rest] = splitProps(props, ["color", "class"]);
  return <div class={chatVariants({ color: local.color }).bubble({ class: local.class })} {...rest} />;
}

export type ChatImageProps = Omit<ComponentProps<"div">, "color"> & {
  src: string;
  alt?: string;
};

function ChatImage(props: ChatImageProps) {
  const [local, rest] = splitProps(props, ["src", "alt", "class"]);
  const { image, imageInner } = chatVariants();
  return (
    <div class={image({ class: local.class })} {...rest}>
      <div class={imageInner()}>
        <img src={local.src} alt={local.alt ?? ""} />
      </div>
    </div>
  );
}

export type ChatHeaderProps = Omit<ComponentProps<"div">, "color"> & {
  name: string;
  time?: string;
};

function ChatHeader(props: ChatHeaderProps) {
  const [local, rest] = splitProps(props, ["name", "time", "class"]);
  const { header, headerTime } = chatVariants();
  return (
    <div class={header({ class: local.class })} {...rest}>
      {local.name}
      <Show when={local.time}>
        <time class={headerTime()}>{local.time}</time>
      </Show>
    </div>
  );
}

export type ChatFooterProps = Omit<ComponentProps<"div">, "color">;

function ChatFooter(props: ChatFooterProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={chatVariants().footer({ class: local.class })} {...rest} />;
}

const ChatComponent = Object.assign(Chat, {
  Bubble: ChatBubble,
  Image: ChatImage,
  Header: ChatHeader,
  Footer: ChatFooter,
});

export { ChatComponent as Chat };
