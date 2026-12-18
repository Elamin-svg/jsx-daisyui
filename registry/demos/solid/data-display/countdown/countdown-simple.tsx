import { Countdown, createCountdown } from "@registry/components/solid/data-display/countdown";

export function CountdownSimple() {
  const seconds = createCountdown(59);
  return (
    <Countdown class="font-mono text-6xl">
      <Countdown.Value value={seconds()} />
    </Countdown>
  );
}
