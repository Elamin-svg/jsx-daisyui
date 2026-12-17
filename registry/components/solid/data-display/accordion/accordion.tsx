import { createContext, createUniqueId, splitProps, useContext, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const accordionVariants = tv({
  slots: {
    root: "",
    item: "collapse bg-base-100 border border-base-300 mt-2",
    title: "collapse-title font-semibold",
    content: "collapse-content text-sm",
  },
  variants: {
    icon: {
      none: { item: "" },
      arrow: { item: "collapse-arrow" },
      plus: { item: "collapse-plus" },
    },
    joined: {
      true: { root: "join join-vertical bg-base-100", item: "join-item" },
    },
  },
  defaultVariants: {
    icon: "none",
  },
});

type AccordionVariants = VariantProps<typeof accordionVariants>;

type AccordionContextValue = { name: () => string };
const AccordionContext = createContext<AccordionContextValue>({ name: () => "" });

export type AccordionProps = Omit<ComponentProps<"div">, "color"> &
  AccordionVariants & {
    /** Shared name of the items: only one item with the same name is open at a time. */
    name?: string;
  };

function Accordion(props: AccordionProps) {
  const [local, rest] = splitProps(props, ["name", "joined", "icon", "class"]);
  const id = createUniqueId();
  return (
    <AccordionContext.Provider value={{ name: () => local.name ?? id }}>
      <div class={accordionVariants({ joined: local.joined }).root({ class: local.class })} {...rest} />
    </AccordionContext.Provider>
  );
}

export type AccordionItemProps = Omit<ComponentProps<"details">, "color"> &
  AccordionVariants & {
    defaultOpen?: boolean;
  };

function AccordionItem(props: AccordionItemProps) {
  const [local, rest] = splitProps(props, ["icon", "joined", "defaultOpen", "class"]);
  const ctx = useContext(AccordionContext);
  return (
    <details
      name={ctx.name()}
      class={accordionVariants({ icon: local.icon, joined: local.joined }).item({ class: local.class })}
      open={local.defaultOpen}
      {...rest}
    />
  );
}

export type AccordionTriggerProps = Omit<ComponentProps<"summary">, "color">;

function AccordionTrigger(props: AccordionTriggerProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <summary class={accordionVariants().title({ class: local.class })} {...rest} />;
}

export type AccordionContentProps = Omit<ComponentProps<"div">, "color">;

function AccordionContent(props: AccordionContentProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={accordionVariants().content({ class: local.class })} {...rest} />;
}

const AccordionComponent = Object.assign(Accordion, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});

export { AccordionComponent as Accordion };
