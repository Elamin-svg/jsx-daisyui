import { onMount, splitProps, type JSX } from "solid-js";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-solid";
import { tv } from "tailwind-variants";

type CallyAttributes = JSX.HTMLAttributes<HTMLElement> & {
  value?: string;
  min?: string;
  max?: string;
  months?: number;
  locale?: string;
  "first-day-of-week"?: number;
  offset?: number;
};

declare module "solid-js" {
  namespace JSX {
    interface IntrinsicElements {
      "calendar-date": CallyAttributes;
      "calendar-month": JSX.HTMLAttributes<HTMLElement> & { offset?: number };
    }
  }
}

const calendarVariants = tv({
  base: "cally",
});

export type CalendarProps = Omit<JSX.HTMLAttributes<HTMLElement>, "onChange"> & {
  /** Selected date as an ISO string, e.g. "2026-12-17". */
  value?: string;
  /** Earliest selectable date (ISO). */
  min?: string;
  /** Latest selectable date (ISO). */
  max?: string;
  /** Number of months shown side by side. Defaults to 1. */
  months?: number;
  locale?: string;
  /** 0 = Sunday, 1 = Monday, ... */
  firstDayOfWeek?: number;
  /** Called with the selected date (ISO) when the user picks a day. */
  onChange?: (value: string) => void;
};

/**
 * Date picker built on the cally web components, styled by daisyUI's `cally` class.
 * The web components are registered on mount, so the module is safe to import during SSR.
 */
function Calendar(props: CalendarProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "value",
    "min",
    "max",
    "months",
    "locale",
    "firstDayOfWeek",
    "onChange",
    "children",
  ]);

  onMount(() => {
    void import("cally");
  });

  return (
    <calendar-date
      class={calendarVariants({ class: local.class })}
      value={local.value}
      min={local.min}
      max={local.max}
      months={local.months}
      locale={local.locale}
      first-day-of-week={local.firstDayOfWeek}
      on:change={(event: Event) => local.onChange?.((event.currentTarget as HTMLInputElement).value)}
      {...rest}
    >
      <ChevronLeftIcon aria-label="Previous" class="size-4" slot="previous" />
      <ChevronRightIcon aria-label="Next" class="size-4" slot="next" />
      {local.children ?? <calendar-month />}
    </calendar-date>
  );
}

export default Calendar;
