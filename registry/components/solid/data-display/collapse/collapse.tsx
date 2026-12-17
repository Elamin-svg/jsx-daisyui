import { Match, Show, Switch, mergeProps, splitProps, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const collapseVariants = tv({
  slots: {
    root: "collapse bg-base-100 border border-base-300",
    title: "collapse-title font-semibold",
    content: "collapse-content text-sm",
  },
  variants: {
    icon: {
      none: { root: "" },
      arrow: { root: "collapse-arrow" },
      plus: { root: "collapse-plus" },
    },
    open: { true: { root: "collapse-open" } },
    close: { true: { root: "collapse-close" } },
    iconStart: {
      true: { title: "after:start-5 after:end-auto pe-4 ps-12" },
    },
  },
  defaultVariants: {
    icon: "none",
  },
});

type CollapseVariants = VariantProps<typeof collapseVariants>;

export type CollapseProps = Omit<ComponentProps<"div">, "color"> &
  Pick<CollapseVariants, "icon" | "open" | "close"> & {
    /** How the collapse opens: on focus, with a hidden checkbox, or as a native details element. */
    method?: "focus" | "checkbox" | "details";
  };

function Collapse(props: CollapseProps) {
  const merged = mergeProps({ method: "focus" as const }, props);
  const [local, rest] = splitProps(merged, ["icon", "open", "close", "method", "class", "children"]);
  const rootClass = () =>
    collapseVariants({ icon: local.icon, open: local.open, close: local.close }).root({ class: local.class });

  return (
    <Switch>
      <Match when={local.method === "details"}>
        <details class={rootClass()}>{local.children}</details>
      </Match>
      <Match when={local.method !== "details"}>
        <div tabIndex={local.method === "focus" ? 0 : undefined} class={rootClass()} {...rest}>
          <Show when={local.method === "checkbox"}>
            <input type="checkbox" autocomplete="off" />
          </Show>
          {local.children}
        </div>
      </Match>
    </Switch>
  );
}

export type CollapseTitleProps = Omit<ComponentProps<"div">, "color"> & Pick<CollapseVariants, "iconStart">;

function CollapseTitle(props: CollapseTitleProps) {
  const [local, rest] = splitProps(props, ["iconStart", "class"]);
  return <div class={collapseVariants({ iconStart: local.iconStart }).title({ class: local.class })} {...rest} />;
}

export type CollapseSummaryProps = Omit<ComponentProps<"summary">, "color">;

function CollapseSummary(props: CollapseSummaryProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <summary class={collapseVariants().title({ class: local.class })} {...rest} />;
}

export type CollapseContentProps = Omit<ComponentProps<"div">, "color">;

function CollapseContent(props: CollapseContentProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={collapseVariants().content({ class: local.class })} {...rest} />;
}

const CollapseComponent = Object.assign(Collapse, {
  Title: CollapseTitle,
  Summary: CollapseSummary,
  Content: CollapseContent,
});

export { CollapseComponent as Collapse };
