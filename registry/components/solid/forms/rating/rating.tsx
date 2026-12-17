import {
  createContext,
  createSignal,
  mergeProps,
  splitProps,
  useContext,
  Show,
  type ComponentProps,
} from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

const ratingVariants = tv({
  slots: {
    root: "rating",
    hidden: "rating-hidden",
  },
  variants: {
    size: {
      xs: { root: "rating-xs" },
      sm: { root: "rating-sm" },
      md: { root: "rating-md" },
      lg: { root: "rating-lg" },
      xl: { root: "rating-xl" },
    },
    half: {
      true: { root: "rating-half" },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type RatingMask =
  | "mask-star"
  | "mask-star-2"
  | "mask-heart"
  | "mask-square"
  | "mask-circle";

export type RatingContextValue = {
  name: () => string;
  value: () => number | undefined;
  onValueChange: (value: number) => void;
  disabled: () => boolean | undefined;
  readOnly: () => boolean | undefined;
  half: () => boolean | undefined;
};

const RatingContext = createContext<RatingContextValue | null>(null);

function useRating() {
  const context = useContext(RatingContext);
  if (!context) {
    throw new Error("useRating must be used within a Rating");
  }
  return context;
}

export type RatingVariants = VariantProps<typeof ratingVariants>;

export type RatingProps = Omit<
  ComponentProps<"div">,
  "onChange" | keyof RatingVariants
> &
  RatingVariants & {
    name: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    disabled?: boolean;
    readOnly?: boolean;
    half?: boolean;
  };

function Rating(props: RatingProps) {
  const [local, rest] = splitProps(props, [
    "name",
    "value",
    "defaultValue",
    "onValueChange",
    "disabled",
    "readOnly",
    "half",
    "size",
    "class",
    "children",
  ]);

  const [internalValue, setInternalValue] = createSignal<number | undefined>(
    local.defaultValue,
  );

  const isControlled = () => local.value !== undefined;
  const currentValue = () => (isControlled() ? local.value : internalValue());

  const handleChange = (v: number) => {
    if (!isControlled()) setInternalValue(v);
    local.onValueChange?.(v);
  };

  return (
    <RatingContext.Provider
      value={{
        name: () => local.name,
        value: currentValue,
        onValueChange: handleChange,
        disabled: () => local.disabled,
        readOnly: () => local.readOnly,
        half: () => local.half,
      }}
    >
      <div
        class={ratingVariants({ size: local.size, half: local.half }).root({
          class: local.class,
        })}
        role={local.readOnly ? "img" : undefined}
        aria-label={local.readOnly ? `Rating: ${currentValue()}` : undefined}
        {...rest}
      >
        {local.children}
      </div>
    </RatingContext.Provider>
  );
}

export type RatingHiddenProps = ComponentProps<"input">;

function RatingHidden(props: RatingHiddenProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const ctx = useRating();
  const { hidden } = ratingVariants();

  return (
    <input
      type="radio"
      name={ctx.name()}
      class={hidden({ class: local.class })}
      aria-label="clear"
      {...rest}
    />
  );
}

export type RatingItemProps = Omit<
  ComponentProps<"input">,
  "size" | "type"
> & {
  itemIndex: number;
  mask?: RatingMask;
  color?: string;
  halfSide?: "first" | "second";
};

function RatingItem(props: RatingItemProps) {
  const merged = mergeProps(
    { mask: "mask-star-2" as RatingMask, color: "bg-orange-400" },
    props,
  );
  const [local, rest] = splitProps(merged, [
    "itemIndex",
    "mask",
    "color",
    "halfSide",
    "class",
  ]);
  const ctx = useRating();

  const halfClass = () =>
    local.halfSide === "first"
      ? "mask-half-1"
      : local.halfSide === "second"
        ? "mask-half-2"
        : undefined;

  const readonlyClasses = () =>
    [
      "mask",
      local.mask,
      halfClass(),
      local.color,
      local.itemIndex === ctx.value() && "ring-2 ring-offset-1",
      local.class,
    ]
      .filter(Boolean)
      .join(" ");

  const inputClasses = () =>
    ["mask", local.mask, halfClass(), local.color, local.class]
      .filter(Boolean)
      .join(" ");

  return (
    <Show
      when={ctx.readOnly()}
      fallback={
        <input
          type="radio"
          name={ctx.name()}
          class={inputClasses()}
          aria-label={`${local.itemIndex} star${local.itemIndex !== 1 ? "s" : ""}`}
          checked={ctx.value() === local.itemIndex}
          disabled={ctx.disabled()}
          onChange={() => ctx.onValueChange(local.itemIndex)}
          {...rest}
        />
      }
    >
      <div
        class={readonlyClasses()}
        aria-label={`${local.itemIndex} star${local.itemIndex !== 1 ? "s" : ""}`}
        aria-current={local.itemIndex === ctx.value() ? "true" : undefined}
      />
    </Show>
  );
}

const RatingComponent = Object.assign(Rating, {
  Item: RatingItem,
  Hidden: RatingHidden,
});

export { RatingComponent as Rating };
