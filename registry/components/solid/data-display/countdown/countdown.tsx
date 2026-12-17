import {
  For,
  createEffect,
  createSignal,
  mergeProps,
  on,
  onCleanup,
  splitProps,
  type Accessor,
  type ComponentProps,
} from "solid-js";
import { tv } from "tailwind-variants";

const countdownVariants = tv({
  slots: {
    root: "countdown",
    timerGrid: "grid grid-flow-col gap-5 text-center auto-cols-max",
    timerUnit: "flex flex-col",
    timerUnitBoxed: "flex flex-col p-2 bg-neutral rounded-box text-neutral-content",
  },
});

const countdownClockVariants = tv({
  base: "countdown font-mono",
});

export type CountdownProps = Omit<ComponentProps<"span">, "color">;

function Countdown(props: CountdownProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <span class={countdownVariants().root({ class: local.class })} {...rest} />;
}

export type CountdownValueProps = {
  value: number;
  digits?: 2 | 3;
  class?: string;
  "aria-label"?: string;
  ref?: HTMLSpanElement | ((el: HTMLSpanElement) => void);
};

function CountdownValue(props: CountdownValueProps) {
  const style = () => ({
    "--value": String(props.value),
    ...(props.digits != null ? { "--digits": String(props.digits) } : {}),
  });
  return (
    <span
      ref={props.ref}
      style={style()}
      aria-live="polite"
      aria-label={props["aria-label"] ?? String(props.value)}
      class={props.class}
    >
      {props.value}
    </span>
  );
}

export type CountdownClockProps = {
  hours?: number;
  minutes?: number;
  seconds?: number;
  /** Show "1:02:03" instead of "1h 2m 3s". */
  colons?: boolean;
  /** Text size class. Defaults to "text-2xl". */
  size?: string;
  class?: string;
  ref?: HTMLSpanElement | ((el: HTMLSpanElement) => void);
};

function CountdownClock(props: CountdownClockProps) {
  const p = mergeProps({ hours: 0, minutes: 0, seconds: 0, colons: false, size: "text-2xl" }, props);
  return (
    <span
      ref={p.ref}
      class={countdownClockVariants({ class: `${p.size}${p.class ? ` ${p.class}` : ""}` })}
    >
      <CountdownValue value={p.hours} aria-label={String(p.hours)} />
      {p.colons ? ":" : "h "}
      <CountdownValue value={p.minutes} digits={p.colons ? 2 : undefined} aria-label={String(p.minutes)} />
      {p.colons ? ":" : "m "}
      <CountdownValue value={p.seconds} digits={2} aria-label={String(p.seconds)} />
      {!p.colons && "s"}
    </span>
  );
}

export type CountdownTimerProps = {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
  /** Put each unit in a neutral box. */
  boxed?: boolean;
  /** Text size class. Defaults to "text-5xl". */
  size?: string;
  class?: string;
  ref?: HTMLDivElement | ((el: HTMLDivElement) => void);
};

function CountdownTimer(props: CountdownTimerProps) {
  const p = mergeProps({ boxed: false, size: "text-5xl" }, props);
  const { timerGrid, timerUnit, timerUnitBoxed } = countdownVariants();
  const units = () =>
    [
      { value: p.days, label: "days" },
      { value: p.hours, label: "hours" },
      { value: p.minutes, label: "min" },
      { value: p.seconds, label: "sec" },
    ].filter((u): u is { value: number; label: string } => u.value !== undefined);

  return (
    <div ref={p.ref} class={timerGrid({ class: p.class })}>
      <For each={units()}>
        {(unit) => (
          <div class={p.boxed ? timerUnitBoxed() : timerUnit()}>
            <Countdown class={`font-mono ${p.size}`}>
              <CountdownValue value={unit.value} aria-label={String(unit.value)} />
            </Countdown>
            <span>{unit.label}</span>
          </div>
        )}
      </For>
    </div>
  );
}

export type CountdownTimerResult = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};

/** Counts down from `initial` once per `interval` ms and starts over at 0. */
export function createCountdown(initial: number, interval = 1000): Accessor<number> {
  const [value, setValue] = createSignal(initial);
  const id = setInterval(() => setValue((v) => (v > 0 ? v - 1 : initial)), interval);
  onCleanup(() => clearInterval(id));
  return value;
}

/** Counts `totalSeconds` down to 0 and splits the rest into days, hours, minutes and seconds. */
export function createCountdownTimer(
  totalSeconds: Accessor<number> | number,
  interval = 1000,
): Accessor<CountdownTimerResult> {
  const total = typeof totalSeconds === "function" ? totalSeconds : () => totalSeconds;
  const [remaining, setRemaining] = createSignal(total());

  // Start over whenever the total changes.
  createEffect(on(total, (t) => setRemaining(t), { defer: true }));

  const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), interval);
  onCleanup(() => clearInterval(id));

  return () => {
    const r = remaining();
    return {
      days: Math.floor(r / 86400),
      hours: Math.floor((r % 86400) / 3600),
      minutes: Math.floor((r % 3600) / 60),
      seconds: r % 60,
      total: r,
    };
  };
}

const CountdownComponent = Object.assign(Countdown, {
  Value: CountdownValue,
  Clock: CountdownClock,
  Timer: CountdownTimer,
});

export { CountdownComponent as Countdown };
