import { Countdown, createCountdownTimer } from "@registry/components/solid/data-display/countdown";

export function CountdownClock() {
  const time = createCountdownTimer(1 * 3600 + 30 * 60);
  return (
    <Countdown.Clock hours={time().hours} minutes={time().minutes} seconds={time().seconds} colons size="text-4xl" />
  );
}
